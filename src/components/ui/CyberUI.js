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
  IconGithub,
  IconLinkedin,
  IconInstagram,
  IconMail,
  IconAndroid,
  IconBox,
  IconActivity,
  IconTerminal,
  IconArrowRight,
  IconStar,
  IconFork,
} from "./Icons";
import {
  PERSONAL_INFO,
  ABOUT_THEMED_CONTENT,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

const HUD_SECTIONS = [
  { id: "projects", label: "TARGETS" },
  { id: "skills", label: "TOOLCHAINS" },
  { id: "activity", label: "TELEMETRY" },
  { id: "experience", label: "CHRONOLOGY" },
  { id: "contact", label: "COMMS" },
];

function renderSystemIcon(iconKey, className = "w-4 h-4") {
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

export default function CyberUI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTargetKey, setActiveTargetKey] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const viewportRef = useRef(null);
  const containerRef = useRef(null);

  const { coords } = usePointerTracker(containerRef, { trackTextCoords: true });
  const cyberAbout = ABOUT_THEMED_CONTENT.cyber || {};

  const {
    allProjects,
    filteredProjects,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = usePortfolioProjects(publicProjects, privateProjects, { initialShowAll: true });

  const getTargetKey = (project) => project?.id || getProjectSlug(project);

  const selectedTarget =
    filteredProjects.find((p) => getTargetKey(p) === activeTargetKey) ||
    filteredProjects[0] ||
    null;

  const selectedTargetIndex = selectedTarget
    ? filteredProjects.findIndex((p) => getTargetKey(p) === getTargetKey(selectedTarget))
    : -1;

  const selectedScreens = selectedTarget ? getShowcaseScreens(selectedTarget) : [];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleSelectTarget = (project) => {
    setActiveTargetKey(getTargetKey(project));
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      viewportRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen font-mono text-cyan-900 dark:text-cyan-400 bg-cyan-50/70 dark:bg-[#050510] transition-colors duration-500 pb-24 relative selection:bg-cyan-500 selection:text-white max-w-full w-full overflow-x-clip"
    >
      {/* Fixed Cyber Blueprint Backdrop, Scanlines, Horizon & HUD Framing */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden cyber-page-bg"
      >
        {/* Crisp architectural cyan blueprint grid */}
        <div className="absolute inset-0 opacity-20 dark:opacity-[0.14] bg-[linear-gradient(to_right,#0e7490_1px,transparent_1px),linear-gradient(to_bottom,#0e7490_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#00f0ff_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Subtle glowing horizon line & atmospheric wash */}
        <div className="absolute inset-x-0 top-[62%] h-40 -translate-y-1/2 bg-gradient-to-b from-transparent via-cyan-500/[0.11] dark:via-[#00f0ff]/[0.09] to-transparent" />
        <div className="absolute inset-x-0 top-[62%] h-px bg-gradient-to-r from-transparent via-cyan-700/40 dark:via-[#00f0ff]/45 to-transparent" />

        {/* Subtle center vertical axis reticle */}
        <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-cyan-700/12 dark:via-[#00f0ff]/10 to-transparent" />

        {/* Soft corner vignette glow for workstation depth */}
        <div className="absolute -top-24 -left-24 w-[36rem] h-[36rem] rounded-full bg-cyan-400/18 dark:bg-cyan-500/[0.08] blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-[34rem] h-[34rem] rounded-full bg-sky-400/16 dark:bg-blue-600/[0.10] blur-[120px]" />

        {/* CRT scanline texture layer */}
        <div className="absolute inset-0 cyber-scanlines" />

        {/* Subtle corner HUD crosshair brackets & coordinate markers */}
        <div className="hidden sm:flex items-start gap-2 absolute top-16 left-4 text-[9px] tracking-[0.22em] uppercase text-cyan-800/50 dark:text-[#00f0ff]/45 select-none">
          <span className="block w-5 h-5 border-t border-l border-cyan-700/45 dark:border-[#00f0ff]/45" />
          <span className="pt-0.5 tabular-nums">SEC_01 // GRID_64</span>
        </div>
        <div className="hidden sm:flex items-start gap-2 absolute top-16 right-4 text-[9px] tracking-[0.22em] uppercase text-cyan-800/50 dark:text-[#00f0ff]/45 select-none">
          <span className="pt-0.5 tabular-nums">LINK_UP // SYS_OK</span>
          <span className="block w-5 h-5 border-t border-r border-cyan-700/45 dark:border-[#00f0ff]/45" />
        </div>
        <div className="hidden sm:flex items-end gap-2 absolute bottom-4 left-4 text-[9px] tracking-[0.22em] uppercase text-cyan-800/50 dark:text-[#00f0ff]/45 select-none">
          <span className="block w-5 h-5 border-b border-l border-cyan-700/45 dark:border-[#00f0ff]/45" />
          <span className="pb-0.5 tabular-nums">HORIZON_62%</span>
        </div>
        <div className="hidden sm:flex items-end gap-2 absolute bottom-4 right-4 text-[9px] tracking-[0.22em] uppercase text-cyan-800/50 dark:text-[#00f0ff]/45 select-none">
          <span className="pb-0.5 tabular-nums">HUD // {PERSONAL_INFO.handle}</span>
          <span className="block w-5 h-5 border-b border-r border-cyan-700/45 dark:border-[#00f0ff]/45" />
        </div>
      </div>
      <div aria-hidden="true" className="cyber-grid-glow absolute inset-0 z-0 pointer-events-none" />

      {/* Sticky Top HUD Status Bar */}
      <nav className="sticky top-0 z-50 border-b border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/90 dark:bg-[#050510]/95 backdrop-blur-xl w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-12 gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-none bg-cyan-500 dark:bg-[#00f0ff] animate-pulse shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-cyan-900 dark:text-[#00f0ff] truncate">
                AKSHAY.DEV <span className="opacity-65">// HUD</span>
              </span>
            </div>
            <Link
              href="/about"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 border border-cyan-400/70 dark:border-[#00f0ff]/40 text-[10px] font-bold uppercase tracking-widest text-cyan-800 dark:text-[#00f0ff] hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors shrink-0"
            >
              <span>SYS_PROFILE</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-0">
            {HUD_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className="px-3 py-1 text-[10px] uppercase tracking-[0.22em] font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors border-r border-cyan-200 dark:border-cyan-500/20 last:border-r-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 border border-cyan-300 dark:border-cyan-500/35 bg-white/70 dark:bg-black/60 text-[10px] font-bold tracking-wider text-cyan-800 dark:text-[#00f0ff] tabular-nums shrink-0"
              aria-label="Live HUD pointer coordinates"
            >
              <span>PTR_X: {String(coords.x).padStart(4, "0")}</span>
              <span className="opacity-50">|</span>
              <span>PTR_Y: {String(coords.y).padStart(4, "0")}</span>
            </div>

            <button
              type="button"
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              className="w-8 h-8 flex items-center justify-center text-xs text-cyan-700 dark:text-[#00f0ff] border border-cyan-300 dark:border-cyan-500/40 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
              title="Toggle theme"
              aria-label="Toggle dark/light theme mode"
            >
              {themeMode === "dark" ? (
                <IconSun className="w-3.5 h-3.5 text-[#00f0ff]" />
              ) : (
                <IconMoon className="w-3.5 h-3.5 text-cyan-800" />
              )}
            </button>

            <select
              value={currentStyle}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select portfolio UI style"
              className="bg-cyan-50/90 dark:bg-[#050510]/95 text-[10px] font-bold tracking-wider uppercase text-cyan-900 dark:text-[#00f0ff] outline-none cursor-pointer border border-cyan-300 dark:border-cyan-500/40 px-2 py-1.5 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors focus:ring-1 focus:ring-cyan-400"
            >
              <option value="cyber" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">CYBER</option>
              <option value="glass" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">GLASS</option>
              <option value="material3" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">MATERIAL 3</option>
              <option value="minimal" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">MINIMAL</option>
              <option value="bento" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">BENTO</option>
              <option value="terminal" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">TERMINAL</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 border border-cyan-300 dark:border-cyan-500/40 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
            >
              <span
                className={`block w-3.5 h-0.5 bg-cyan-800 dark:bg-[#00f0ff] transition-all ${
                  mobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-3.5 h-0.5 bg-cyan-800 dark:bg-[#00f0ff] transition-all ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile HUD Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-cyan-50/95 dark:bg-[#050510]/98 backdrop-blur-xl border-t border-cyan-300 dark:border-cyan-500/20 px-4 py-3 flex flex-col gap-1">
            <Link
              href="/about"
              className="text-left py-2 text-xs uppercase tracking-[0.22em] font-bold text-cyan-800 dark:text-[#00f0ff] hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 px-2 transition-colors"
            >
              &gt; SYS_PROFILE (/about)
            </Link>
            {HUD_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className="text-left py-2 text-xs uppercase tracking-[0.22em] font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 px-2 transition-colors cursor-pointer"
              >
                &gt; {sec.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-6 sm:pt-8 flex flex-col gap-12 min-w-0">
        {/* Compact Hero Telemetry Header Strip */}
        <section
          id="hero"
          className="border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/60 dark:bg-black/70 p-5 sm:p-7 relative"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-600 dark:bg-[#00f0ff]" />

          <div className="pl-2 sm:pl-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 min-w-0">
              <div className="inline-flex items-center gap-2 mb-3 text-[11px] tracking-widest uppercase text-cyan-700 dark:text-cyan-300">
                <span className="w-2 h-2 bg-emerald-500 animate-pulse shrink-0" />
                <span>STATUS: NOMINAL // NATIVE SYSTEMS & ANDROID</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
                <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-cyan-950 dark:text-[#00f0ff] break-words">
                  {PERSONAL_INFO.name}
                </h1>
                <span className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                  [{PERSONAL_INFO.handle}]
                </span>
              </div>

              <p className="text-xs sm:text-sm text-cyan-900 dark:text-cyan-200 max-w-2xl leading-relaxed mb-5">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black font-black uppercase text-xs tracking-widest border border-cyan-500 dark:border-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <IconLayers className="w-4 h-4" />
                  <span>EXPLORE_TARGETS</span>
                </button>

                <a
                  href={PERSONAL_INFO.contact.resumeUrl}
                  download={PERSONAL_INFO.contact.resumeFilename}
                  aria-label="Download Akshay's Resume PDF"
                  className="px-4 py-2.5 border border-cyan-400 dark:border-cyan-500/60 text-cyan-900 dark:text-cyan-300 font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-cyan-950/50 transition-colors inline-flex items-center gap-2"
                >
                  <IconFileText className="w-4 h-4" />
                  <span>RESUME_PDF</span>
                </a>

                <Link
                  href="/about"
                  className="px-4 py-2.5 border border-cyan-300 dark:border-cyan-500/40 text-cyan-800 dark:text-[#00f0ff] font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>SYS_PROFILE</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Kernel Spec About Readout */}
            <div className="lg:col-span-5 border border-cyan-300 dark:border-cyan-500/30 bg-white/85 dark:bg-black/70 text-xs min-w-0">
              <div className="px-3.5 py-2 border-b border-cyan-300 dark:border-cyan-500/25 bg-cyan-100/70 dark:bg-[#070b18] flex items-center justify-between gap-2 text-[10px] uppercase tracking-widest text-cyan-800 dark:text-[#00f0ff] font-bold">
                <span>// KERNEL_SPECS</span>
                <span className="truncate">{PERSONAL_INFO.location}</span>
              </div>

              {cyberAbout.uname && (
                <div className="px-3.5 py-2 border-b border-cyan-200 dark:border-cyan-500/20 bg-cyan-50/70 dark:bg-black/50 text-[11px] text-cyan-900 dark:text-cyan-200 leading-snug break-words">
                  <span className="text-cyan-700 dark:text-[#00f0ff] font-bold">$ uname -a &gt; </span>
                  <span>{cyberAbout.uname}</span>
                </div>
              )}

              {Array.isArray(cyberAbout.kernelSpecs) && cyberAbout.kernelSpecs.length > 0 && (
                <div className="divide-y divide-cyan-200/80 dark:divide-cyan-500/15">
                  {cyberAbout.kernelSpecs.map((spec) => (
                    <div
                      key={spec.key}
                      className="px-3.5 py-1.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2 items-baseline text-[11px]"
                    >
                      <span className="sm:col-span-5 font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00f0ff] truncate">
                        {spec.key}
                      </span>
                      <span className="sm:col-span-7 text-cyan-950 dark:text-cyan-100 break-words">
                        {spec.val}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {Array.isArray(cyberAbout.directives) && cyberAbout.directives.length > 0 && (
                <div className="px-3.5 py-2.5 border-t border-cyan-300 dark:border-cyan-500/25 bg-cyan-50/50 dark:bg-[#070b18]/70 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00f0ff]">
                    // DIRECTIVES
                  </div>
                  <ul className="space-y-1">
                    {cyberAbout.directives.map((rule, rIdx) => (
                      <li
                        key={rIdx}
                        className="text-[11px] text-cyan-900 dark:text-cyan-200 leading-snug flex items-start gap-1.5"
                      >
                        <span className="text-cyan-600 dark:text-[#00f0ff] font-bold shrink-0">
                          [{String(rIdx + 1).padStart(2, "0")}]
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Inline Networks Bar */}
          <div className="pl-2 sm:pl-4 flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-cyan-300/60 dark:border-cyan-500/20 text-xs">
            <span className="text-cyan-700 dark:text-cyan-400 uppercase tracking-widest text-[10px] font-bold shrink-0">
              // NETWORKS:
            </span>
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-cyan-400/60 dark:border-cyan-500/40 hover:border-cyan-600 dark:hover:border-[#00f0ff] text-cyan-900 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 text-[11px]"
            >
              <IconGithub className="w-3.5 h-3.5" />
              <span>GITHUB</span>
              <IconExternal className="w-2.5 h-2.5 opacity-60" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-cyan-400/60 dark:border-cyan-500/40 hover:border-cyan-600 dark:hover:border-[#00f0ff] text-cyan-900 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 text-[11px]"
            >
              <IconLinkedin className="w-3.5 h-3.5" />
              <span>LINKEDIN</span>
              <IconExternal className="w-2.5 h-2.5 opacity-60" />
            </a>
            <a
              href={PERSONAL_INFO.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-cyan-400/60 dark:border-cyan-500/40 hover:border-cyan-600 dark:hover:border-[#00f0ff] text-cyan-900 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 text-[11px]"
            >
              <IconInstagram className="w-3.5 h-3.5" />
              <span>INSTAGRAM</span>
              <IconExternal className="w-2.5 h-2.5 opacity-60" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="px-2.5 py-1 border border-cyan-400/60 dark:border-cyan-500/40 hover:border-cyan-600 dark:hover:border-[#00f0ff] text-cyan-900 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 text-[11px]"
            >
              <IconMail className="w-3.5 h-3.5" />
              <span>EMAIL</span>
              <IconExternal className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>
        </section>

        {/* CORE SIGNATURE: Two-Pane Target Telemetry Console (#projects) */}
        <section id="projects" className="scroll-mt-16">
          <div className="mb-4 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-2xl font-black text-cyan-950 dark:text-[#00f0ff] tracking-wider uppercase">
                Target Telemetry Console
              </h2>
              <p className="text-[11px] text-cyan-700 dark:text-cyan-400 mt-0.5">
                Select any repository node to inspect live commit logs, release binaries, and render buffers.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                SORT:
              </span>
              {["stars", "updated", "name"].map((sortKey) => (
                <button
                  key={sortKey}
                  type="button"
                  onClick={() => setSortBy(sortKey)}
                  className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                    sortBy === sortKey
                      ? "bg-cyan-700 text-white border-cyan-700 dark:bg-[#00f0ff] dark:text-[#050510] dark:border-[#00f0ff]"
                      : "bg-white/70 dark:bg-black/60 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/40 hover:border-cyan-500 dark:hover:border-[#00f0ff]"
                  }`}
                >
                  {sortKey}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT PANE (lg:col-span-5): Compact Filter Bar + Scrollable Target Index List */}
            <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
              <ProjectFilterBar
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                totalCount={allProjects.length}
                visibleCount={filteredProjects.length}
                variant="cyber"
              />

              <div className="border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/50 dark:bg-black/75">
                <div className="px-3.5 py-2.5 border-b border-cyan-300 dark:border-cyan-500/30 bg-cyan-100/70 dark:bg-[#070b18] flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-cyan-800 dark:text-[#00f0ff]">
                  <span>TARGET_INDEX_LIST</span>
                  <span>{filteredProjects.length} NODES</span>
                </div>

                {filteredProjects.length === 0 ? (
                  <div className="p-6 text-center text-xs text-cyan-700 dark:text-cyan-400 space-y-3">
                    <p>NO_TARGETS_MATCH_QUERY</p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("all");
                        setSearchQuery("");
                      }}
                      className="px-3 py-1.5 bg-cyan-700 dark:bg-[#00f0ff] text-white dark:text-black font-bold uppercase text-[10px] tracking-wider cursor-pointer"
                    >
                      RESET_FILTERS
                    </button>
                  </div>
                ) : (
                  <div
                    role="listbox"
                    aria-label="Target repository list"
                    className="max-h-[340px] lg:max-h-[580px] overflow-y-auto custom-scrollbar divide-y divide-cyan-200 dark:divide-cyan-500/20"
                  >
                    {filteredProjects.map((project, idx) => {
                      const key = getTargetKey(project);
                      const isSelected = selectedTarget && getTargetKey(selectedTarget) === key;
                      const releaseTag = project.version || project.latestRelease?.tagName;
                      const hasRelease = !!(project.latestRelease?.primaryAsset || project.latestRelease?.hasApk);

                      return (
                        <button
                          key={key}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelectTarget(project)}
                          className={`w-full text-left px-3.5 py-3 transition-colors cursor-pointer flex items-start justify-between gap-3 border-l-4 focus:outline-none focus:ring-1 focus:ring-inset focus:ring-cyan-400 ${
                            isSelected
                              ? "border-l-cyan-700 dark:border-l-[#00f0ff] bg-cyan-100/85 dark:bg-[#00f0ff]/12"
                              : "border-l-transparent hover:bg-cyan-100/45 dark:hover:bg-[#00f0ff]/5"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-bold text-cyan-700 dark:text-[#00f0ff]">
                                #{String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-xs sm:text-sm font-black uppercase tracking-wide text-cyan-950 dark:text-white truncate">
                                {project.customTitle || project.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {project.language && (
                                <span className="px-1.5 py-0.5 text-[10px] uppercase bg-white/80 dark:bg-black/60 border border-cyan-300 dark:border-cyan-500/30 text-cyan-900 dark:text-cyan-300">
                                  {project.language}
                                </span>
                              )}
                              {releaseTag && (
                                <span className="px-1.5 py-0.5 text-[10px] bg-cyan-900/15 dark:bg-cyan-900/40 border border-cyan-400/50 text-cyan-900 dark:text-[#00f0ff] max-w-[120px] truncate">
                                  {releaseTag}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-1 shrink-0">
                            {hasRelease && (
                              <span className="px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider bg-cyan-700 text-white dark:bg-[#00f0ff] dark:text-black">
                                {project.latestRelease?.hasApk ? "APK" : "REL"}
                              </span>
                            )}
                            {typeof project.stargazers_count === "number" && (
                              <span className="text-[10px] text-cyan-700 dark:text-cyan-400 inline-flex items-center gap-1">
                                <IconStar className="w-3 h-3" />
                                <span>{project.stargazers_count}</span>
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT PANE (lg:col-span-7): Active Target Viewport */}
            <div ref={viewportRef} className="lg:col-span-7 min-w-0">
              {selectedTarget ? (
                <div className="border border-cyan-400 dark:border-[#00f0ff]/55 bg-cyan-50/60 dark:bg-black/75 relative shadow-[0_0_24px_rgba(0,240,255,0.08)]">
                  <div className="h-[2px] w-full bg-cyan-600 dark:bg-[#00f0ff]" />

                  {/* Viewport Top Telemetry Header */}
                  <div className="px-5 py-3 border-b border-cyan-300 dark:border-cyan-500/30 bg-cyan-100/60 dark:bg-[#070b18] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-cyan-800 dark:text-[#00f0ff]">
                      <span className="w-2 h-2 bg-cyan-600 dark:bg-[#00f0ff]" />
                      <span>
                        ACTIVE_TARGET_VIEWPORT // #{String(selectedTargetIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-cyan-700 dark:text-cyan-300">
                      {typeof selectedTarget.stargazers_count === "number" && (
                        <span className="inline-flex items-center gap-1">
                          <IconStar className="w-3 h-3 text-cyan-600 dark:text-[#00f0ff]" />
                          <span>{selectedTarget.stargazers_count}</span>
                        </span>
                      )}
                      {typeof selectedTarget.forks_count === "number" && (
                        <span className="inline-flex items-center gap-1">
                          <IconFork className="w-3 h-3 text-cyan-600 dark:text-[#00f0ff]" />
                          <span>{selectedTarget.forks_count}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-6">
                    {/* Title, Description & Badges */}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-3">
                        {selectedTarget.language && (
                          <span className="bg-cyan-100 dark:bg-cyan-900/30 px-2.5 py-0.5 text-xs font-bold uppercase text-cyan-900 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700">
                            {selectedTarget.language}
                          </span>
                        )}
                        {(selectedTarget.version || selectedTarget.latestRelease?.tagName) && (
                          <span className="bg-cyan-900/15 dark:bg-cyan-900/40 text-cyan-900 dark:text-[#00f0ff] px-2.5 py-0.5 text-xs font-bold border border-cyan-400/60">
                            {selectedTarget.version || selectedTarget.latestRelease.tagName}
                          </span>
                        )}
                        {selectedTarget.badge && (
                          <span className="bg-blue-100 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 px-2.5 py-0.5 text-xs font-bold border border-blue-400/50">
                            {selectedTarget.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black text-cyan-950 dark:text-white uppercase tracking-wide mb-3 break-words">
                        {selectedTarget.customTitle || selectedTarget.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-cyan-900 dark:text-cyan-200 leading-relaxed mb-4 break-words">
                        {selectedTarget.summary ||
                          selectedTarget.description ||
                          "Native systems architecture and exploration repository."}
                      </p>

                      {selectedTarget.techStack && selectedTarget.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {selectedTarget.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 text-[11px] bg-white/80 dark:bg-black/60 border border-cyan-300 dark:border-cyan-500/30 text-cyan-800 dark:text-cyan-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Unified Action Bar */}
                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-cyan-300/60 dark:border-cyan-500/25">
                      {selectedTarget.latestRelease?.primaryAsset && (
                        <a
                          href={selectedTarget.latestRelease.primaryAsset.downloadUrl}
                          download={
                            selectedTarget.latestRelease.primaryAsset.name ||
                            `${selectedTarget.name}.apk`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black font-black text-xs uppercase tracking-wider border border-cyan-500 dark:border-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all cursor-pointer max-w-full min-w-0"
                        >
                          <IconDownload className="w-3.5 h-3.5 shrink-0" />
                          <span className="shrink-0">
                            {selectedTarget.latestRelease.hasApk ? "GET_APK" : "GET_ASSET"}
                          </span>
                          <span className="text-[10px] opacity-85 font-normal truncate min-w-0">
                            ({selectedTarget.latestRelease.primaryAsset.sizeFormatted})
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(selectedTarget)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-transparent text-cyan-900 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/70 text-xs font-bold uppercase tracking-wider hover:bg-cyan-600 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black transition-colors cursor-pointer shrink-0"
                      >
                        <IconLayers className="w-3.5 h-3.5" />
                        <span>INSPECT</span>
                      </button>

                      <Link
                        href={`/projects/${getProjectSlug(selectedTarget)}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/80 dark:bg-cyan-950/50 text-cyan-950 dark:text-cyan-200 border border-cyan-400 dark:border-cyan-500/50 text-xs font-bold uppercase tracking-wider hover:border-cyan-600 dark:hover:border-[#00f0ff] hover:text-cyan-950 dark:hover:text-[#00f0ff] transition-colors shrink-0"
                      >
                        <span>CASE_STUDY</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {selectedTarget.html_url && (
                        <a
                          href={selectedTarget.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] border border-transparent hover:border-cyan-400/50 transition-colors shrink-0"
                        >
                          <span>SRC</span>
                          <IconExternal className="w-3 h-3 text-cyan-600 dark:text-[#00f0ff]" />
                        </a>
                      )}
                    </div>

                    {/* Commit Telemetry List */}
                    <div>
                      <div className="flex justify-between items-center mb-3 pl-2 border-l-2 border-cyan-500 dark:border-[#00f0ff]">
                        <span className="text-xs text-cyan-900 dark:text-[#00f0ff] font-bold uppercase tracking-widest">
                          COMMITS_TELEMETRY
                        </span>
                        <span className="text-[10px] text-cyan-700 dark:text-cyan-400">
                          LIVE_INDEX
                        </span>
                      </div>

                      <div className="bg-white/90 dark:bg-black/60 border border-cyan-200 dark:border-cyan-500/25 p-3.5">
                        {selectedTarget.recentCommits && selectedTarget.recentCommits.length > 0 ? (
                          <div className="flex flex-col gap-2.5 max-h-[240px] overflow-y-auto custom-scrollbar pr-2">
                            {selectedTarget.recentCommits.slice(0, 5).map((commit, cIdx) => (
                              <div
                                key={commit.sha || cIdx}
                                className="flex flex-col sm:flex-row gap-1.5 sm:gap-3 border-b border-cyan-100 dark:border-cyan-500/15 pb-2.5 last:border-0 last:pb-0 items-start sm:items-center text-xs"
                              >
                                <span className="text-cyan-700 dark:text-[#00f0ff] text-[11px] font-bold w-16 shrink-0">
                                  {commit.sha ? commit.sha.substring(0, 7) : "commit"}
                                </span>
                                <span className="text-cyan-950 dark:text-cyan-100 flex-1 min-w-0 break-words">
                                  {commit.commit?.message?.split("\n")[0] || "Update"}
                                </span>
                                <span className="text-cyan-600 dark:text-cyan-500 text-[10px] shrink-0">
                                  {commit.commit?.author?.date
                                    ? new Date(commit.commit.author.date).toLocaleDateString()
                                    : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-cyan-600 dark:text-cyan-400 text-xs uppercase tracking-widest block text-center py-5">
                            TELEMETRY_INDEXED_IN_CASE_STUDY
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Horizontal Preview Buffers */}
                    {selectedScreens.length > 0 && (
                      <div className="pt-4 border-t border-cyan-300/60 dark:border-cyan-500/25">
                        <div className="text-xs text-cyan-800 dark:text-[#00f0ff] font-bold uppercase tracking-widest mb-3 flex items-center justify-between">
                          <span>PREVIEW_BUFFERS ({selectedScreens.length})</span>
                          <span className="text-[10px] text-cyan-700 dark:text-cyan-400">
                            RENDER_READY
                          </span>
                        </div>
                        <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar [-webkit-overflow-scrolling:touch] touch-pan-x overscroll-x-contain">
                          {selectedScreens.map((prev, pIdx) => (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => setSelectedScreenshot(prev)}
                              aria-label={`Open screenshot preview: ${prev.title || pIdx + 1}`}
                              className="group relative shrink-0 w-24 sm:w-28 aspect-[9/16] border border-cyan-400 dark:border-cyan-500/45 overflow-hidden hover:scale-105 transition-all text-left bg-black cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={prev.url}
                                alt={prev.title || "Screenshot preview"}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                              />
                              <div className="absolute inset-x-0 bottom-0 p-1 bg-black/85 text-[9px] text-[#00f0ff] truncate">
                                {prev.title || `Preview ${pIdx + 1}`}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/50 dark:bg-black/70 p-10 text-center text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                  NO_ACTIVE_TARGET_SELECTED
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Tabular Systems Toolchains Grid */}
        <section id="skills" className="scroll-mt-16">
          <ScrollReveal animation="fade-up">
            <div className="mb-4 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl font-black text-cyan-950 dark:text-[#00f0ff] tracking-wider uppercase">
                Systems & Toolchains
              </h2>
              <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-wider shrink-0">
                // 03_TOOLCHAINS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/40 dark:bg-black/65 divide-y sm:divide-y-0 sm:divide-x divide-cyan-300 dark:divide-cyan-500/25">
              {SKILLS_DATA.map((module, i) => (
                <div key={i} className="p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-2 pb-2.5 border-b border-cyan-200 dark:border-cyan-500/25">
                    {renderSystemIcon(module.icon, "w-4 h-4 text-cyan-700 dark:text-[#00f0ff] shrink-0")}
                    <h3 className="font-bold text-xs tracking-wider uppercase text-cyan-950 dark:text-white truncate">
                      {module.category}
                    </h3>
                  </div>
                  <ul className="space-y-1.5">
                    {module.tools.map((tool) => (
                      <li
                        key={tool}
                        className="text-xs text-cyan-900 dark:text-cyan-200 flex items-start gap-2"
                      >
                        <span className="text-cyan-600 dark:text-[#00f0ff] text-[10px] mt-0.5">&gt;</span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Commit Telemetry Heatmap */}
        <section id="activity" className="scroll-mt-16">
          <ScrollReveal animation="fade-up">
            <div className="mb-4 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl font-black text-cyan-950 dark:text-[#00f0ff] tracking-wider uppercase">
                Commit Telemetry
              </h2>
              <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-wider shrink-0">
                // 04_GIT_ACTIVITY
              </span>
            </div>
            <GitHubHeatmap username={PERSONAL_INFO.contact.githubUsername} variant="cyber" />
          </ScrollReveal>
        </section>

        {/* Chronology & Benchmarks */}
        <section id="experience" className="scroll-mt-16">
          <ScrollReveal animation="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <div className="border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
                  <h2 className="text-lg sm:text-xl font-black text-cyan-950 dark:text-[#00f0ff] tracking-wider uppercase">
                    Chronology
                  </h2>
                  <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-wider shrink-0">
                    // 05_TIMELINE
                  </span>
                </div>

                <div className="border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/40 dark:bg-black/65 divide-y divide-cyan-200 dark:divide-cyan-500/20">
                  {EXPERIENCE_DATA.map((job, idx) => (
                    <div key={idx} className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold text-cyan-700 dark:text-[#00f0ff]">
                          [{job.period}]
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400 border border-cyan-300 dark:border-cyan-500/30 px-1.5 py-0.5">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-cyan-950 dark:text-white uppercase">
                        {job.role}
                      </h3>
                      <p className="text-xs text-cyan-700 dark:text-cyan-400 mt-0.5 mb-2">
                        {job.company}
                      </p>
                      <p className="text-xs text-cyan-900 dark:text-cyan-200 leading-relaxed">
                        {job.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
                  <h2 className="text-lg sm:text-xl font-black text-cyan-950 dark:text-[#00f0ff] tracking-wider uppercase">
                    Benchmarks
                  </h2>
                  <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-wider shrink-0">
                    // 06_MILESTONES
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ACHIEVEMENTS_DATA.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-cyan-300 dark:border-cyan-500/35 bg-cyan-50/40 dark:bg-black/65 p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2">
                        {renderSystemIcon(item.icon, "w-4 h-4 text-cyan-700 dark:text-[#00f0ff] shrink-0")}
                        <span className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase font-bold truncate">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-cyan-950 dark:text-white uppercase">
                        {item.title}
                      </h3>
                      <p className="text-xs text-cyan-900 dark:text-cyan-200 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Network Endpoint Footer */}
        <footer id="contact" className="scroll-mt-16 pt-8 border-t-2 border-cyan-400 dark:border-[#00f0ff]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase tracking-widest mb-1.5">
                // 07_NETWORK_ENDPOINT
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-cyan-950 dark:text-[#00f0ff] tracking-tight">
                Contact & Comms
              </h2>
              <p className="text-xs sm:text-sm text-cyan-800 dark:text-cyan-300 max-w-xl mt-2">
                {PERSONAL_INFO.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="px-5 py-2.5 bg-cyan-600 dark:bg-[#00f0ff] text-white dark:text-black font-black uppercase text-xs tracking-widest border border-cyan-500 dark:border-[#00f0ff] hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <IconMail className="w-4 h-4" />
                <span>TRANSMIT_EMAIL</span>
              </a>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className="px-5 py-2.5 border border-cyan-400 dark:border-cyan-500/60 text-cyan-900 dark:text-cyan-300 font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-cyan-950/40 transition-colors inline-flex items-center gap-2"
              >
                <IconFileText className="w-4 h-4" />
                <span>DOWNLOAD_RESUME</span>
              </a>
              <Link
                href="/about"
                className="px-4 py-2.5 border border-cyan-300 dark:border-cyan-500/40 text-cyan-800 dark:text-[#00f0ff] font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors inline-flex items-center gap-1.5"
              >
                <span>SYS_PROFILE</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border border-cyan-300 dark:border-cyan-500/35 hover:border-cyan-600 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/65 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase">// GITHUB</span>
                <IconExternal className="w-3 h-3" />
              </div>
              <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <IconGithub className="w-4 h-4 text-cyan-700 dark:text-[#00f0ff]" />
                <span>GitHub</span>
              </div>
              <div className="text-[11px] text-cyan-800 dark:text-cyan-300 mt-1 truncate">
                {PERSONAL_INFO.handle}
              </div>
            </a>

            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border border-cyan-300 dark:border-cyan-500/35 hover:border-cyan-600 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/65 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase">// LINKEDIN</span>
                <IconExternal className="w-3 h-3" />
              </div>
              <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <IconLinkedin className="w-4 h-4 text-cyan-700 dark:text-[#00f0ff]" />
                <span>LinkedIn</span>
              </div>
              <div className="text-[11px] text-cyan-800 dark:text-cyan-300 mt-1 truncate">
                in/nalliakshaykumar
              </div>
            </a>

            <a
              href={PERSONAL_INFO.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border border-cyan-300 dark:border-cyan-500/35 hover:border-cyan-600 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/65 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase">// INSTAGRAM</span>
                <IconExternal className="w-3 h-3" />
              </div>
              <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <IconInstagram className="w-4 h-4 text-cyan-700 dark:text-[#00f0ff]" />
                <span>Instagram</span>
              </div>
              <div className="text-[11px] text-cyan-800 dark:text-cyan-300 mt-1 truncate">
                @mr_mirk_rex
              </div>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="p-4 border border-cyan-300 dark:border-cyan-500/35 hover:border-cyan-600 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/65 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-cyan-700 dark:text-[#00f0ff] uppercase">// EMAIL</span>
                <IconExternal className="w-3 h-3" />
              </div>
              <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <IconMail className="w-4 h-4 text-cyan-700 dark:text-[#00f0ff]" />
                <span>Email</span>
              </div>
              <div className="text-[11px] text-cyan-800 dark:text-cyan-300 mt-1 truncate">
                {PERSONAL_INFO.contact.email}
              </div>
            </a>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant="cyber"
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        variant="cyber"
      />
    </div>
  );
}
