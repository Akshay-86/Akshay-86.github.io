/**
 * GitHub API helper utilities for Portfolio OS
 * Dynamically fetches releases, APK assets, previews, and metadata
 */

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0 || isNaN(bytes)) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const safeI = Math.min(i, sizes.length - 1);
  return `${parseFloat((bytes / Math.pow(k, safeI)).toFixed(1))} ${sizes[safeI]}`;
}

/**
 * Detects device/CPU architecture from binary filename
 */
export function getArchitecture(filename = "") {
  const lower = (filename || "").toLowerCase();
  if (lower.includes("universal")) return "Universal";
  if (lower.includes("arm64") || lower.includes("v8a") || lower.includes("aarch64")) return "ARM64 (v8a)";
  if (lower.includes("armeabi") || lower.includes("v7a") || lower.includes("armv7")) return "ARMv7 (armeabi)";
  if (lower.includes("x86_64") || lower.includes("x86-64") || lower.includes("amd64")) return "x86_64";
  if (lower.includes("x86") || lower.includes("i686")) return "x86 (32-bit)";
  if (lower.endsWith(".apk")) return "Android APK";
  if (lower.endsWith(".zip")) return "ZIP Archive";
  if (lower.endsWith(".tar.gz") || lower.endsWith(".tgz")) return "Tarball";
  if (lower.endsWith(".mp4") || lower.endsWith(".webm") || lower.endsWith(".mkv")) return "Demo Video";
  if (lower.endsWith(".txt") || lower.includes("checksum") || lower.includes("sha256")) return "Checksums / Text";
  return "Release Asset";
}

/**
 * Calculates priority weight for asset sorting (lower number = higher priority).
 * Priority: Universal APK > ARM64 APK > ARMv7 APK > x86_64 APK > x86 APK > Other APK > Archive > Video > Text/Checksums
 */
export function getAssetPriority(asset) {
  const name = (asset?.name || "").toLowerCase();
  const isApk = !!asset?.isApk || name.endsWith(".apk");
  const arch = asset?.arch || getArchitecture(name);

  if (isApk) {
    if (arch === "Universal" || name.includes("universal")) return 1;
    if (arch.includes("ARM64") || name.includes("arm64") || name.includes("v8a") || name.includes("aarch64")) return 2;
    if (arch.includes("ARMv7") || name.includes("armeabi") || name.includes("v7a") || name.includes("armv7")) return 3;
    if (arch === "x86_64" || name.includes("x86_64") || name.includes("amd64")) return 4;
    if (arch.includes("x86") || name.includes("x86") || name.includes("i686")) return 5;
    return 6; // Other Android APK
  }

  if (name.endsWith(".zip") || name.endsWith(".tar.gz") || name.endsWith(".tgz")) return 7;
  if (name.endsWith(".mp4") || name.endsWith(".webm") || name.endsWith(".mkv")) return 8;
  if (name.endsWith(".txt") || name.includes("checksum") || name.includes("sha256")) return 10;
  return 9;
}

/**
 * Cleanly extracts a concise readable version tag or build label.
 * Always ensures concise tags (e.g. 'v1.0.0', 'Pre-Build (hash)', 'Latest Release')
 * and never long descriptive release titles.
 */
