import PortfolioRenderer from "@/components/PortfolioRenderer";
import { fetchReleaseAndPreviews, createFallbackProjects } from "@/lib/github";
import { PROJECT_METADATA_OVERRIDES } from "@/data/portfolioData";

const GITHUB_USERNAME = "Akshay-86";

export default async function Home() {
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
      endpoint = "https://api.github.com/user/repos?sort=updated&affiliation=owner&per_page=100";
    }

    const res = await fetch(endpoint, {
      headers: fetchHeaders,
      next: { revalidate: 3600 }, // Cache for 1 hour to prevent rate limiting
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        rawProjects = data;
      }
    } else {
      console.warn(`GitHub API repos fetch status ${res.status}. Falling back to curated metadata.`);
    }
  } catch (error) {
    console.error("Failed to fetch projects from GitHub API (operating in fallback mode):", error);
  }

  // Resilient fallback: If GitHub API was rate-limited (403), 404, or network failed
  if (!rawProjects || rawProjects.length === 0) {
    rawProjects = createFallbackProjects(PROJECT_METADATA_OVERRIDES, GITHUB_USERNAME);
  } else {
    // If GitHub API succeeded, ensure all key projects in overrides exist (merge any missing)
    const existingNames = new Set(rawProjects.map((p) => p.name));
    for (const [overrideName, meta] of Object.entries(PROJECT_METADATA_OVERRIDES)) {
      if (!existingNames.has(overrideName)) {
        const fallbackItems = createFallbackProjects({ [overrideName]: meta }, GITHUB_USERNAME);
        if (fallbackItems.length > 0) {
          rawProjects.push(fallbackItems[0]);
        }
      }
    }
  }

  // 2. Enrich each repository with commits, releases, assets, and overrides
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
        } catch (e) {
          // Silently handle commit fetch failure
        }
      }

      // B. Fetch releases & previews
      let latestRelease = repo.latestRelease || null;
      let version = repo.version || null;
      let previews = repo.previews || null;

      if (!latestRelease) {
        try {
          const fetched = await fetchReleaseAndPreviews(repo, fetchHeaders);
          latestRelease = fetched.latestRelease;
          version = fetched.version;
          previews = fetched.previews;
        } catch (e) {
          // Silently handle release fetch failure
        }
      }

      // Fallback release if GitHub returned no releases or rate-limited
      if (!latestRelease && meta?.defaultRelease) {
        latestRelease = {
          tagName: meta.defaultRelease.tagName || "latest",
          version: meta.defaultRelease.version || "Latest Release",
          rawName: meta.defaultRelease.rawName || meta.defaultRelease.tagName || "Latest Release",
          publishedAt: meta.defaultRelease.publishedAt || "2026-01-01T00:00:00Z",
          body: meta.defaultRelease.body || "",
          htmlUrl: meta.defaultRelease.htmlUrl || `https://github.com/${repoOwner}/${repo.name}/releases`,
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
        } else if (lang.includes("c") || lang.includes("rust") || lang.includes("assembly")) {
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

      return {
        ...repo,
        id: repo.id || repo.name,
        name: repo.name,
        full_name: repo.full_name || `${repoOwner}/${repo.name}`,
        owner: repo.owner || { login: repoOwner },
        html_url: repo.html_url || `https://github.com/${repoOwner}/${repo.name}`,
        description: repo.description || meta?.summary || "",
        summary: meta?.summary || repo.description || "",
        customTitle: meta?.customTitle || repo.name,
        badge: meta?.badge || null,
        category,
        techStack: meta?.techStack || (repo.language ? [repo.language] : []),
        accent: meta?.accent || "emerald",
        featured: meta?.featured !== undefined ? meta.featured : false,
        language: repo.language || meta?.techStack?.[0] || "Unknown",
        stargazers_count: typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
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
      };
    })
  );

  // Separate into public and private
  const publicProjects = enrichedProjects.filter((p) => !p.private);
  const privateProjects = enrichedProjects.filter((p) => p.private);

  return <PortfolioRenderer publicProjects={publicProjects} privateProjects={privateProjects} />;
}
