"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import ScreenshotModal from "./ScreenshotModal";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectFilterBar from "./ProjectFilterBar";
import GitHubHeatmap from "./GitHubHeatmap";
import { usePortfolioProjects } from "@/hooks/usePortfolioProjects";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import { getProjectSlug } from "@/lib/projectHelpers";
import {
  IconSun,
  IconMoon,
  IconDownload,
  IconExternal,
  IconLayers,
  IconFileText,
  IconMail,
  IconActivity,
  IconBox,
  IconArrowRight,
  IconGithub,
  IconLinkedin,
  IconInstagram,
} from "./Icons";
import {
  PERSONAL_INFO,
  ABOUT_THEMED_CONTENT,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

const THEME_OPTIONS = [
  { value: "material3", label: "Material 3" },
  { value: "minimal", label: "Minimal" },
  { value: "bento", label: "Bento" },
  { value: "glass", label: "Glass" },
  { value: "cyber", label: "Cyber" },
  { value: "terminal", label: "Terminal" },
];

const NAV_ITEMS = [
  { id: "hero", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "activity", label: "Telemetry" },
  { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" },
];

function BentoTiltCard({ as: Component = "div", id, className = "", children }) {
  const cardRef = useRef(null);
  usePointerTracker(cardRef, { tiltMax: 2.2 });

  return (
    <Component
      ref={cardRef}
      id={id}
      className={`bento-tilt-card overflow-hidden ${className}`}
    >
      {children}
    </Component>
  );
}

export default function BentoUI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bentoTiles = ABOUT_THEMED_CONTENT.bento.tiles;

  const {
    allProjects,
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
  } = usePortfolioProjects(publicProjects, privateProjects, { limit: 5 });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-100 dark:bg-[#070709] text-slate-900 dark:text-neutral-200 font-sans px-3 py-4 sm:p-6 lg:p-8 pb-28 transition-colors duration-500 overflow-x-clip max-w-full w-full">
      {/* Desk-Mat Matrix & Architectural Tonal Canvas Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bento-page-bg"
      >
        {/* Subtle indigo / emerald / slate corner tonal pools */}
        <div className="absolute -top-[16%] -left-[10%] w-[52vw] max-w-[780px] aspect-square rounded-full bg-indigo-400/22 dark:bg-indigo-500/[0.15] blur-[110px]" />
        <div className="absolute top-[26%] -right-[12%] w-[46vw] max-w-[700px] aspect-square rounded-full bg-emerald-400/18 dark:bg-emerald-500/[0.10] blur-[120px]" />
        <div className="absolute -bottom-[18%] left-[18%] w-[50vw] max-w-[760px] aspect-square rounded-full bg-slate-400/22 dark:bg-indigo-900/[0.18] blur-[120px]" />

        {/* Architectural drafting canvas frame */}
        <div className="absolute inset-3 sm:inset-5 border border-slate-900/[0.06] dark:border-white/[0.06] rounded-[1.5rem]" />

        {/* Subtle corner anchor brackets on desk-mat canvas */}
        <span className="hidden sm:block absolute top-5 left-5 w-5 h-5 border-t border-l border-indigo-500/35 dark:border-indigo-400/35 rounded-tl-[1.5rem]" />
        <span className="hidden sm:block absolute top-5 right-5 w-5 h-5 border-t border-r border-indigo-500/35 dark:border-indigo-400/35 rounded-tr-[1.5rem]" />
        <span className="hidden sm:block absolute bottom-5 left-5 w-5 h-5 border-b border-l border-emerald-500/35 dark:border-emerald-400/35 rounded-bl-[1.5rem]" />
        <span className="hidden sm:block absolute bottom-5 right-5 w-5 h-5 border-b border-r border-emerald-500/35 dark:border-emerald-400/35 rounded-br-[1.5rem]" />

        {/* Whisper-subtle dashed rhythm columns behind the Bento grid */}
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 opacity-70">
          <div className="border-x border-dashed border-slate-900/[0.05] dark:border-white/[0.05] h-full" />
          <div className="border-r border-dashed border-slate-900/[0.05] dark:border-white/[0.05] h-full" />
          <div className="hidden lg:block border-r border-dashed border-slate-900/[0.05] dark:border-white/[0.05] h-full" />
          <div className="hidden lg:block border-r border-dashed border-slate-900/[0.05] dark:border-white/[0.05] h-full" />
        </div>
      </div>

      {/* Top Floating Rounded Bento Nav */}
      <nav className="sticky top-2 z-40 max-w-7xl mx-auto mb-5 sm:mb-6">
        <div className="bg-white/95 dark:bg-[#111]/95 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-2xl px-3 sm:px-5 flex items-center justify-between h-12 shadow-sm gap-2 min-w-0">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="text-sm font-black tracking-tight text-slate-900 dark:text-white truncate min-w-0 cursor-pointer"
          >
            {PERSONAL_INFO.name}
            <span className="text-indigo-500">.</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/about"
              className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-lg transition-colors"
            >
              About
            </Link>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {themeMode === "dark" ? (
                <IconSun className="w-3.5 h-3.5" />
              ) : (
                <IconMoon className="w-3.5 h-3.5" />
              )}
            </button>

            <select
              value={currentStyle || "bento"}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select theme style"
              className="max-w-[108px] sm:max-w-none bg-slate-100 dark:bg-neutral-800 text-[10px] font-bold uppercase tracking-widest text-slate-700 dark:text-neutral-200 outline-none cursor-pointer rounded-xl px-2 sm:px-3 py-1.5 border border-transparent hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
            >
              {THEME_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-neutral-100"
                >
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              <span
                className={`block w-3.5 h-0.5 bg-slate-600 dark:bg-neutral-300 transition-all ${
                  mobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-3.5 h-0.5 bg-slate-600 dark:bg-neutral-300 transition-all ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 rounded-2xl mt-2 px-3 py-2.5 flex flex-col gap-1 shadow-sm">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-left py-2 px-3 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-colors"
            >
              About &amp; Manifesto →
            </Link>
          </div>
        </div>
      </nav>

      {/* Unified 12-Col Mixed-Span Dashboard Grid */}
      <main className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-5">
        {/* ROW 1-2 LEFT: Hero Bento Tile (md:4, lg:6, 2 rows tall) */}
        <ScrollReveal
          animation="fade-up"
          delay={60}
          className="md:col-span-4 lg:col-span-6 md:row-span-2 min-w-0"
        >
          <BentoTiltCard
            as="section"
            id="hero"
            className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8 lg:p-10 rounded-[2rem] h-full flex flex-col justify-between shadow-sm hover:shadow-md min-w-0"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 rounded-full text-[11px] font-bold uppercase tracking-widest border border-indigo-200/80 dark:border-indigo-800/60">
                  Native Android &amp; Systems
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-4 break-words">
                {PERSONAL_INFO.name}.
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-neutral-300 font-normal leading-relaxed mb-4 break-words">
                {PERSONAL_INFO.tagline}
              </p>
              <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-neutral-400 break-words">
                {PERSONAL_INFO.statusText}
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-slate-200/80 dark:border-neutral-800 flex flex-wrap gap-2.5 items-center">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-xl shadow-sm hover:opacity-90 transition-opacity cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm"
              >
                <IconLayers className="w-4 h-4" />
                <span>Explore Grid</span>
              </button>
              <Link
                href="/about"
                className="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/50 font-bold rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-950 transition-colors inline-flex items-center gap-1.5 text-xs sm:text-sm"
              >
                <span>About</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className="px-4 py-2.5 bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white font-bold rounded-xl transition-colors inline-flex items-center gap-2 text-xs sm:text-sm"
              >
                <IconFileText className="w-4 h-4 text-slate-500 dark:text-neutral-400" />
                <span>Resume</span>
              </a>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* ROW 1 RIGHT A: North Star / Mission Tile (md:2, lg:3) */}
        <ScrollReveal
          animation="fade-up"
          delay={120}
          className="md:col-span-2 lg:col-span-3 min-w-0"
        >
          <BentoTiltCard
            id="about"
            className="bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 dark:from-indigo-700 dark:via-violet-800 dark:to-purple-950 rounded-[2rem] h-full text-white shadow-sm hover:shadow-lg min-w-0"
          >
            <Link
              href="/about"
              className="relative z-10 p-6 sm:p-7 h-full flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-100/90">
                    {bentoTiles.northStar.label}
                  </span>
                  <IconArrowRight className="w-4 h-4 text-indigo-100 group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight mb-2">
                  {bentoTiles.northStar.title}
                </h2>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed line-clamp-4">
                  {bentoTiles.northStar.summary}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-100">
                <span>{bentoTiles.northStar.meta} →</span>
              </span>
            </Link>
          </BentoTiltCard>
        </ScrollReveal>

        {/* ROW 1 RIGHT B: Connect Quick Tile (md:2, lg:3) */}
        <ScrollReveal
          animation="fade-up"
          delay={160}
          className="md:col-span-2 lg:col-span-3 min-w-0"
        >
          <BentoTiltCard className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-7 rounded-[2rem] h-full flex flex-col justify-between shadow-sm hover:shadow-md min-w-0">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <IconMail className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available
                </span>
              </div>
              <h2 className="font-extrabold text-slate-900 dark:text-white text-lg">
                Connect
              </h2>
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="text-xs font-mono text-slate-500 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mt-1 block truncate"
              >
                {PERSONAL_INFO.contact.email}
              </a>
            </div>

            <div className="relative z-10 mt-5 pt-4 border-t border-slate-200/80 dark:border-neutral-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 flex items-center justify-center text-slate-700 dark:text-neutral-200 transition-colors"
                >
                  <IconGithub className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 flex items-center justify-center text-slate-700 dark:text-neutral-200 transition-colors"
                >
                  <IconLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 flex items-center justify-center text-slate-700 dark:text-neutral-200 transition-colors"
                >
                  <IconInstagram className="w-4 h-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Reach out →
              </button>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* ROW 2 RIGHT: Active Stack / Skills Pulse Tile (md:6, lg:6) */}
        <ScrollReveal
          animation="fade-up"
          delay={200}
          className="md:col-span-6 lg:col-span-6 min-w-0"
        >
          <BentoTiltCard
            id="skills"
            className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-7 rounded-[2rem] h-full shadow-sm hover:shadow-md min-w-0"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>{bentoTiles.stackFocus.title}</span>
                </h2>
                <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold">
                  {bentoTiles.stackFocus.label}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed mb-4">
                {bentoTiles.stackFocus.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILLS_DATA.map((group) => (
                  <div
                    key={group.category}
                    className="bg-slate-50 dark:bg-[#171717] border border-slate-200/80 dark:border-neutral-800 rounded-2xl p-3 min-w-0"
                  >
                    <h3 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-neutral-400 font-bold mb-1.5 truncate">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {group.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 bg-white dark:bg-[#222] text-slate-700 dark:text-neutral-300 rounded-md text-[11px] font-semibold border border-slate-200/80 dark:border-neutral-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* ROW 3: BENTO METRIC BIO TILES (education + engineeringRule, md:3+3, lg:6+6) */}
        <ScrollReveal
          animation="fade-up"
          delay={220}
          className="md:col-span-3 lg:col-span-6 min-w-0"
        >
          <BentoTiltCard className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-7 rounded-[2rem] h-full flex flex-col justify-between shadow-sm hover:shadow-md min-w-0">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">
                  {bentoTiles.education.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#1f1f1f] border border-slate-200 dark:border-neutral-800 text-[11px] font-mono text-slate-600 dark:text-neutral-300">
                  {bentoTiles.education.meta}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white mb-2 break-words">
                {bentoTiles.education.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed break-words">
                {bentoTiles.education.summary}
              </p>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        <ScrollReveal
          animation="fade-up"
          delay={250}
          className="md:col-span-3 lg:col-span-6 min-w-0"
        >
          <BentoTiltCard className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-7 rounded-[2rem] h-full flex flex-col justify-between shadow-sm hover:shadow-md min-w-0">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
                  {bentoTiles.engineeringRule.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/50 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 truncate max-w-[200px]">
                  {bentoTiles.engineeringRule.meta}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white mb-2 break-words">
                {bentoTiles.engineeringRule.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed break-words">
                {bentoTiles.engineeringRule.summary}
              </p>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* FILTER BAR TILE (md:6, lg:12) */}
        <div
          id="projects"
          className="md:col-span-6 lg:col-span-12 min-w-0 pt-2 space-y-4 scroll-mt-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">
                Project Matrix
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Featured Systems &amp; Case Studies
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label className="inline-flex items-center gap-2 bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                  Sort
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort projects"
                  className="bg-transparent font-bold text-slate-800 dark:text-neutral-200 outline-none cursor-pointer text-xs"
                >
                  <option value="stars" className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-neutral-100">
                    Stars
                  </option>
                  <option value="updated" className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-neutral-100">
                    Updated
                  </option>
                  <option value="name" className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-neutral-100">
                    Name
                  </option>
                </select>
              </label>
            </div>
          </div>

          <div className="[&>div]:mb-0">
            <ProjectFilterBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalCount={allProjects.length}
              visibleCount={filteredProjects.length}
              variant="bento"
            />
          </div>
        </div>

        {/* MIXED-SPAN PROJECT BENTO TILES INSIDE THE SAME 12-COL GRID */}
        {visibleProjects.map((project, idx) => {
          const slug = getProjectSlug(project);
          const isFeaturedTile = idx < 2;
          const compactCount = Math.max(0, visibleProjects.length - 2);
          const isOddLastCompactOnMd =
            !isFeaturedTile &&
            idx === visibleProjects.length - 1 &&
            compactCount % 2 === 1;

          const spanClass = isFeaturedTile
            ? filteredProjects.length === 1
              ? "md:col-span-6 lg:col-span-12"
              : "md:col-span-6 lg:col-span-6"
            : isOddLastCompactOnMd
              ? "md:col-span-6 lg:col-span-4"
              : "md:col-span-3 lg:col-span-4";

          const primaryAsset = project.latestRelease?.primaryAsset;

          return (
            <ScrollReveal
              key={project.id || project.name}
              animation="fade-up"
              delay={Math.min(idx * 50, 250)}
              duration={700}
              className={`${spanClass} min-w-0`}
            >
              <BentoTiltCard
                as="article"
                className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-5 sm:p-7 rounded-[2rem] h-full flex flex-col justify-between shadow-sm hover:shadow-md min-w-0"
              >
                <div className="relative z-10 min-w-0">
                  {/* Top Pill Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-[#1f1f1f] text-slate-600 dark:text-neutral-400 font-mono text-[10px] font-bold uppercase rounded-lg border border-slate-200 dark:border-neutral-800">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      {project.language && (
                        <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-lg text-[11px] font-bold border border-indigo-200/70 dark:border-indigo-800/50">
                          {project.language}
                        </span>
                      )}
                      {project.version && (
                        <span className="px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-mono rounded-lg text-[11px] font-bold border border-emerald-200/80 dark:border-emerald-800/50 max-w-[160px] truncate">
                          {project.version}
                        </span>
                      )}
                      {project.badge && (
                        <span className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 rounded-lg text-[11px] font-bold border border-blue-200/70 dark:border-blue-800/50 max-w-[180px] truncate">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <Link
                    href={`/projects/${slug}`}
                    className="group inline-block max-w-full"
                  >
                    <h3
                      className={`${
                        isFeaturedTile ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                      } font-black text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words`}
                    >
                      {project.customTitle || project.name}
                    </h3>
                  </Link>
                  <p
                    className={`text-slate-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed break-words ${
                      isFeaturedTile ? "mb-5" : "mb-4 line-clamp-3"
                    }`}
                  >
                    {project.summary ||
                      project.description ||
                      "Core systems and native engineering module."}
                  </p>

                  {/* Rich Featured Content: Compact 2-Commit Feed + Preview Thumb Strip */}
                  {isFeaturedTile && project.recentCommits && project.recentCommits.length > 0 && (
                    <div className="bg-slate-50 dark:bg-[#161616] border border-slate-200/80 dark:border-neutral-800 rounded-2xl p-3.5 mb-4 min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-neutral-400 font-bold mb-2 flex items-center gap-1.5">
                        <IconActivity className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Latest Commits</span>
                      </div>
                      <div className="space-y-2">
                        {project.recentCommits.slice(0, 2).map((commit) => (
                          <div
                            key={commit.sha}
                            className="flex items-start gap-2 text-xs min-w-0"
                          >
                            <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                              {commit.sha.substring(0, 7)}
                            </span>
                            <span className="text-slate-700 dark:text-neutral-300 truncate min-w-0 flex-1">
                              {commit.commit?.message?.split("\n")[0]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isFeaturedTile && project.previews && project.previews.length > 0 && (
                    <div className="mb-4 max-w-full overflow-hidden">
                      <div className="flex gap-2.5 overflow-x-auto pb-2 custom-scrollbar max-w-full [-webkit-overflow-scrolling:touch] touch-pan-x overscroll-x-contain">
                        {project.previews.slice(0, 5).map((prev, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() => setSelectedScreenshot(prev)}
                            className="group relative shrink-0 w-16 sm:w-20 aspect-[9/16] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 hover:scale-105 transition-transform cursor-pointer text-left"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={prev.url}
                              alt={prev.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-1 bg-gradient-to-t from-black/85 to-transparent text-[9px] text-white truncate">
                              {prev.title}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Unified Action Bar */}
                <div className="relative z-10 pt-4 mt-2 border-t border-slate-200/80 dark:border-neutral-800 flex flex-wrap items-center gap-2">
                  {primaryAsset && (
                    <a
                      href={primaryAsset.downloadUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm transition-colors text-xs max-w-full min-w-0"
                    >
                      <IconDownload className="w-3.5 h-3.5 shrink-0" />
                      <span className="shrink-0">
                        {project.latestRelease.hasApk ? "APK" : "Asset"}
                      </span>
                      <span className="text-[10px] font-mono opacity-85 truncate min-w-0">
                        {primaryAsset.sizeFormatted}
                      </span>
                    </a>
                  )}

                  <Link
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 text-white dark:bg-white dark:text-black font-bold rounded-xl hover:opacity-90 transition-opacity text-xs shrink-0"
                  >
                    <span>Case Study</span>
                    <IconArrowRight className="w-3 h-3" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-200 font-bold rounded-xl transition-colors cursor-pointer text-xs shrink-0"
                  >
                    <IconLayers className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>

                  {project.html_url && (
                    <a
                      href={project.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
                    >
                      <span>Code</span>
                      <IconExternal className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </BentoTiltCard>
            </ScrollReveal>
          );
        })}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="md:col-span-6 lg:col-span-12 bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 rounded-[2rem] p-10 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-neutral-400">
              No projects match your current filter or query.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Show All Toggle inside the Grid */}
        {filteredProjects.length > 5 && (
          <div className="md:col-span-6 lg:col-span-12 flex justify-center py-1">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-2.5 bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white font-bold rounded-xl shadow-sm hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all cursor-pointer text-xs sm:text-sm"
            >
              {showAll
                ? "Show Compact Grid ↑"
                : `Show All Projects (${filteredProjects.length - 5} more) ↓`}
            </button>
          </div>
        )}

        {/* ACTIVITY HEATMAP TILE (md:6, lg:12) */}
        <ScrollReveal
          animation="fade-up"
          className="md:col-span-6 lg:col-span-12 min-w-0"
        >
          <section id="activity" className="min-w-0 scroll-mt-20">
            <GitHubHeatmap
              username={PERSONAL_INFO.contact.githubUsername}
              variant="bento"
            />
          </section>
        </ScrollReveal>

        {/* EXPERIENCE TILE (md:6, lg:6) */}
        <ScrollReveal
          animation="fade-up"
          className="md:col-span-6 lg:col-span-6 min-w-0"
        >
          <BentoTiltCard
            as="section"
            id="experience"
            className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8 rounded-[2rem] h-full shadow-sm hover:shadow-md min-w-0"
          >
            <div className="relative z-10">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-6 flex items-center gap-2.5">
                <IconBox className="w-5 h-5 text-indigo-500 shrink-0" />
                <span>Experience Journey</span>
              </h2>
              <div className="flex flex-col gap-5">
                {EXPERIENCE_DATA.map((item, i) => (
                  <div key={i} className="flex gap-3.5 group min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#1f1f1f] border border-slate-200 dark:border-neutral-800 flex items-center justify-center text-slate-500 dark:text-neutral-400 font-bold text-xs shrink-0 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base break-words">
                        {item.role}
                      </h3>
                      <p className="text-slate-500 dark:text-neutral-400 font-medium text-xs mt-0.5 break-words">
                        {item.company} · {item.period}
                      </p>
                      <p className="text-slate-600 dark:text-neutral-400 text-xs mt-1.5 leading-relaxed break-words">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* MILESTONES TILE (md:6, lg:6) */}
        <ScrollReveal
          animation="fade-up"
          delay={100}
          className="md:col-span-6 lg:col-span-6 min-w-0"
        >
          <BentoTiltCard
            as="section"
            id="achievements"
            className="bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8 rounded-[2rem] h-full shadow-sm hover:shadow-md min-w-0"
          >
            <div className="relative z-10">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-6 flex items-center gap-2.5">
                <IconActivity className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Milestones &amp; Recognition</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ACHIEVEMENTS_DATA.map((ach, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-[#161616] border border-slate-200/80 dark:border-neutral-800 p-4 rounded-2xl flex flex-col gap-2 min-w-0"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold">
                      {ach.tag}
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm break-words">
                      {ach.title}
                    </h3>
                    <p className="text-slate-500 dark:text-neutral-400 text-xs leading-relaxed break-words">
                      {ach.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BentoTiltCard>
        </ScrollReveal>

        {/* CONTACT FULL-BLEED DARK BENTO TILE (md:6, lg:12) */}
        <ScrollReveal
          animation="fade-up"
          className="md:col-span-6 lg:col-span-12 min-w-0"
        >
          <section
            id="contact"
            className="bg-slate-900 dark:bg-neutral-900 border border-slate-800 dark:border-neutral-800 p-8 sm:p-12 lg:p-16 rounded-[2.5rem] text-center text-white relative overflow-hidden flex flex-col items-center justify-center min-w-0"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/15 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/15 blur-[80px] rounded-full pointer-events-none" />

            <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 mb-3 relative z-10">
              Open for Systems &amp; Android Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 relative z-10">
              Ready to build?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl mb-8 relative z-10 break-words">
              {PERSONAL_INFO.tagline}
            </p>

            <div className="flex flex-wrap justify-center gap-3 relative z-10 items-center w-full max-w-full">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="px-5 sm:px-7 py-3.5 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl shadow-lg hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 text-xs sm:text-sm max-w-full min-w-0"
              >
                <IconMail className="w-4 h-4 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.contact.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className="px-5 sm:px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl transition-all inline-flex items-center gap-2 text-xs sm:text-sm"
              >
                <IconFileText className="w-4 h-4 shrink-0" />
                <span>Download Resume</span>
              </a>
              <Link
                href="/about"
                className="px-5 sm:px-6 py-3.5 bg-indigo-600/80 hover:bg-indigo-600 text-white border border-indigo-400/30 font-bold rounded-xl transition-all inline-flex items-center gap-1.5 text-xs sm:text-sm"
              >
                <span>About &amp; Manifesto</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </main>

      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant="bento"
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        variant="bento"
      />
    </div>
  );
}