export function formatVersionTag(rel) {
  if (!rel) return null;
  const rawTag = (rel.tag_name || "").trim().replace(/^refs\/tags\//i, "");
  // Normalize typos like "v.2.0.0" -> "v2.0.0"
  const tag = rawTag.replace(/^v\./i, "v");
  const name = (rel.name || "").trim();

  // 1. Semantic version in tag_name e.g. "v2.5.6", "1.4.0", "v1.0.0-rc1"
  const tagSemverMatch = tag.match(/^v?(\d+(\.\d+)*(?:-[a-zA-Z0-9.]+)?)/i);
  if (tagSemverMatch) {
    const v = tagSemverMatch[1];
    return v.startsWith("v") ? v : `v${v}`;
  }

  // 2. Explicit commit hash in parentheses e.g. "Pre_Builds (263bf8b)" -> "Pre-Build (263bf8b)"
  const parenHashMatch = (name || tag).match(/\(([a-f0-9]{7,8})\)/i);
  if (parenHashMatch) {
    return `Pre-Build (${parenHashMatch[1]})`;
  }

  // 3. Pre-build / prerelease with target_commitish hash
  const isPre = tag.toLowerCase().includes("pre_build") || 
                tag.toLowerCase().includes("pre-build") ||
                name.toLowerCase().includes("pre_build") ||
                name.toLowerCase().includes("pre-build") ||
                !!rel.prerelease;

  if (isPre) {
    const targetSha = (rel.target_commitish || "").trim();
    if (targetSha && /^[a-f0-9]{7,40}$/i.test(targetSha)) {
      return `Pre-Build (${targetSha.slice(0, 7)})`;
    }
    const anyHash = (name || tag).match(/\b([a-f0-9]{7,8})\b/i);
    if (anyHash) {
      return `Pre-Build (${anyHash[1]})`;
    }
    return "Pre-Build";
  }

  // 4. Semantic version embedded in name e.g. "Termux v0.118.0" or "Release 2.5.0"
  const semverInName = name.match(/\bv?(\d+(\.\d+)+(?:-[a-zA-Z0-9.]+)?)\b/i);
  if (semverInName) {
    const v = semverInName[1];
    return v.startsWith("v") ? v : `v${v}`;
  }

  // 5. Common tags e.g. "latest", "Latest Release"
  if (tag.toLowerCase() === "latest" || name.toLowerCase().includes("latest")) {
    return "Latest Release";
  }

  // 6. Concise tag name (max 16 chars, no spaces or descriptive release phrases)
  if (tag && tag.length <= 16 && !tag.includes(" ") && !/release|update|notes|build/i.test(tag)) {
    return tag.startsWith("v") || /^\d/.test(tag) ? (tag.startsWith("v") ? tag : `v${tag}`) : tag;
  }

  // 7. Prerelease fallback
  if (rel.prerelease) {
    return "Pre-Build";
  }

  return "Latest Release";
}

/**
 * Fetches a repository's README.md from raw.githubusercontent.com,
 * trying defaultBranch first and falling back cleanly to master.
 */
export async function fetchRepoReadme(
  owner,
  name,
  fetchHeaders = {},
  defaultBranch = "main"
) {
  if (!owner || !name) return null;

  const primaryBranch = (defaultBranch || "main").trim() || "main";
  const branches = [primaryBranch];
  if (primaryBranch !== "master") {
    branches.push("master");
  }

  for (const branch of branches) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(name)}/${encodeURIComponent(branch)}/README.md`,
        { headers: fetchHeaders, next: { revalidate: 3600 } }
      );
      if (res.ok) {
        const text = await res.text();
        if (text && text.trim().length > 0) {
          return text;
        }
      }
      // Only fall back to master if the primary branch returned 404
      if (res.status !== 404) {
        break;
      }
    } catch {
      // Network/API error: abort fallback retries cleanly
      break;
    }
  }

  return null;
}

/**
 * Synthesizes a clean Markdown overview from verified repo metadata
 * when no live README or curated defaultReadme is available.
 */
export function synthesizeFallbackReadme({
  name,
  owner = "Akshay-86",
  customTitle,
  summary,
  techStack = [],
  latestRelease = null,
} = {}) {
  const title = (customTitle || name || "").trim();
  const cleanSummary = (summary || "").trim();
  const stackList = Array.isArray(techStack) ? techStack.filter(Boolean) : [];

  if (!title || (!cleanSummary && stackList.length === 0)) {
    return null;
  }

  const lines = [`# ${title}`, ""];

  if (cleanSummary) {
    lines.push(`> ${cleanSummary}`, "");
  }

  if (stackList.length > 0) {
    lines.push("## Tech Stack", "");
    for (const tech of stackList) {
      lines.push(`- \`${tech}\``);
    }
    lines.push("");
  }

  if (latestRelease?.version) {
    lines.push("## Latest Release", "");
    lines.push(`- Version: \`${latestRelease.version}\``);
    if (latestRelease.primaryAsset?.name) {
      const sizePart = latestRelease.primaryAsset.sizeFormatted
        ? ` (${latestRelease.primaryAsset.sizeFormatted})`
        : "";
      lines.push(`- Primary Asset: \`${latestRelease.primaryAsset.name}\`${sizePart}`);
    }
    lines.push("");
  }

  if (name) {
    lines.push(
      `Repository: [${owner}/${name}](https://github.com/${owner}/${name})`
    );
  }

  return lines.join("\n").trim();
}

/**
 * Enriches a repo with release data, APK assets, universal version variable, previews, and README
 */
