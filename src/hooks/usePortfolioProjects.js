"use client";

import { useState, useMemo } from "react";
import { filterAndSortProjects } from "@/lib/projectHelpers";

/**
 * Shared client hook for managing project filtering, search, sorting,
 * and pagination state across all portfolio UI themes.
 */
export function usePortfolioProjects(
  publicProjects = [],
  privateProjects = [],
  options = {}
) {
  const {
    initialCategory = "all",
    initialQuery = "",
    initialSortBy = "stars",
    initialShowAll = false,
    limit = 6,
  } = options || {};

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState(initialSortBy);
  const [showAll, setShowAll] = useState(initialShowAll);

  const allProjects = useMemo(
    () => [...(publicProjects || []), ...(privateProjects || [])],
    [publicProjects, privateProjects]
  );

  const sortedProjects = useMemo(
    () => filterAndSortProjects(allProjects, { category: "all", query: "", sortBy }),
    [allProjects, sortBy]
  );

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(sortedProjects, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [sortedProjects, activeCategory, searchQuery, sortBy]
  );

  const visibleProjects = useMemo(
    () => (showAll ? filteredProjects : filteredProjects.slice(0, limit)),
    [filteredProjects, showAll, limit]
  );

  return {
    allProjects,
    sortedProjects,
    filteredProjects,
    visibleProjects,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    showAll,
    setShowAll,
  };
}

export default usePortfolioProjects;
