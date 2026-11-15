"use client";

import React from "react";
import { PROJECT_FILTER_CATEGORIES } from "@/data/portfolioData";
import { IconSearch, IconClose } from "./Icons";

export default function ProjectFilterBar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalCount,
  visibleCount,
}) {
  return (
    <div className="w-full max-w-full flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap w-full custom-scrollbar [WebkitOverflowScrolling:touch] touch-pan-x overscroll-x-contain">
        {PROJECT_FILTER_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-slate-900 text-white dark:bg-white dark:text-black shadow-md scale-105"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-300 border border-slate-200/60 dark:border-neutral-700/60"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Search Input and Counter */}
      <div className="flex items-center gap-3 w-full md:w-auto min-w-0 shrink-0">
        <div className="relative flex-1 md:w-56 min-w-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            className="w-full px-3.5 py-1.5 pl-8 pr-7 text-xs rounded-full bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-blue-500 transition-colors"
          />
          <IconSearch className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
            >
              <IconClose className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <span className="text-[11px] font-mono text-slate-500 dark:text-neutral-400 shrink-0 whitespace-nowrap">
          {visibleCount} of {totalCount}
        </span>
      </div>
    </div>
  );
}
