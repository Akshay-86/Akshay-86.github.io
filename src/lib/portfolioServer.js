import {
  fetchReleaseAndPreviews,
  fetchRepoReadme,
  synthesizeFallbackReadme,
  createFallbackProjects,
} from "@/lib/github";
import { getProjectSlug, slugifyProjectName } from "@/lib/projectHelpers";
import { PROJECT_METADATA_OVERRIDES } from "@/data/portfolioData";

const GITHUB_USERNAME = "Akshay-86";

/**
 * Fetches GitHub repositories, merges curated metadata overrides, and enriches
 * every project with commits, releases, previews, and deterministic URL slugs.
 */
export async function getPortfolioProjects() {
  let rawProjects = [];
  const fetchHeaders = {};
  if (process.env.GITHUB_TOKEN) {
    fetchHeaders["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  // 1. Fetch GitHub repositories
  try {
    let endpoint = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

    // If GITHUB_TOKEN is available, include both public and private repos
    if (process.env.GITHUB_TOKEN) {
      endpoint =
        "https://api.github.com/user/repos?sort=updated&affiliation=owner&per_page=100";
    }

    const res = await fetch(endpoint, {
      headers: fetchHeaders,
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        rawProjects = data;
      }
    } else {
      console.warn(
        `GitHub API repos fetch status ${res.status}. Falling back to curated metadata.`
      );
    }
  } catch (error) {
    console.error(
      "Failed to fetch projects from GitHub API (operating in fallback mode):",
      error
    );
  }

  // Resilient fallback: If GitHub API was rate-limited (403), 404, or network failed
  if (!rawProjects || rawProjects.length === 0) {
    rawProjects = createFallbackProjects(PROJECT_METADATA_OVERRIDES, GITHUB_USERNAME);
  } else {
    // If GitHub API succeeded, ensure all key projects in overrides exist (merge any missing)
    const existingNames = new Set(rawProjects.map((p) => p.name));
    for (const [overrideName, meta] of Object.entries(PROJECT_METADATA_OVERRIDES)) {
      if (!existingNames.has(overrideName)) {
        const fallbackItems = createFallbackProjects(
          { [overrideName]: meta },
          GITHUB_USERNAME
        );
        if (fallbackItems.length > 0) {
          rawProjects.push(fallbackItems[0]);
        }
      }
    }
  }

  // 2. Enrich each repository with commits, releases, assets, overrides, and slug
  const enrichedProjects = await Promise.all(
    rawProjects.map(async (repo) => {
      const repoOwner = repo.owner?.login || GITHUB_USERNAME;
      const meta = PROJECT_METADATA_OVERRIDES[repo.name];

      // A. Fetch recent commits
      let recentCommits = repo.recentCommits || [];
      if (!recentCommits || recentCommits.length === 0) {
        try {
          const isFork = !!repo.fork;
          const perPage = isFork ? 20 : 4;
          const endpoint = `https://api.github.com/repos/${repoOwner}/${repo.name}/commits?per_page=${perPage}`;
          const commitsRes = await fetch(endpoint, {
            headers: fetchHeaders,
            next: { revalidate: 3600 },
          });

          if (commitsRes.ok) {
            const commits = await commitsRes.json();
            if (Array.isArray(commits)) {
              if (isFork) {
                const ownerLogin = GITHUB_USERNAME.toLowerCase();
                const userCommits = commits.filter(
                  (c) =>
                    c.author?.login?.toLowerCase() === ownerLogin ||
                    c.committer?.login?.toLowerCase() === ownerLogin
                );
                recentCommits = userCommits.slice(0, 4);
              } else {
                recentCommits = commits.slice(0, 4);
              }
            }
          }
        } catch {
          // Silently handle commit fetch failure
        }
      }

      // B. Fetch releases, previews & README
      let latestRelease = repo.latestRelease || null;
      let version = repo.version || null;
      let previews = repo.previews || null;
      let liveReadme = repo.readme || null;

      if (!latestRelease) {
        try {
          const fetched = await fetchReleaseAndPreviews(repo, fetchHeaders);
          latestRelease = fetched.latestRelease;
          version = fetched.version;
          previews = fetched.previews;
          if (!liveReadme && fetched.readme) {
            liveReadme = fetched.readme;
          }
        } catch {
          // Silently handle release fetch failure
        }
      } else if (!liveReadme) {
        try {
          liveReadme = await fetchRepoReadme(
            repoOwner,
            repo.name,
            fetchHeaders,
            repo.default_branch || "main"
          );
        } catch {
          // Silently handle readme fetch failure
        }
      }

      // Fallback release if GitHub returned no releases or rate-limited
      if (!latestRelease && meta?.defaultRelease) {
        latestRelease = {
          tagName: meta.defaultRelease.tagName || "latest",
          version: meta.defaultRelease.version || "Latest Release",
          rawName:
            meta.defaultRelease.rawName || meta.defaultRelease.tagName || "Latest Release",
          publishedAt: meta.defaultRelease.publishedAt || "2026-01-01T00:00:00Z",
          body: meta.defaultRelease.body || "",
          htmlUrl:
            meta.defaultRelease.htmlUrl ||
            `https://github.com/${repoOwner}/${repo.name}/releases`,
          isPrerelease: !!meta.defaultRelease.isPrerelease,
          hasApk: !!meta.defaultRelease.hasApk,
          primaryAsset: meta.defaultRelease.primaryAsset || null,
          allAssets:
            meta.defaultRelease.allAssets ||
            (meta.defaultRelease.primaryAsset ? [meta.defaultRelease.primaryAsset] : []),
        };
      }

      if (!version) {
        version = latestRelease?.version || meta?.defaultRelease?.version || null;
      }

      // C. Category determination
      let category = meta?.category;
      if (!category) {
        const lang = (repo.language || "").toLowerCase();
        if (lang.includes("kotlin") || lang.includes("java")) {
          category = "android";
        } else if (
          lang.includes("c") ||
          lang.includes("rust") ||
          lang.includes("assembly")
        ) {
          category = "systems";
        } else if (
          lang.includes("javascript") ||
          lang.includes("typescript") ||
          lang.includes("html") ||
          lang.includes("css")
        ) {
          category = "web";
        } else {
          category = "other";
        }
      }

      // D. Build fully defined project object with zero undefined fields
      const createdAt = repo.created_at || repo.updated_at || "2026-01-01T00:00:00.000Z";
      const updatedAt = repo.updated_at || createdAt;
      const pushedAt = repo.pushed_at || updatedAt;
      const summaryText = meta?.summary || repo.description || "";
      const techStackList = meta?.techStack || (repo.language ? [repo.language] : []);
      const readme =
        liveReadme ||
        meta?.defaultReadme ||
        synthesizeFallbackReadme({
          name: repo.name,
          owner: repoOwner,
          customTitle: meta?.customTitle || repo.name,
          summary: summaryText,
          techStack: techStackList,
          latestRelease,
        }) ||
        null;

      return {
        ...repo,
        id: repo.id || repo.name,
        slug: getProjectSlug(repo),
        name: repo.name,
        full_name: repo.full_name || `${repoOwner}/${repo.name}`,
        owner: repo.owner || { login: repoOwner },
        html_url: repo.html_url || `https://github.com/${repoOwner}/${repo.name}`,
        description: repo.description || meta?.summary || "",
        summary: summaryText,
        customTitle: meta?.customTitle || repo.name,
        badge: meta?.badge || null,
        category,
        techStack: techStackList,
        accent: meta?.accent || "emerald",
        featured: meta?.featured !== undefined ? meta.featured : false,
        language: repo.language || meta?.techStack?.[0] || "Unknown",
        stargazers_count:
          typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
        forks_count: typeof repo.forks_count === "number" ? repo.forks_count : 0,
        fork: !!repo.fork,
        private: !!repo.private,
        created_at: createdAt,
        updated_at: updatedAt,
        pushed_at: pushedAt,
        recentCommits: recentCommits || [],
        latestRelease,
        version,
        previews: previews || null,
        readme,
      };
    })
  );

  // Separate into public and private
  const publicProjects = enrichedProjects.filter((p) => !p.private);
  const privateProjects = enrichedProjects.filter((p) => p.private);

  return {
    publicProjects,
    privateProjects,
    allProjects: enrichedProjects,
  };
}

/**
 * Returns deduplicated `{ slug }` route parameters covering all fetched repos
 * and curated overrides for Next.js `generateStaticParams()`.
 */
export async function getAllProjectSlugs() {
  const { allProjects } = await getPortfolioProjects();
  const seen = new Set();
  const params = [];

  for (const project of allProjects) {
    const slug = project.slug || getProjectSlug(project);
    if (slug && !seen.has(slug)) {
      seen.add(slug);
      params.push({ slug });
    }
  }

  for (const overrideName of Object.keys(PROJECT_METADATA_OVERRIDES)) {
    const slug = slugifyProjectName(overrideName);
    if (slug && !seen.has(slug)) {
      seen.add(slug);
      params.push({ slug });
    }
  }

  return params;
}

/**
 * Looks up a single project by its URL slug along with adjacent navigation neighbors.
 */
export async function getProjectBySlug(slug) {
  const { allProjects } = await getPortfolioProjects();
  const normalizedTarget = slugifyProjectName(slug);

  const index = allProjects.findIndex((p) => {
    const projectSlug = p.slug || getProjectSlug(p);
    return (
      projectSlug === normalizedTarget ||
      projectSlug === String(slug || "").toLowerCase()
    );
  });

  if (index === -1) {
    return {
      project: null,
      prevProject: null,
      nextProject: null,
      allProjects,
    };
  }

  return {
    project: allProjects[index],
    prevProject: index > 0 ? allProjects[index - 1] : null,
    nextProject: index < allProjects.length - 1 ? allProjects[index + 1] : null,
    allProjects,
  };
}
