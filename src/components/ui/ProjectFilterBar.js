"use client";

import React from "react";
import { PROJECT_FILTER_CATEGORIES } from "@/data/portfolioData";
import { IconSearch, IconClose } from "./Icons";

const FILTER_THEMES = {
  minimal: {
    container: "w-full max-w-full flex flex-col md:flex-row md:items-center justify-between gap-4",
    accentBar: null,
    eyebrow: null,
    pillBase:
      "px-3 py-1.5 rounded-md text-xs font-medium tracking-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus:ring-1 focus:ring-slate-400",
    pillActive:
      "bg-slate-900 text-white dark:bg-white dark:text-neutral-950 border border-slate-900 dark:border-white",
    pillInactive:
      "bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-900 border border-slate-200 dark:border-neutral-800",
    input:
      "w-full px-3 py-1.5 pl-8 pr-7 text-xs rounded-md bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-slate-900 dark:focus:border-neutral-400 transition-colors",
    searchIcon: "w-3.5 h-3.5 text-slate-400 dark:text-neutral-500",
    clearBtn:
      "text-slate-400 hover:text-slate-700 dark:text-neutral-500 dark:hover:text-white transition-colors",
    counter:
      "text-[11px] font-mono text-slate-500 dark:text-neutral-400 shrink-0 whitespace-nowrap",
  },
  bento: {
    container:
      "w-full max-w-full bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 rounded-[1.5rem] p-3 sm:p-3.5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3.5",
    accentBar: null,
    eyebrow: null,
    pillBase:
      "px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    pillActive:
      "bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border border-indigo-600 dark:border-indigo-500 shadow-sm",
    pillInactive:
      "bg-slate-50 hover:bg-slate-100 text-slate-700 dark:bg-[#1a1a1a] dark:hover:bg-[#222] dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    input:
      "w-full px-3.5 py-1.5 pl-8 pr-7 text-xs rounded-xl bg-slate-50 dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-colors",
    searchIcon: "w-3.5 h-3.5 text-slate-400 dark:text-neutral-500",
    clearBtn:
      "text-slate-400 hover:text-indigo-600 dark:text-neutral-500 dark:hover:text-indigo-400 transition-colors",
    counter:
      "px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 text-[11px] font-mono font-bold text-slate-700 dark:text-neutral-300 shrink-0 whitespace-nowrap",
  },
  glass: {
    container:
      "w-full max-w-full bg-white/50 dark:bg-black/30 backdrop-blur-2xl border border-white/70 dark:border-white/15 rounded-[1.75rem] p-3 sm:px-4 sm:py-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3",
    accentBar: null,
    eyebrow: null,
    pillBase:
      "px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500/40",
    pillActive:
      "bg-slate-900 text-white dark:bg-white dark:text-slate-950 border border-transparent shadow-sm",
    pillInactive:
      "bg-white/55 hover:bg-white/85 text-slate-800 dark:bg-white/[0.06] dark:hover:bg-white/[0.15] dark:text-slate-200 border border-white/80 dark:border-white/10 backdrop-blur-md",
    input:
      "w-full px-3.5 py-1.5 pl-8 pr-7 text-xs rounded-full bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/15 backdrop-blur-md text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-colors",
    searchIcon: "w-3.5 h-3.5 text-slate-500 dark:text-slate-400",
    clearBtn:
      "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors",
    counter:
      "px-2.5 py-1 rounded-full bg-white/60 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-[11px] font-mono font-medium text-slate-700 dark:text-slate-200 shrink-0 whitespace-nowrap",
  },
  cyber: {
    container:
      "relative w-full max-w-full font-mono bg-cyan-50/60 dark:bg-[#050510]/90 border border-cyan-400 dark:border-cyan-500/40 rounded-none p-3.5 sm:p-4",
    accentBar: "h-[2px] w-full bg-cyan-500 dark:bg-[#00f0ff] absolute top-0 left-0",
    eyebrow: "// FILTER_MODULES",
    pillBase:
      "px-3 py-1.5 rounded-none text-[11px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400",
    pillActive:
      "bg-cyan-700 text-white dark:bg-[#00f0ff] dark:text-[#050510] border border-cyan-700 dark:border-[#00f0ff]",
    pillInactive:
      "bg-white/75 text-cyan-900 hover:bg-cyan-700 hover:text-white dark:bg-black/60 dark:text-cyan-300 dark:hover:bg-[#00f0ff] dark:hover:text-[#050510] border border-cyan-400/80 dark:border-cyan-500/40",
    input:
      "w-full px-3 py-1.5 pl-8 pr-7 text-xs font-mono rounded-none bg-white/85 dark:bg-black/70 border border-cyan-400/80 dark:border-cyan-500/40 text-cyan-950 dark:text-[#00f0ff] placeholder-cyan-700/60 dark:placeholder-cyan-500/50 outline-none focus:border-cyan-600 dark:focus:border-[#00f0ff] focus:ring-1 focus:ring-cyan-400 transition-colors",
    searchIcon: "w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400",
    clearBtn:
      "text-cyan-700 hover:text-cyan-950 dark:text-cyan-400 dark:hover:text-[#00f0ff] transition-colors",
    counter:
      "px-2.5 py-1 rounded-none border border-cyan-400/80 dark:border-cyan-500/40 bg-cyan-100/75 dark:bg-cyan-950/40 text-[11px] font-mono font-bold text-cyan-950 dark:text-cyan-300 shrink-0 whitespace-nowrap",
  },
  material3: {
    container:
      "w-full max-w-full bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] rounded-[24px] p-3 sm:p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3.5 font-(family-name:--md-sys-typescale-plain)",
    accentBar: null,
    eyebrow: null,
    pillBase:
      "min-h-[44px] px-4 py-2 text-xs font-medium tracking-normal inline-flex items-center justify-center gap-2 transition-all duration-[420ms] ease-[cubic-bezier(0.38,1.21,0.22,1)] cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    pillActive:
      "rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border border-transparent font-semibold",
    pillInactive:
      "rounded-xl hover:rounded-[18px] bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]",
    input:
      "w-full min-h-[44px] px-4 py-2 pl-10 pr-10 text-xs sm:text-sm rounded-full bg-[var(--md-sys-color-surface-container-highest)] border border-transparent focus:border-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)] outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 transition-all duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]",
    searchIcon: "w-4 h-4 text-[var(--md-sys-color-on-surface-variant)]",
    clearBtn:
      "text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] p-1.5 rounded-full hover:bg-[var(--md-sys-color-surface-container-high)] transition-colors focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    counter:
      "min-h-[36px] inline-flex items-center px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-xs font-medium m3-tabular tabular-nums shrink-0 whitespace-nowrap",
  },
};

