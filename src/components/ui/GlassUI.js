"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import ScreenshotModal from "./ScreenshotModal";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectFilterBar from "./ProjectFilterBar";
import GitHubHeatmap from "./GitHubHeatmap";
import { usePortfolioProjects } from "@/hooks/usePortfolioProjects";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import { getProjectSlug, getShowcaseScreens } from "@/lib/projectHelpers";
import {
  IconSun,
  IconMoon,
  IconDownload,
  IconExternal,
  IconLayers,
  IconFileText,
  IconActivity,
  IconMail,
  IconArrowRight,
  IconGithub,
  IconLinkedin,
  IconInstagram,
  IconAndroid,
  IconBox,
  IconTerminal,
  IconStar,
  IconChevronUp,
  IconChevronDown,
} from "./Icons";
import {
  PERSONAL_INFO,
  ABOUT_THEMED_CONTENT,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

const WORKSPACE_TABS = [
  { id: "overview", label: "Overview", icon: IconLayers },
  { id: "apps", label: "Apps", icon: IconBox },
  { id: "telemetry", label: "Telemetry", icon: IconActivity },
  { id: "timeline", label: "Timeline", icon: IconFileText },
  { id: "connect", label: "Connect", icon: IconMail },
];

const SORT_OPTIONS = [
  { id: "stars", label: "Stars" },
  { id: "updated", label: "Recent" },
  { id: "name", label: "Name" },
];

function renderDomainIcon(iconKey, className = "w-4 h-4") {
  switch (iconKey) {
    case "mobile":
    case "media":
      return <IconAndroid className={className} />;
    case "systems":
    case "linux":
      return <IconTerminal className={className} />;
    case "cloud":
    case "security":
      return <IconBox className={className} />;
    case "tools":
    case "ai":
    default:
      return <IconActivity className={className} />;
  }
}

export default function GlassUI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const [activePane, setActivePane] = useState("overview");
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const canvasRef = useRef(null);

  usePointerTracker(canvasRef);

  const glassLenses = ABOUT_THEMED_CONTENT.glass?.lenses || [];
  const [activeLensId, setActiveLensId] = useState(glassLenses[0]?.id || "story");
  const activeLens =
    glassLenses.find((lens) => lens.id === activeLensId) || glassLenses[0] || null;

  const {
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
  } = usePortfolioProjects(publicProjects, privateProjects, { limit: 6 });

  const featuredSpotlight = React.useMemo(() => {
    const featured = sortedProjects.filter((p) => p.featured);
    return (featured.length > 0 ? featured : sortedProjects).slice(0, 4);
  }, [sortedProjects]);

  const switchPane = (paneId) => {
    setActivePane(paneId);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      ref={canvasRef}
      className="min-h-screen relative font-sans text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-[#030712] transition-colors duration-700 pb-28 max-w-full w-full overflow-x-clip"
    >
      {/* Atmospheric Layered Light Strata, Frosted Geometry & Pointer Aura */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden glass-page-bg"
      >
        {/* Layered calm light strata (sapphire, indigo, teal/cyan, muted slate) */}
        <div className="absolute -top-[18%] -left-[12%] w-[125%] h-[42%] -rotate-6 bg-gradient-to-r from-blue-500/22 via-indigo-400/20 to-slate-400/15 dark:from-blue-600/24 dark:via-indigo-600/20 dark:to-slate-700/18 blur-[72px]" />
        <div className="absolute top-[28%] -right-[14%] w-[95%] h-[34%] rotate-3 bg-gradient-to-l from-indigo-500/20 via-sky-400/18 to-transparent dark:from-indigo-500/22 dark:via-blue-700/18 dark:to-transparent blur-[84px]" />
        <div className="absolute -bottom-[10%] -left-[10%] w-[120%] h-[38%] -rotate-2 bg-gradient-to-r from-teal-400/22 via-cyan-400/18 to-blue-500/18 dark:from-teal-600/20 dark:via-cyan-700/18 dark:to-indigo-700/22 blur-[78px]" />

        {/* Subtle crisp horizon specular band for glass refraction */}
        <div className="absolute inset-x-[-10%] top-[44%] h-px -rotate-3 bg-gradient-to-r from-transparent via-white/75 dark:via-cyan-300/25 to-transparent" />
        <div className="absolute inset-x-[-10%] top-[72%] h-px rotate-2 bg-gradient-to-r from-transparent via-sky-400/35 dark:via-indigo-300/20 to-transparent" />

        {/* Large geometric frosted ring accents */}
        <div className="absolute -top-28 -right-24 w-[28rem] sm:w-[36rem] aspect-square rounded-full border border-white/65 dark:border-white/[0.11] bg-gradient-to-br from-blue-300/18 via-transparent to-indigo-400/12 dark:from-blue-500/[0.09] dark:via-transparent dark:to-indigo-500/[0.06]" />
        <div className="hidden sm:block absolute -top-12 -right-8 w-[19rem] sm:w-[25rem] aspect-square rounded-full border border-blue-500/15 dark:border-cyan-300/[0.09]" />

        <div className="absolute top-[38%] -left-32 w-[22rem] sm:w-[30rem] aspect-square rounded-full border border-white/60 dark:border-white/[0.09] bg-gradient-to-tr from-teal-300/16 via-transparent to-sky-300/12 dark:from-teal-500/[0.08] dark:via-transparent dark:to-sky-500/[0.05]" />
        <div className="hidden md:block absolute top-[43%] -left-16 w-[14rem] sm:w-[20rem] aspect-square rounded-full border border-teal-500/15 dark:border-sky-300/[0.08]" />

        <div className="absolute -bottom-36 right-[14%] w-[20rem] sm:w-[28rem] aspect-square rounded-full border border-white/55 dark:border-white/[0.08] bg-gradient-to-t from-indigo-300/16 via-cyan-300/10 to-transparent dark:from-indigo-500/[0.08] dark:via-cyan-500/[0.04] dark:to-transparent" />
      </div>
      <div aria-hidden="true" className="glass-cursor-aura absolute inset-0 z-0 pointer-events-none" />

      {/* Minimal Top Frosted Utility Bar (No Traditional Nav) */}
      <header className="relative z-20 max-w-7xl mx-auto px-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => switchPane("overview")}
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/70 dark:bg-white/[0.08] backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-sm hover:bg-white/90 dark:hover:bg-white/[0.14] transition-all cursor-pointer min-w-0"
            >
              <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-sm">
                A
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white truncate">
                {PERSONAL_INFO.name}.
              </span>
              <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Spatial OS
              </span>
            </button>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/65 dark:bg-white/[0.07] backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-white/[0.15] hover:text-slate-950 dark:hover:text-white transition-all shrink-0"
            >
              <span>About</span>
              <IconArrowRight className="w-3 h-3 opacity-70" />
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              className="w-9 h-9 flex items-center justify-center rounded-full text-slate-700 dark:text-slate-200 bg-white/70 dark:bg-white/[0.08] border border-white/80 dark:border-white/15 backdrop-blur-2xl shadow-sm hover:bg-white/90 dark:hover:bg-white/[0.16] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              title="Toggle light/dark mode"
              aria-label="Toggle theme"
            >
              {themeMode === "dark" ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
            </button>

            <select
              value={currentStyle}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select theme style"
              className="h-9 bg-white/75 dark:bg-slate-900/80 border border-white/80 dark:border-white/15 backdrop-blur-2xl text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none cursor-pointer rounded-full px-3.5 shadow-sm hover:bg-white/95 dark:hover:bg-slate-800/90 focus:ring-2 focus:ring-blue-500/40 transition-all"
            >
              <option value="glass" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Glass</option>
              <option value="material3" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Material 3</option>
              <option value="minimal" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Minimal</option>
              <option value="bento" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Bento</option>
              <option value="cyber" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Cyber</option>
              <option value="terminal" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Terminal</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Spatial Canvas Workspace */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {/* WORKSPACE 1: OVERVIEW */}
        {activePane === "overview" && (
          <div className="space-y-8">
            {/* Hero Spatial Window */}
            <ScrollReveal animation="blur-in" duration={700}>
              <section className="rounded-[2.25rem] bg-white/60 dark:bg-white/[0.05] backdrop-blur-2xl border border-white/85 dark:border-white/15 shadow-xl p-6 sm:p-10 md:p-12 overflow-hidden relative">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-200/70 dark:border-white/10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-blue-400/15 border border-blue-500/20 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{PERSONAL_INFO.statusText}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {PERSONAL_INFO.location}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 min-w-0">
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-4 break-words">
                      {PERSONAL_INFO.fullName}
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium mb-3">
                      {PERSONAL_INFO.roles.join(" · ")}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mb-8">
                      {PERSONAL_INFO.tagline}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => switchPane("apps")}
                        className="min-h-[44px] px-6 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center gap-2"
                      >
                        <IconBox className="w-4 h-4" />
                        <span>Open Apps ({allProjects.length})</span>
                      </button>

                      <Link
                        href="/about"
                        className="min-h-[44px] px-5 py-2.5 rounded-full bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/80 dark:border-white/15 backdrop-blur-md text-slate-800 dark:text-white font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-2"
                      >
                        <span>About & Bio</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={PERSONAL_INFO.contact.resumeUrl}
                        download={PERSONAL_INFO.contact.resumeFilename}
                        className="min-h-[44px] px-5 py-2.5 rounded-full bg-white/60 dark:bg-white/[0.06] hover:bg-white/85 dark:hover:bg-white/[0.14] border border-white/80 dark:border-white/15 backdrop-blur-md text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <IconFileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span>Resume PDF</span>
                      </a>
                    </div>
                  </div>

                  {/* Spatial Quick-Jump Stats Card */}
                  <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => switchPane("apps")}
                      className="p-4 rounded-3xl bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-left hover:bg-white/90 dark:hover:bg-white/[0.12] transition-all cursor-pointer"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                        Apps
                      </span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {allProjects.length}
                      </span>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 block mt-1 font-medium">
                        Repositories
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => switchPane("telemetry")}
                      className="p-4 rounded-3xl bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-left hover:bg-white/90 dark:hover:bg-white/[0.12] transition-all cursor-pointer"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                        Toolchains
                      </span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {SKILLS_DATA.length}
                      </span>
                      <span className="text-[11px] text-indigo-600 dark:text-indigo-400 block mt-1 font-medium">
                        Skill Clusters
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => switchPane("timeline")}
                      className="p-4 rounded-3xl bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-left hover:bg-white/90 dark:hover:bg-white/[0.12] transition-all cursor-pointer"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                        Timeline
                      </span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {EXPERIENCE_DATA.length + ACHIEVEMENTS_DATA.length}
                      </span>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 block mt-1 font-medium">
                        Milestones
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => switchPane("connect")}
                      className="p-4 rounded-3xl bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-left hover:bg-white/90 dark:hover:bg-white/[0.12] transition-all cursor-pointer"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                        Connect
                      </span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        4
                      </span>
                      <span className="text-[11px] text-sky-600 dark:text-sky-400 block mt-1 font-medium">
                        Direct Channels
                      </span>
                    </button>
                  </div>
                </div>
              </section>
            </ScrollReveal>

            {/* Interactive Focal-Lens About Card */}
            <section className="rounded-[2rem] bg-white/55 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/80 dark:border-white/10 p-6 sm:p-8 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <IconActivity className="w-4 h-4 text-blue-500" />
                  <span>Focal Lenses · Engineering Identity</span>
                </h2>
                <Link
                  href="/about"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Full Bio</span>
                  <IconArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {glassLenses.length > 0 && activeLens && (
                <div className="space-y-5">
                  <div
                    role="tablist"
                    aria-label="Engineering focus lenses"
                    className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white/65 dark:bg-white/[0.06] border border-white/85 dark:border-white/15 backdrop-blur-xl max-w-full"
                  >
                    {glassLenses.map((lens) => {
                      const isActive = lens.id === activeLens.id;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveLensId(lens.id)}
                          className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                            isActive
                              ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                              : "text-slate-700 dark:text-slate-300 hover:bg-white/75 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white"
                          }`}
                        >
                          {lens.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-3xl bg-white/55 dark:bg-white/[0.04] border border-white/80 dark:border-white/10 p-5 sm:p-6 space-y-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                        {activeLens.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {activeLens.body}
                      </p>
                    </div>

                    {Array.isArray(activeLens.highlights) && activeLens.highlights.length > 0 && (
                      <ul className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                        {activeLens.highlights.map((item) => (
                          <li
                            key={item}
                            className="px-3.5 py-1.5 rounded-full bg-white/75 dark:bg-white/[0.07] border border-white/85 dark:border-white/15 text-xs font-medium text-slate-800 dark:text-slate-200"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Quick Featured Spotlight Grid */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Featured Spatial Spotlight
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Flagship Android and systems engineering builds
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => switchPane("apps")}
                  className="px-4 py-2 rounded-full bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/15 text-xs font-semibold text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/20 transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>All Apps</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredSpotlight.map((project) => {
                  const slug = getProjectSlug(project);
                  const screens = getShowcaseScreens(project);
                  return (
                    <div
                      key={project.id || project.name}
                      className="rounded-[2rem] bg-white/60 dark:bg-white/[0.05] backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 shadow-md hover:border-blue-400/50 dark:hover:border-blue-400/40 transition-all flex flex-col justify-between gap-4 min-w-0"
                    >
                      <div className="flex items-start justify-between gap-4 min-w-0">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            {project.badge && (
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                                {project.badge}
                              </span>
                            )}
                            {project.language && (
                              <span className="px-2.5 py-0.5 rounded-full bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                                {project.language}
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2 break-words">
                            {project.customTitle || project.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {project.summary || project.description || "Systems & application engineering module."}
                          </p>
                        </div>

                        {screens[0] && (
                          <button
                            type="button"
                            onClick={() => setSelectedScreenshot(screens[0])}
                            className="shrink-0 w-16 aspect-[9/16] rounded-2xl overflow-hidden border border-white/80 dark:border-white/15 shadow-sm hover:scale-105 transition-transform cursor-pointer bg-slate-200 dark:bg-slate-900"
                            aria-label={`Preview ${project.customTitle || project.name}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={screens[0].url}
                              alt={screens[0].title || project.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/70 dark:border-white/10">
                        <Link
                          href={`/projects/${slug}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition-opacity"
                        >
                          <span>Case Study</span>
                          <IconArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/20 transition-all cursor-pointer"
                        >
                          <IconLayers className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>
                        {project.latestRelease?.primaryAsset && (
                          <a
                            href={project.latestRelease.primaryAsset.downloadUrl}
                            download
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                          >
                            <IconDownload className="w-3.5 h-3.5" />
                            <span>{project.latestRelease.hasApk ? "APK" : "Release"}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* WORKSPACE 2: APPS */}
        {activePane === "apps" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
                  Spatial App Launcher
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  Projects & Builds
                </h1>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/65 dark:bg-white/[0.06] border border-white/80 dark:border-white/15 backdrop-blur-xl self-start sm:self-auto">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      sortBy === opt.id
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <ProjectFilterBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalCount={allProjects.length}
              visibleCount={filteredProjects.length}
              variant="glass"
            />

            {visibleProjects.length === 0 ? (
              <div className="rounded-[2rem] bg-white/60 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/80 dark:border-white/15 p-10 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  No projects match the current filter or search query.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-5 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {visibleProjects.map((project, idx) => {
                  const slug = getProjectSlug(project);
                  const screens = getShowcaseScreens(project);
                  return (
                    <article
                      key={project.id || project.name}
                      className="rounded-[2.25rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/85 dark:border-white/15 p-6 sm:p-7 shadow-lg hover:border-blue-400/50 dark:hover:border-white/25 transition-all flex flex-col justify-between gap-5 min-w-0"
                    >
                      <div className="space-y-4 min-w-0">
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-white/10">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                            {typeof project.stargazers_count === "number" && (
                              <span className="inline-flex items-center gap-1">
                                <IconStar className="w-3.5 h-3.5 text-amber-500" />
                                <span>{project.stargazers_count}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div>
                          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2 break-words">
                            {project.customTitle || project.name}
                          </h2>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                            {project.summary || project.description || "Foundational exploration module."}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          {project.language && (
                            <span className="px-3 py-1 rounded-full bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/10 text-xs font-mono text-slate-800 dark:text-slate-100">
                              {project.language}
                            </span>
                          )}
                          {(project.version || project.latestRelease?.tagName) && (
                            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 max-w-[180px] truncate">
                              {project.version || project.latestRelease.tagName}
                            </span>
                          )}
                          {project.badge && (
                            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-700 dark:text-blue-300 max-w-[190px] truncate">
                              {project.badge}
                            </span>
                          )}
                        </div>

                        {project.recentCommits && project.recentCommits.length > 0 && (
                          <div className="rounded-2xl bg-white/55 dark:bg-white/[0.04] border border-white/80 dark:border-white/10 p-3.5 space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                              Recent Commits
                            </span>
                            {project.recentCommits.slice(0, 2).map((commit) => (
                              <div key={commit.sha} className="flex items-baseline justify-between gap-2 text-xs min-w-0">
                                <div className="flex items-baseline gap-2 min-w-0 flex-1">
                                  <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 shrink-0">
                                    {commit.sha?.substring(0, 7)}
                                  </span>
                                  <span className="text-slate-700 dark:text-slate-200 truncate">
                                    {commit.commit?.message?.split("\n")[0]}
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                  {commit.commit?.author?.date
                                    ? new Date(commit.commit.author.date).toLocaleDateString()
                                    : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {screens.length > 0 && (
                          <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar [-webkit-overflow-scrolling:touch] touch-pan-x overscroll-x-contain">
                            {screens.map((prev, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => setSelectedScreenshot(prev)}
                                className="group relative shrink-0 w-20 sm:w-24 aspect-[9/16] rounded-2xl overflow-hidden border border-white/80 dark:border-white/15 shadow-sm hover:scale-105 transition-transform bg-slate-200 dark:bg-neutral-900 cursor-pointer"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={prev.url}
                                  alt={prev.title || "Screenshot"}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-1 bg-gradient-to-t from-black/85 to-transparent text-[9px] text-white truncate">
                                  {prev.title}
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Rounded-full Action Controls (zero ml-auto wrap issues) */}
                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/70 dark:border-white/10">
                        <Link
                          href={`/projects/${slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shrink-0"
                        >
                          <span>Case Study</span>
                          <IconArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                        >
                          <IconLayers className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>

                        {project.latestRelease?.primaryAsset && (
                          <a
                            href={project.latestRelease.primaryAsset.downloadUrl}
                            download
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors max-w-full min-w-0"
                          >
                            <IconDownload className="w-3.5 h-3.5 shrink-0" />
                            <span className="shrink-0">
                              Download {project.latestRelease.hasApk ? "APK" : "Release"}
                            </span>
                            <span className="text-[11px] font-mono opacity-85 font-normal truncate min-w-0">
                              ({project.latestRelease.primaryAsset.sizeFormatted})
                            </span>
                          </a>
                        )}

                        {project.html_url && (
                          <a
                            href={project.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/20 transition-all shrink-0"
                          >
                            <span>Code</span>
                            <IconExternal className="w-3 h-3 opacity-70" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {filteredProjects.length > 6 && (
              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/70 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/80 dark:border-white/15 text-slate-900 dark:text-white font-bold transition-all cursor-pointer text-xs sm:text-sm"
                >
                  <span>
                    {showAll
                      ? "Show Less"
                      : `Show More (${filteredProjects.length - 6} more)`}
                  </span>
                  {showAll ? (
                    <IconChevronUp className="w-4 h-4" />
                  ) : (
                    <IconChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* WORKSPACE 3: TELEMETRY */}
        {activePane === "telemetry" && (
          <div className="space-y-8">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
                System Diagnostics & Stack
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Telemetry & Skills
              </h1>
            </div>

            <GitHubHeatmap username={PERSONAL_INFO.contact.githubUsername} variant="glass" />

            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Technical Arsenal Clusters
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SKILLS_DATA.map((skillset, i) => (
                  <div
                    key={i}
                    className="rounded-[2rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 shadow-md"
                  >
                    <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200/70 dark:border-white/10">
                      <span className="w-8 h-8 rounded-full bg-blue-500/15 dark:bg-blue-400/15 flex items-center justify-center text-blue-600 dark:text-blue-300 shrink-0">
                        {renderDomainIcon(skillset.icon, "w-4 h-4")}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {skillset.category}
                      </h3>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {skillset.tools.map((tool) => (
                        <li
                          key={tool}
                          className="px-3 py-1 rounded-full bg-white/70 dark:bg-white/[0.06] border border-white/80 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* WORKSPACE 4: TIMELINE */}
        {activePane === "timeline" && (
          <div className="space-y-8">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
                Chronology & Milestones
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Experience & Achievements
              </h1>
            </div>

            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Education & Training
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {EXPERIENCE_DATA.map((job, idx) => (
                  <div
                    key={idx}
                    className="rounded-[2rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300">
                          {job.period}
                        </span>
                        <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {job.role}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                        {job.company}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {job.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Key Milestones
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {ACHIEVEMENTS_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-[2rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 shadow-md"
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="w-8 h-8 rounded-full bg-indigo-500/15 dark:bg-indigo-400/15 flex items-center justify-center text-indigo-600 dark:text-indigo-300 shrink-0">
                        {renderDomainIcon(item.icon, "w-4 h-4")}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* WORKSPACE 5: CONNECT */}
        {activePane === "connect" && (
          <div className="space-y-8">
            <section className="rounded-[2.5rem] bg-white/65 dark:bg-black/35 backdrop-blur-2xl border border-white/85 dark:border-white/15 p-8 sm:p-12 text-center shadow-xl">
              <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-3">
                Direct Channels & Resume
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                Let's Build Together.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="min-h-[44px] px-7 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] transition-transform inline-flex items-center gap-2"
                >
                  <IconMail className="w-4 h-4" />
                  <span>Email {PERSONAL_INFO.contact.email}</span>
                </a>
                <a
                  href={PERSONAL_INFO.contact.resumeUrl}
                  download={PERSONAL_INFO.contact.resumeFilename}
                  className="min-h-[44px] px-7 py-3 rounded-full bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 text-slate-900 dark:text-white font-bold text-xs sm:text-sm hover:bg-white dark:hover:bg-white/20 transition-all inline-flex items-center gap-2"
                >
                  <IconFileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Download Resume</span>
                </a>
                <Link
                  href="/about"
                  className="min-h-[44px] px-6 py-3 rounded-full bg-white/60 dark:bg-white/[0.06] border border-white/80 dark:border-white/15 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm hover:bg-white dark:hover:bg-white/15 transition-all inline-flex items-center gap-2"
                >
                  <span>Full Profile</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[1.75rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-5 hover:border-blue-400/60 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <IconGithub className="w-5 h-5 text-slate-800 dark:text-white" />
                  <IconExternal className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">GitHub</div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                  {PERSONAL_INFO.handle}
                </div>
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[1.75rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-5 hover:border-blue-400/60 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <IconLinkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <IconExternal className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">LinkedIn</div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                  in/nalliakshaykumar
                </div>
              </a>

              <a
                href={PERSONAL_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[1.75rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-5 hover:border-blue-400/60 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <IconInstagram className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  <IconExternal className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">Instagram</div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                  @mr_mirk_rex
                </div>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="rounded-[1.75rem] bg-white/60 dark:bg-black/35 backdrop-blur-2xl border border-white/80 dark:border-white/15 p-5 hover:border-blue-400/60 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <IconMail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <IconExternal className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">Email</div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                  {PERSONAL_INFO.contact.email}
                </div>
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Primary Navigation: Centered Floating Bottom Glass Dock */}
      <nav
        aria-label="Spatial workspace dock"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1.5rem)] rounded-full bg-white/75 dark:bg-[#0b1120]/80 backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-2xl px-2 py-1.5"
      >
        <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar [-webkit-overflow-scrolling:touch] touch-pan-x">
          {WORKSPACE_TABS.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activePane === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => switchPane(tab.id)}
                className={`min-h-[44px] px-3.5 sm:px-4 rounded-full inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant="glass"
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        variant="glass"
      />
    </div>
  );
}
