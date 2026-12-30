/**
 * Shared project helper utilities for slug generation, category matching,
 * filtering/sorting, and preview screen extraction.
 */

/**
 * Produces a deterministic URL-safe slug from a project name or identifier.
 */
export function slugifyProjectName(name) {
  const slug = String(name || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "project";
}

/**
 * Resolves the canonical URL slug for a project object.
 */
export function getProjectSlug(project) {
  return slugifyProjectName(project?.name || project?.id);
}

/**
 * Checks whether a project belongs to a given filter category.
 * Supports "all", "apk", "android", "systems", and "web".
 */
export function matchesCategory(project, category = "all") {
  if (!project) return false;
  const normalized = String(category || "all").toLowerCase();
  if (normalized === "all" || !normalized) return true;

  const lang = (project.language || "").toLowerCase();

  if (normalized === "apk") {
    return !!(project.latestRelease?.primaryAsset || project.latestRelease?.hasApk);
  }

  if (normalized === "android") {
    return (
      project.category === "android" ||
      lang.includes("kotlin") ||
      lang.includes("java")
    );
  }

  if (normalized === "systems") {
    return (
      project.category === "systems" ||
      ["c", "c++", "c#", "rust", "assembly"].includes(lang)
    );
  }

  if (normalized === "web") {
    return (
      project.category === "web" ||
      ["javascript", "typescript", "html", "css"].includes(lang)
    );
  }

  return project.category === normalized;
}

/**
 * Filters projects by category and search query, then sorts them by the given key.
 * Supported sortBy values: "stars" (default), "updated" (pushed_at), "name".
 */
export function filterAndSortProjects(
  projects = [],
  { category = "all", query = "", sortBy = "stars" } = {}
) {
  const list = Array.isArray(projects) ? projects : [];
  const trimmedQuery = String(query || "").trim().toLowerCase();

  const filtered = list.filter((project) => {
    if (!matchesCategory(project, category)) return false;

    if (trimmedQuery) {
      const matchCustomTitle = (project.customTitle || "").toLowerCase().includes(trimmedQuery);
      const matchName = (project.name || "").toLowerCase().includes(trimmedQuery);
      const matchDesc = (project.summary || project.description || "")
        .toLowerCase()
        .includes(trimmedQuery);
      const matchLang = (project.language || "").toLowerCase().includes(trimmedQuery);
      const matchBadge = (project.badge || "").toLowerCase().includes(trimmedQuery);
      const matchTech = (project.techStack || []).some((tech) =>
        String(tech).toLowerCase().includes(trimmedQuery)
      );

      if (
        !matchCustomTitle &&
        !matchName &&
        !matchDesc &&
        !matchLang &&
        !matchBadge &&
        !matchTech
      ) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === "updated") {
      const timeA = Date.parse(a?.pushed_at || a?.updated_at || a?.created_at || 0) || 0;
      const timeB = Date.parse(b?.pushed_at || b?.updated_at || b?.created_at || 0) || 0;
      return timeB - timeA;
    }

    if (sortBy === "name") {
      const nameA = (a?.customTitle || a?.name || "").toLowerCase();
      const nameB = (b?.customTitle || b?.name || "").toLowerCase();
      return nameA.localeCompare(nameB);
    }

    // Default: "stars" descending, breaking ties by featured flag
    const starDiff = (b?.stargazers_count || 0) - (a?.stargazers_count || 0);
    if (starDiff !== 0) return starDiff;
    return (b?.featured ? 1 : 0) - (a?.featured ? 1 : 0);
  });
}

/**
 * Returns non-empty preview screenshots for a project, or an empty array.
 */
export function getShowcaseScreens(project) {
  if (Array.isArray(project?.previews) && project.previews.length > 0) {
    return project.previews;
  }
  return [];
}
