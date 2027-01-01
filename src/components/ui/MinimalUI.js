"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectFilterBar from "./ProjectFilterBar";
import GitHubHeatmap from "./GitHubHeatmap";
import { usePortfolioProjects } from "@/hooks/usePortfolioProjects";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import { getProjectSlug } from "@/lib/projectHelpers";
import {
  IconDownload,
  IconExternal,
  IconArrowRight,
  IconSun,
  IconMoon,
  IconFileText,
  IconLayers,
} from "./Icons";
import {
  PERSONAL_INFO,
  ABOUT_THEMED_CONTENT,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

const SECTION_INDEX = [
  { id: "hero", label: "Intro", num: "01" },
  { id: "projects", label: "Systems Index", num: "02" },
  { id: "activity", label: "Telemetry", num: "03" },
  { id: "experience", label: "Timeline", num: "04" },
  { id: "achievements", label: "Milestones", num: "05" },
  { id: "contact", label: "Contact", num: "06" },
];

const THEME_OPTIONS = [
  { value: "minimal", label: "Minimal" },
  { value: "material3", label: "Material 3" },
  { value: "bento", label: "Bento" },
  { value: "glass", label: "Glass" },
  { value: "cyber", label: "Cyber" },
  { value: "terminal", label: "Terminal" },
];

function MinimalArchiveRow({ project, index, onInspect }) {
  const rowRef = useRef(null);
  usePointerTracker(rowRef);

  const slug = getProjectSlug(project);
  const primaryAsset = project.latestRelease?.primaryAsset;
  const summaryText =
    project.summary ||
    project.description ||
    "Systems and native architecture module.";

  return (
    <article
      ref={rowRef}
      className="group relative py-5 flex flex-col gap-3 min-w-0 -mx-2 px-2 rounded-md overflow-hidden transition-colors duration-150"
    >
      {/* Subtle magnetic cursor spotlight (light & dark safe, zero flashy clutter) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 ease-out dark:hidden motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(360px circle at var(--px, 50%) var(--py, 50%), rgba(15, 23, 42, 0.045), transparent 72%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 ease-out hidden dark:block motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(360px circle at var(--px, 50%) var(--py, 50%), rgba(255, 255, 255, 0.05), transparent 72%)",
        }}
      />
      {/* Crisp magnetic hairline underline sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 bottom-0 h-px bg-slate-900/70 dark:bg-white/70 scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{ transformOrigin: "var(--px, 50%) 50%" }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 min-w-0">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-neutral-500 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Link
            href={`/projects/${slug}`}
            className="text-base font-bold tracking-tight text-slate-950 dark:text-white group-hover:underline underline-offset-4 truncate min-w-0"
          >
            {project.customTitle || project.name}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-neutral-400 shrink-0">
          {project.language && <span>{project.language}</span>}
          {project.version && (
            <span className="text-emerald-700 dark:text-emerald-400">
              {project.version}
            </span>
          )}
          {typeof project.stargazers_count === "number" && (
            <span>{project.stargazers_count}★</span>
          )}
        </div>
      </div>

      <p className="relative z-10 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 line-clamp-1 leading-relaxed break-words">
        {summaryText}
      </p>

      <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5 text-xs">
        <Link
          href={`/projects/${slug}`}
          className="font-semibold text-slate-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
        >
          <span>Case Study →</span>
        </Link>

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="font-medium text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
        >
          <IconLayers className="w-3.5 h-3.5" />
          <span>Quick Inspect</span>
        </button>

        {primaryAsset && (
          <a
            href={primaryAsset.downloadUrl}
            download
            target="_blank"
            rel="noreferrer"
            title={`${primaryAsset.arch} • ${primaryAsset.sizeFormatted}`}
            className="font-mono font-medium text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            <IconDownload className="w-3 h-3" />
            <span>{project.latestRelease.hasApk ? "APK" : "Asset"}</span>
          </a>
        )}

        {project.html_url && (
          <a
            href={project.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-slate-500 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white inline-flex items-center gap-1"
          >
            <span>Src</span>
            <IconExternal className="w-3 h-3" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function MinimalUI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const minimalAbout = ABOUT_THEMED_CONTENT.minimal;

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
  } = usePortfolioProjects(publicProjects, privateProjects, { limit: 6 });

  useEffect(() => {
    const ids = SECTION_INDEX.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-neutral-100 font-sans selection:bg-slate-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950 transition-colors duration-300 overflow-x-clip max-w-full w-full">
      {/* Swiss Editorial Print Sheet Fixed Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden minimal-page-bg"
      >
        {/* Whisper-subtle vertical editorial column guide hairlines */}
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 grid grid-cols-4 lg:grid-cols-12 gap-4 lg:gap-8">
          <div className="border-x border-slate-900/[0.045] dark:border-white/[0.045] h-full" />
          <div className="border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="border-r border-slate-900/[0.045] dark:border-white/[0.045] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.03] dark:border-white/[0.03] h-full" />
          <div className="hidden lg:block border-r border-slate-900/[0.045] dark:border-white/[0.045] h-full" />
        </div>

        {/* Outer editorial sheet margin rules */}
        <div className="hidden xl:block absolute inset-y-0 left-[max(2rem,calc(50%-42rem))] w-px bg-slate-900/[0.06] dark:bg-white/[0.06]" />
        <div className="hidden xl:block absolute inset-y-0 right-[max(2rem,calc(50%-42rem))] w-px bg-slate-900/[0.06] dark:bg-white/[0.06]" />

        {/* Subtle horizontal baseline folio rules */}
        <div className="absolute inset-x-0 top-14 h-px bg-slate-900/[0.055] dark:bg-white/[0.055]" />
        <div className="absolute inset-x-0 bottom-12 h-px bg-slate-900/[0.055] dark:bg-white/[0.055]" />

        {/* Faint radial tonal wash for subtle archival paper depth */}
        <div className="absolute -top-24 -left-24 w-[42rem] h-[42rem] rounded-full bg-slate-300/25 dark:bg-white/[0.025] blur-[120px]" />
        <div className="absolute -bottom-32 -right-24 w-[38rem] h-[38rem] rounded-full bg-stone-300/25 dark:bg-neutral-700/[0.08] blur-[120px]" />

        {/* Tiny print registration marks (+) at the four sheet corners */}
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          className="hidden sm:block absolute top-14 left-6 -translate-x-1/2 -translate-y-1/2 text-slate-900/25 dark:text-white/25"
        >
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          className="hidden sm:block absolute top-14 right-6 translate-x-1/2 -translate-y-1/2 text-slate-900/25 dark:text-white/25"
        >
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          className="hidden sm:block absolute bottom-12 left-6 -translate-x-1/2 translate-y-1/2 text-slate-900/25 dark:text-white/25"
        >
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          className="hidden sm:block absolute bottom-12 right-6 translate-x-1/2 translate-y-1/2 text-slate-900/25 dark:text-white/25"
        >
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Subtle vertical folio index markers on wide desktop margins */}
        <div className="hidden xl:flex flex-col items-center gap-4 absolute left-5 top-1/2 -translate-y-1/2 text-[9px] font-mono tracking-[0.28em] uppercase text-slate-900/25 dark:text-white/20 [writing-mode:vertical-rl] rotate-180 select-none">
          <span>MONOGRAPH / VOL.01</span>
          <span className="w-px h-10 bg-slate-900/15 dark:bg-white/15" />
          <span>INDEX_SHEET</span>
        </div>
        <div className="hidden xl:flex flex-col items-center gap-4 absolute right-5 top-1/2 -translate-y-1/2 text-[9px] font-mono tracking-[0.28em] uppercase text-slate-900/25 dark:text-white/20 [writing-mode:vertical-rl] select-none">
          <span>SWISS_GRID / 12-COL</span>
          <span className="w-px h-10 bg-slate-900/15 dark:bg-white/15" />
          <span>{PERSONAL_INFO.handle}</span>
        </div>
      </div>

      {/* Mobile / Tablet Topbar (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 bg-slate-50/95 dark:bg-[#050505]/95 backdrop-blur-md border-b border-slate-200 dark:border-neutral-800">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-2 min-w-0">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="text-sm font-black tracking-tight text-slate-950 dark:text-white truncate min-w-0 cursor-pointer"
          >
            {PERSONAL_INFO.name}
            <span className="text-slate-400 dark:text-neutral-500 font-mono text-xs ml-1.5">
              / {PERSONAL_INFO.handle}
            </span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
              title="Toggle light or dark mode"
              className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {themeMode === "dark" ? (
                <IconSun className="w-3.5 h-3.5" />
              ) : (
                <IconMoon className="w-3.5 h-3.5" />
              )}
            </button>

            <select
              value={currentStyle || "minimal"}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select theme style"
              className="h-8 max-w-[108px] sm:max-w-none bg-white dark:bg-[#0a0a0a] text-[10px] uppercase tracking-widest font-semibold text-slate-800 dark:text-neutral-200 outline-none cursor-pointer border border-slate-200 dark:border-neutral-800 rounded-md px-2 hover:border-slate-400 dark:hover:border-neutral-600 transition-colors"
            >
              {THEME_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-neutral-100"
                >
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation drawer"
              aria-expanded={mobileMenuOpen}
              className="w-8 h-8 flex flex-col items-center justify-center gap-1 rounded-md border border-slate-200 dark:border-neutral-800 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              <span
                className={`block w-3.5 h-0.5 bg-slate-700 dark:bg-neutral-300 transition-transform ${
                  mobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-3.5 h-0.5 bg-slate-700 dark:bg-neutral-300 transition-transform ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`transition-all duration-200 overflow-hidden ${
            mobileMenuOpen ? "max-h-96 border-t border-slate-200 dark:border-neutral-800" : "max-h-0"
          }`}
        >
          <nav
            aria-label="Editorial section index"
            className="max-w-2xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-1 bg-slate-50 dark:bg-[#050505]"
          >
            {SECTION_INDEX.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`flex items-center justify-between py-2 px-2 rounded-md text-xs uppercase tracking-widest transition-colors cursor-pointer text-left ${
                  activeSection === item.id
                    ? "text-slate-950 dark:text-white font-bold bg-slate-100 dark:bg-neutral-900"
                    : "text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-neutral-500">
                  {item.num}
                </span>
              </button>
            ))}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 pt-2 border-t border-slate-200 dark:border-neutral-800 py-2 px-2 text-xs font-semibold text-slate-900 dark:text-white hover:underline inline-flex items-center justify-between"
            >
              <span>Full Bio &amp; Manifesto</span>
              <span>→</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Editorial Publication Shell: Desktop 12-Col Split (Sticky Left Rail + Narrow Right Reader) */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 lg:py-16 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Sticky Left Editorial Rail (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-12 flex flex-col justify-between min-h-[calc(100vh-6rem)] border-r border-slate-200 dark:border-neutral-800 pr-6">
            <div className="space-y-8">
              {/* Understated Monogram & Descriptor */}
              <div className="space-y-2 pb-6 border-b border-slate-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => scrollTo("hero")}
                  className="text-left group cursor-pointer block"
                >
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                    INDEX / 00
                  </span>
                  <span className="text-xl font-black tracking-tight text-slate-950 dark:text-white group-hover:underline block">
                    {PERSONAL_INFO.fullName}
                  </span>
                </button>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-neutral-400">
                  Native Android &amp; Systems Engineering. {PERSONAL_INFO.location}.
                </p>
              </div>

              {/* Clean Vertical Section Index */}
              <nav aria-label="Editorial contents" className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 mb-3">
                  Contents
                </div>
                {SECTION_INDEX.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`w-full flex items-center justify-between py-1.5 px-2 rounded-md text-xs transition-colors cursor-pointer text-left ${
                        isActive
                          ? "bg-slate-900 text-white dark:bg-white dark:text-neutral-950 font-semibold"
                          : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isActive
                            ? "text-slate-300 dark:text-neutral-600"
                            : "text-slate-400 dark:text-neutral-600"
                        }`}
                      >
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Editorial Manifesto Link */}
              <div className="pt-4 border-t border-slate-200 dark:border-neutral-800">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-neutral-100 hover:underline underline-offset-4"
                >
                  <span>Full Bio &amp; Manifesto →</span>
                </Link>
              </div>
            </div>

            {/* Rail Footer Controls: Mode Toggle & 6-Theme Switcher */}
            <div className="pt-6 border-t border-slate-200 dark:border-neutral-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-neutral-500">
                  Appearance
                </span>
                <button
                  type="button"
                  onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
                  aria-label="Toggle light or dark mode"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 dark:border-neutral-800 text-[11px] font-mono text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                >
                  {themeMode === "dark" ? (
                    <>
                      <IconSun className="w-3.5 h-3.5" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <IconMoon className="w-3.5 h-3.5" />
                      <span>Dark</span>
                    </>
                  )}
                </button>
              </div>

              <label className="block">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-neutral-500 block mb-1.5">
                  Interface Style
                </span>
                <select
                  value={currentStyle || "minimal"}
                  onChange={(e) => setCurrentStyle?.(e.target.value)}
                  aria-label="Select interface theme"
                  className="w-full h-8 bg-white dark:bg-[#0a0a0a] text-xs font-medium text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-800 rounded-md px-2.5 outline-none cursor-pointer hover:border-slate-400 dark:hover:border-neutral-600 transition-colors"
                >
                  {THEME_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-neutral-100"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </aside>

        {/* Narrow Right Editorial Column */}
        <main className="lg:col-span-8 lg:col-start-5 max-w-2xl w-full mx-auto lg:mx-0 min-w-0">
          {/* 01. Intro & Editorial Essay + Facts + Footnotes */}
          <section id="hero" className="pb-16 border-b border-slate-200 dark:border-neutral-800 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up" delay={50}>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-neutral-400 mb-4">
                01 / Editorial Monograph — {PERSONAL_INFO.handle}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white leading-[1.05] mb-5 break-words">
                {PERSONAL_INFO.name}.
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-neutral-200 leading-relaxed mb-6 break-words">
                {minimalAbout.essayLead}
              </p>

              {/* Editorial Journal Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-neutral-400 leading-relaxed mb-8 break-words">
                {minimalAbout.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="px-4 py-2 rounded-md bg-slate-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Systems Index</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  href="/about"
                  className="px-4 py-2 rounded-md border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors"
                >
                  Full Bio &amp; Manifesto →
                </Link>
                <a
                  href={PERSONAL_INFO.contact.resumeUrl}
                  download={PERSONAL_INFO.contact.resumeFilename}
                  className="px-3.5 py-2 rounded-md border border-slate-200 dark:border-neutral-800 text-xs font-medium text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors inline-flex items-center gap-1.5"
                >
                  <IconFileText className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </a>
              </div>

              {/* Hairline Facts Metadata Pairs */}
              <div className="border-t border-slate-200 dark:border-neutral-800 pt-6 mb-8">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 mb-3">
                  Dossier Metadata
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
                  {minimalAbout.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 pb-2.5 border-b border-slate-200/70 dark:border-neutral-800/80 min-w-0"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                        {fact.label}
                      </dt>
                      <dd className="text-slate-800 dark:text-neutral-200 font-medium break-words">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Numbered Margin Ledger Footnotes */}
              <div className="border-l-2 border-slate-200 dark:border-neutral-800 pl-4 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500">
                  Margin Notes
                </div>
                {minimalAbout.footnotes.map((note) => (
                  <div
                    key={note.num}
                    className="flex items-baseline gap-2.5 text-xs text-slate-600 dark:text-neutral-400 leading-relaxed min-w-0"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-slate-400 dark:text-neutral-500 shrink-0">
                      [{note.num}]
                    </span>
                    <p className="min-w-0 break-words">{note.text}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 02. Systems Index (Clean Archive Table) */}
          <section id="projects" className="py-16 border-b border-slate-200 dark:border-neutral-800 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                    02 / Systems Index
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Engineering Archive
                  </h2>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 shrink-0">
                  <span className="font-mono uppercase tracking-wider text-[10px]">Sort</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort projects"
                    className="h-8 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 rounded-md px-2 text-xs font-mono text-slate-800 dark:text-neutral-200 outline-none cursor-pointer"
                  >
                    <option value="stars" className="bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-neutral-100">
                      Stars
                    </option>
                    <option value="updated" className="bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-neutral-100">
                      Updated
                    </option>
                    <option value="name" className="bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-neutral-100">
                      Name
                    </option>
                  </select>
                </label>
              </div>

              <ProjectFilterBar
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                totalCount={allProjects.length}
                visibleCount={filteredProjects.length}
                variant="minimal"
              />

              {/* Hairline-Divided Archive Table with Magnetic Cursor Spotlight */}
              {visibleProjects.length > 0 ? (
                <div className="divide-y divide-slate-200 dark:divide-neutral-800 border-y border-slate-200 dark:border-neutral-800">
                  {visibleProjects.map((project, index) => (
                    <MinimalArchiveRow
                      key={project.id || project.name}
                      project={project}
                      index={index}
                      onInspect={setSelectedProject}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-12 border-y border-slate-200 dark:border-neutral-800 text-center space-y-3">
                  <p className="text-sm text-slate-500 dark:text-neutral-400">
                    No indexed systems match the current filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("all");
                      setSearchQuery("");
                    }}
                    className="px-3 py-1.5 rounded-md border border-slate-200 dark:border-neutral-800 text-xs font-medium text-slate-700 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 cursor-pointer"
                  >
                    Reset Index Filters
                  </button>
                </div>
              )}

              {filteredProjects.length > 6 && (
                <div className="mt-6 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400 dark:text-neutral-500 tabular-nums">
                    Showing {visibleProjects.length} of {filteredProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="px-4 py-1.5 rounded-md border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    {showAll ? "Collapse Index ↑" : `Show All (${filteredProjects.length}) ↓`}
                  </button>
                </div>
              )}
            </ScrollReveal>
          </section>

          {/* 03. Telemetry & Stack */}
          <section id="activity" className="py-16 border-b border-slate-200 dark:border-neutral-800 space-y-10 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up">
              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                  03 / Telemetry
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Commit Cadence &amp; Technical Stack
                </h2>
              </div>

              <GitHubHeatmap username={PERSONAL_INFO.contact.githubUsername} variant="minimal" />

              <div className="mt-8 divide-y divide-slate-200 dark:divide-neutral-800 border-y border-slate-200 dark:border-neutral-800">
                {SKILLS_DATA.map((group) => (
                  <div
                    key={group.category}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <h3 className="sm:col-span-4 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      {group.category}
                    </h3>
                    <p className="sm:col-span-8 text-xs sm:text-sm font-mono text-slate-800 dark:text-neutral-200 leading-relaxed break-words">
                      {group.tools.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 04. Timeline (Experience Ledger) */}
          <section id="experience" className="py-16 border-b border-slate-200 dark:border-neutral-800 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up">
              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                  04 / Timeline
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Education &amp; Engineering Ledger
                </h2>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-neutral-800 border-y border-slate-200 dark:border-neutral-800">
                {EXPERIENCE_DATA.map((entry, idx) => (
                  <div
                    key={idx}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-3 font-mono text-xs tabular-nums text-slate-500 dark:text-neutral-400">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9 space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white">
                          {entry.role}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                          {entry.company}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                        {entry.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 05. Milestones */}
          <section id="achievements" className="py-16 border-b border-slate-200 dark:border-neutral-800 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up">
              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                  05 / Milestones
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Selected Milestones
                </h2>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-neutral-800 border-y border-slate-200 dark:border-neutral-800">
                {ACHIEVEMENTS_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-3 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      {item.tag}
                    </div>
                    <div className="sm:col-span-9 space-y-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 06. Contact Ledger */}
          <section id="contact" className="pt-16 min-w-0 scroll-mt-16 lg:scroll-mt-8">
            <ScrollReveal animation="fade-up">
              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-neutral-500 block mb-1">
                  06 / Contact
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Correspondence &amp; Links
                </h2>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-neutral-800 border-y border-slate-200 dark:border-neutral-800 text-xs sm:text-sm">
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                    Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.contact.email}`}
                    className="font-mono text-slate-950 dark:text-white hover:underline underline-offset-4 break-all"
                  >
                    {PERSONAL_INFO.contact.email}
                  </a>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                    Curriculum Vitae
                  </span>
                  <a
                    href={PERSONAL_INFO.contact.resumeUrl}
                    download={PERSONAL_INFO.contact.resumeFilename}
                    className="font-mono text-slate-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                  >
                    <IconFileText className="w-3.5 h-3.5" />
                    <span>{PERSONAL_INFO.contact.resumeFilename}</span>
                  </a>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                    GitHub
                  </span>
                  <a
                    href={PERSONAL_INFO.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-slate-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
                  >
                    <span>{PERSONAL_INFO.handle}</span>
                    <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                    LinkedIn
                  </span>
                  <a
                    href={PERSONAL_INFO.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-slate-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
                  >
                    <span>in/nalliakshaykumar</span>
                    <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                    Instagram
                  </span>
                  <a
                    href={PERSONAL_INFO.contact.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-slate-950 dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
                  >
                    <span>@mr_mirk_rex</span>
                    <IconExternal className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-neutral-400">
                <span>{PERSONAL_INFO.fullName} — {PERSONAL_INFO.location}</span>
                <Link
                  href="/about"
                  className="font-semibold text-slate-900 dark:text-white hover:underline underline-offset-4"
                >
                  Full Bio &amp; Manifesto →
                </Link>
              </div>
            </ScrollReveal>
          </section>
        </main>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        variant="minimal"
      />
    </div>
  );
}