export async function fetchReleaseAndPreviews(repo, fetchHeaders = {}) {
  const owner = repo.owner?.login || "Akshay-86";
  const name = repo.name;
  const defaultBranch = repo.default_branch || "main";
  let releaseData = null;
  let previews = null;
  let readme = null;

  // 1. Fetch releases (fetching list of 5 to properly capture prereleases like Pre_Builds and tags like latest)
  try {
    const relRes = await fetch(
      `https://api.github.com/repos/${owner}/${name}/releases?per_page=5`,
      { headers: fetchHeaders, next: { revalidate: 3600 } }
    );

    if (relRes.ok) {
      const releases = await relRes.json();
      if (Array.isArray(releases) && releases.length > 0) {
        // Exclude drafts and prioritize releases with APK assets, then releases with any assets
        const nonDraftReleases = releases.filter((r) => !r.draft);
        const candidates = nonDraftReleases.length > 0 ? nonDraftReleases : releases;
        const rel =
          candidates.find((r) => Array.isArray(r.assets) && r.assets.some((a) => (a.name || "").toLowerCase().endsWith(".apk"))) ||
          candidates.find((r) => Array.isArray(r.assets) && r.assets.length > 0) ||
          candidates[0];

        if (rel && Array.isArray(rel.assets)) {
          const assets = rel.assets.map((a) => {
            const fileName = a.name || "";
            const isApk = fileName.toLowerCase().endsWith(".apk");
            return {
              name: fileName,
              downloadUrl: a.browser_download_url || "",
              sizeBytes: a.size || 0,
              sizeFormatted: formatBytes(a.size || 0),
              isApk,
              arch: getArchitecture(fileName),
              downloadCount: a.download_count || 0,
            };
          });

          // Sort assets: Universal > ARM64 > ARMv7 > x86_64 > x86 > others
          assets.sort((a, b) => getAssetPriority(a) - getAssetPriority(b));

          // Primary asset: prioritize highest-ranking APK, then first asset
          const primaryAsset = assets.find((a) => a.isApk) || assets[0] || null;
          const versionStr = formatVersionTag(rel);

          releaseData = {
            tagName: rel.tag_name || "",
            version: versionStr,
            rawName: rel.name || rel.tag_name || "",
            publishedAt: rel.published_at || null,
            body: rel.body || "",
            htmlUrl: rel.html_url || `https://github.com/${owner}/${name}/releases`,
            isPrerelease: !!rel.prerelease,
            hasApk: assets.some((a) => a.isApk),
            primaryAsset,
            allAssets: assets,
          };
        }
      }
    }
  } catch (err) {
    // Silently ignore network or API errors
  }

  // 2. Fetch previews (screenshots) if available in previews/ directory
  try {
    const prevRes = await fetch(
      `https://api.github.com/repos/${owner}/${name}/contents/previews`,
      { headers: fetchHeaders, next: { revalidate: 3600 } }
    );
    if (prevRes.ok) {
      const files = await prevRes.json();
      if (Array.isArray(files)) {
        const imageFiles = files
          .filter((f) => f && f.name && /\.(jpe?g|png|webp|gif|svg)$/i.test(f.name))
          .map((f) => {
            const prettyTitle = f.name
              .replace(/\.(jpe?g|png|webp|gif|svg)$/i, "")
              .replace(/Screen$/i, "")
              .replace(/([A-Z])/g, " $1")
              .trim();
            return {
              fileName: f.name,
              title: prettyTitle.charAt(0).toUpperCase() + prettyTitle.slice(1),
              url: `https://raw.githubusercontent.com/${owner}/${name}/main/previews/${f.name}`,
            };
          });
        if (imageFiles.length > 0) {
          previews = imageFiles;
        }
      }
    }
  } catch (err) {
    // Silently ignore repos without previews
  }

  // 3. Fetch README.md
  readme = await fetchRepoReadme(owner, name, fetchHeaders, defaultBranch);

  return {
    latestRelease: releaseData,
    version: releaseData?.version || null,
    previews,
    readme,
  };
}

/**
 * Builds fully defined fallback project items from PROJECT_METADATA_OVERRIDES
 * for resilience when GitHub API is rate-limited (403), 404, or network fails.
 */
export function createFallbackProjects(overrides = {}, username = "Akshay-86") {
  return Object.entries(overrides).map(([name, meta], index) => {
    const defaultRel = meta.defaultRelease
      ? {
          tagName: meta.defaultRelease.tagName || "latest",
          version: meta.defaultRelease.version || "Latest Release",
          rawName: meta.defaultRelease.rawName || meta.defaultRelease.tagName || "Latest Release",
          publishedAt: meta.defaultRelease.publishedAt || "2026-01-01T00:00:00Z",
          body: meta.defaultRelease.body || "",
          htmlUrl: meta.defaultRelease.htmlUrl || `https://github.com/${username}/${name}/releases`,
          isPrerelease: !!meta.defaultRelease.isPrerelease,
          hasApk: !!meta.defaultRelease.hasApk,
          primaryAsset: meta.defaultRelease.primaryAsset || null,
          allAssets:
            meta.defaultRelease.allAssets ||
            (meta.defaultRelease.primaryAsset ? [meta.defaultRelease.primaryAsset] : []),
        }
      : null;

    const readme =
      meta.defaultReadme ||
      synthesizeFallbackReadme({
        name,
        owner: username,
        customTitle: meta.customTitle || name,
        summary: meta.summary || "",
        techStack: meta.techStack || [],
        latestRelease: defaultRel,
      });

    return {
      id: meta.id || index + 1000,
      name,
      full_name: `${username}/${name}`,
      owner: { login: username },
      html_url: `https://github.com/${username}/${name}`,
      description: meta.summary || "",
      summary: meta.summary || "",
      customTitle: meta.customTitle || name,
      badge: meta.badge || null,
      category: meta.category || "other",
      techStack: meta.techStack || [],
      accent: meta.accent || "emerald",
      featured: meta.featured !== undefined ? meta.featured : false,
      language: meta.techStack?.[0] || "Unknown",
      stargazers_count: 0,
      forks_count: 0,
      fork: name === "termux-app",
      private: false,
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-03-01T00:00:00.000Z",
      pushed_at: "2026-03-01T00:00:00.000Z",
      recentCommits: [],
      latestRelease: defaultRel,
      version: defaultRel?.version || null,
      previews: null,
      readme,
    };
  });
}