export default function ProjectFilterBar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalCount,
  visibleCount,
  variant = "minimal",
}) {
  const theme = FILTER_THEMES[variant] || FILTER_THEMES.minimal;
  const isCyber = variant === "cyber";
  const isMaterial3 = variant === "material3";

  return (
    <div className={`mb-8 min-w-0 ${theme.container}`}>
      {theme.accentBar && <div className={theme.accentBar} aria-hidden="true" />}

      {theme.eyebrow && (
        <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400 mb-2.5">
          {theme.eyebrow}
        </div>
      )}

      <div
        className={`w-full min-w-0 ${
          isCyber
            ? "flex flex-col md:flex-row md:items-center justify-between gap-3.5"
            : "contents"
        }`}
      >
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap w-full min-w-0 flex-1 custom-scrollbar [-webkit-overflow-scrolling:touch] touch-pan-x overscroll-x-contain">
          {PROJECT_FILTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`${theme.pillBase} ${
                  isActive ? theme.pillActive : theme.pillInactive
                }`}
              >
                {isMaterial3 && isActive && (
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input and Counter */}
        <div className="flex items-center gap-2.5 w-full md:w-auto min-w-0 shrink-0">
          <div className="relative flex-1 md:w-52 min-w-0">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isCyber ? "QUERY_PROJECTS..." : "Search projects..."}
              className={theme.input}
            />
            <IconSearch
              className={`${theme.searchIcon} absolute ${isMaterial3 ? "left-3.5" : "left-2.5"} top-1/2 -translate-y-1/2 pointer-events-none`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className={`absolute ${isMaterial3 ? "right-2" : "right-2.5"} top-1/2 -translate-y-1/2 cursor-pointer ${theme.clearBtn}`}
              >
                <IconClose className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <span className={theme.counter}>
            {visibleCount} of {totalCount}
          </span>
        </div>
      </div>
    </div>
  );
}
