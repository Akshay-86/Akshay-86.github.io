"use client";

import React, { useState } from "react";
import ScrollReveal from "../ScrollReveal";
import ScreenshotModal from "./ScreenshotModal";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectFilterBar from "./ProjectFilterBar";
import GitHubHeatmap from "./GitHubHeatmap";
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
} from "./Icons";
import {
  PERSONAL_INFO,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

export default function CyberUI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const allProjects = [...(publicProjects || []), ...(privateProjects || [])];
  const sortedProjects = [...allProjects].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));

  const filteredProjects = sortedProjects.filter((p) => {
    if (activeCategory === "apk") {
      if (!p.latestRelease?.primaryAsset && !p.latestRelease?.hasApk) return false;
    } else if (activeCategory === "android") {
      const isAndroid =
        p.category === "android" ||
        (p.language || "").toLowerCase().includes("kotlin") ||
        (p.language || "").toLowerCase().includes("java");
      if (!isAndroid) return false;
    } else if (activeCategory === "systems") {
      const isSystems =
        p.category === "systems" ||
        ["c", "c++", "c#", "rust", "assembly"].includes((p.language || "").toLowerCase());
      if (!isSystems) return false;
    } else if (activeCategory === "web") {
      const isWeb =
        p.category === "web" ||
        ["javascript", "typescript", "html", "css"].includes((p.language || "").toLowerCase());
      if (!isWeb) return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = (p.customTitle || p.name || "").toLowerCase().includes(q);
      const matchDesc = (p.summary || p.description || "").toLowerCase().includes(q);
      const matchLang = (p.language || "").toLowerCase().includes(q);
      const matchTech = (p.techStack || []).some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchLang && !matchTech) return false;
    }

    return true;
  });

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  const NAV = ["about", "skills", "activity", "projects", "experience", "achievements", "contact"];
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-mono text-cyan-900 dark:text-cyan-400 bg-white dark:bg-[#050510] transition-colors duration-500 pb-32 relative selection:bg-cyan-500 selection:text-white max-w-full w-full overflow-x-clip">
      {/* Background Grid Lines */}
      <div className="fixed inset-0 pointer-events-none opacity-20 dark:opacity-10 z-0 bg-[linear-gradient(to_right,#00f0ff_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff_1px,transparent_1px)] bg-[size:4rem_4rem] transition-opacity duration-1000" />

      {/* Cyber Sticky Nav */}
      <nav className="sticky top-0 z-50 border-b border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/90 dark:bg-[#050510]/95 backdrop-blur-xl w-full">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between h-12 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-[#00f0ff] animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-cyan-900 dark:text-[#00f0ff] truncate">
              AKSHAY.DEV <span className="opacity-60">// SYSTEMS</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-0">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="px-3 py-1 text-[9px] uppercase tracking-[0.25em] font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors border-r border-cyan-200 dark:border-cyan-500/20 last:border-r-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                {id}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              className="w-8 h-8 flex items-center justify-center text-xs text-cyan-700 dark:text-[#00f0ff] border border-cyan-300 dark:border-cyan-500/40 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
              title="Toggle theme"
              aria-label="Toggle dark/light theme mode"
            >
              {themeMode === "dark" ? (
                <IconSun className="w-3.5 h-3.5 text-[#00f0ff]" />
              ) : (
                <IconMoon className="w-3.5 h-3.5 text-cyan-700" />
              )}
            </button>
            <select
              value={currentStyle}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select portfolio UI style"
              className="bg-cyan-50/90 dark:bg-[#050510]/95 text-[9px] font-bold tracking-wider sm:tracking-[0.2em] uppercase text-cyan-800 dark:text-cyan-300 outline-none cursor-pointer border border-cyan-300 dark:border-cyan-500/40 px-2 py-1.5 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors focus:ring-1 focus:ring-cyan-400"
            >
              <option value="minimal" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">MINIMAL</option>
              <option value="bento" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">BENTO</option>
              <option value="glass" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">GLASS</option>
              <option value="cyber" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">CYBER</option>
              <option value="terminal" className="bg-white text-cyan-900 dark:bg-[#050510] dark:text-[#00f0ff]">TERMINAL</option>
            </select>
            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 border border-cyan-300 dark:border-cyan-500/40 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
            >
              <span
                className={`block w-3.5 h-0.5 bg-cyan-700 dark:bg-[#00f0ff] transition-all ${
                  mobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-3.5 h-0.5 bg-cyan-700 dark:bg-[#00f0ff] transition-all ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-cyan-50/95 dark:bg-[#050510]/98 backdrop-blur-xl border-t border-cyan-300 dark:border-cyan-500/20 px-4 py-3 flex flex-col gap-0">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left py-2 text-xs uppercase tracking-[0.25em] font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 px-2 transition-colors cursor-pointer"
              >
                &gt; {id}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-16 flex flex-col gap-24 min-w-0">
        {/* 1. HERO */}
        <section id="hero" className="scroll-mt-16 min-h-[70vh] flex flex-col justify-center border-l-2 border-cyan-400 dark:border-[#00f0ff] pl-4 sm:pl-6 md:pl-12">
          <ScrollReveal animation="fade-left">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-cyan-600 dark:text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>STATUS: NOMINAL // NATIVE SYSTEMS & ANDROID</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-cyan-950 dark:text-[#00f0ff] mb-4 break-words">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-cyan-800 dark:text-cyan-300 max-w-2xl leading-relaxed mb-8 font-medium">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <button
                onClick={() => scrollTo("projects")}
                className="w-full sm:w-auto px-6 py-3 bg-cyan-500 hover:bg-cyan-400 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black font-black uppercase text-xs tracking-widest border-2 border-cyan-400 dark:border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all cursor-pointer inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <IconLayers className="w-4 h-4" />
                <span>EXPLORE_PROJECTS</span>
              </button>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                aria-label="Download Akshay's Resume PDF"
                className="w-full sm:w-auto px-6 py-3 border-2 border-cyan-400 dark:border-cyan-600 text-cyan-900 dark:text-cyan-300 font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-cyan-950/40 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer text-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <IconFileText className="w-4 h-4" />
                <span>RESUME_PDF</span>
              </a>
            </div>

            {/* Cyber Hero Social Nodes */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mt-8 pt-6 border-t border-cyan-300/40 dark:border-cyan-500/20 text-xs font-mono">
              <span className="text-cyan-600 dark:text-cyan-400 uppercase tracking-widest text-[10px] font-bold shrink-0">// NETWORKS:</span>
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (Akshay-86)"
                className="px-2.5 py-1 border border-cyan-400/50 dark:border-cyan-500/40 hover:border-cyan-500 dark:hover:border-[#00f0ff] text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/60 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 cursor-pointer text-[11px] focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                <IconGithub className="w-3.5 h-3.5" />
                <span>GITHUB</span>
                <IconExternal className="w-2.5 h-2.5 opacity-60" />
              </a>
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="px-2.5 py-1 border border-cyan-400/50 dark:border-cyan-500/40 hover:border-cyan-500 dark:hover:border-[#00f0ff] text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/60 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 cursor-pointer text-[11px] focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                <IconLinkedin className="w-3.5 h-3.5" />
                <span>LINKEDIN</span>
                <IconExternal className="w-2.5 h-2.5 opacity-60" />
              </a>
              <a
                href={PERSONAL_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="px-2.5 py-1 border border-cyan-400/50 dark:border-cyan-500/40 hover:border-cyan-500 dark:hover:border-[#00f0ff] text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/60 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 cursor-pointer text-[11px] focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                <IconInstagram className="w-3.5 h-3.5" />
                <span>INSTAGRAM</span>
                <IconExternal className="w-2.5 h-2.5 opacity-60" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                aria-label={`Send Email to ${PERSONAL_INFO.contact.email}`}
                className="px-2.5 py-1 border border-cyan-400/50 dark:border-cyan-500/40 hover:border-cyan-500 dark:hover:border-[#00f0ff] text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] hover:bg-cyan-100/60 dark:hover:bg-[#00f0ff]/10 transition-all inline-flex items-center gap-1.5 cursor-pointer text-[11px] focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                <IconMail className="w-3.5 h-3.5" />
                <span>EMAIL</span>
                <IconExternal className="w-2.5 h-2.5 opacity-60" />
              </a>
            </div>
          </ScrollReveal>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="scroll-mt-16">
          <ScrollReveal animation="fade-right">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words">
                Kernel & Overview
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 01_CORE
              </span>
            </div>
            <div className="border border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-black/60 p-6 md:p-8 space-y-4 text-sm sm:text-base text-cyan-900 dark:text-cyan-300 leading-relaxed">
              {PERSONAL_INFO.aboutParagraphs.map((para, pIdx) => (
                <p key={pIdx}>
                  <span className="text-cyan-500 dark:text-[#00f0ff] font-bold">&gt;&gt;</span> {para}
                </p>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 3. SKILLS */}
        <section id="skills" className="scroll-mt-16">
          <ScrollReveal animation="fade-left">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words">
                Systems & Toolchains
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 02_TOOLCHAINS
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS_DATA.map((module, i) => (
                <div
                  key={i}
                  className="border border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-black/60 p-6 hover:border-cyan-500 dark:hover:border-[#00f0ff] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cyan-200 dark:border-cyan-500/20">
                    <IconActivity className="w-4 h-4 text-cyan-500 dark:text-[#00f0ff]" />
                    <h3 className="font-bold text-sm tracking-wider uppercase text-cyan-950 dark:text-white truncate">
                      {module.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {module.tools.map((tool) => (
                      <li key={tool} className="text-xs text-cyan-800 dark:text-cyan-300 flex items-center gap-2">
                        <span className="text-cyan-500 dark:text-[#00f0ff] text-[10px]">&gt;</span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* HEATMAP */}
        <section id="activity" className="scroll-mt-16">
          <ScrollReveal animation="fade-right">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words">
                Commit Telemetry
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 03_GIT_ACTIVITY
              </span>
            </div>
            <GitHubHeatmap username={PERSONAL_INFO.contact.githubUsername} variant="cyber" />
          </ScrollReveal>
        </section>

        {/* 4. PROJECTS */}
        <section id="projects" className="scroll-mt-16">
          <ScrollReveal animation="fade-right">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words min-w-0">
                Repositories & Systems
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 04_REPOSITORIES
              </span>
            </div>

            <ProjectFilterBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalCount={allProjects.length}
              visibleCount={filteredProjects.length}
              variant="cyber"
            />
          </ScrollReveal>

          <div className="flex flex-col gap-8">
            {visibleProjects.map((project, idx) => (
              <ScrollReveal key={project.id || project.name} animation="cyber-glitch" delay={50 * idx} duration={500} className="w-full">
                <div className="border border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-black/60 p-6 md:p-8 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-[#00f0ff] transition-all">
                  <div className="absolute top-0 left-0 w-2 h-full bg-cyan-400 dark:bg-[#00f0ff]" />

                  <div className="flex flex-col lg:flex-row gap-8 pl-3">
                    <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-cyan-300 dark:border-cyan-500/20 pb-8 lg:pb-0 lg:pr-8 min-w-0">
                      <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono uppercase tracking-widest block mb-2">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-cyan-950 dark:text-white uppercase tracking-wider mb-2 break-words">
                        {project.customTitle || project.name}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm text-cyan-800 dark:text-cyan-300 leading-relaxed mb-6 break-words">
                        {project.summary || project.description || "Native systems architecture and exploration repository."}
                      </p>

                      <div className="flex items-center gap-2 flex-wrap mb-6">
                        {project.language && (
                          <span className="bg-cyan-100 dark:bg-cyan-900/30 px-2.5 py-0.5 text-xs font-bold uppercase text-cyan-800 dark:text-cyan-400 border border-cyan-300 dark:border-cyan-800 shrink-0">
                            {project.language}
                          </span>
                        )}
                        {(project.version || project.latestRelease?.tagName) && (
                          <span className="bg-cyan-900/40 text-[#00f0ff] px-2.5 py-0.5 text-xs font-bold font-mono border border-cyan-400/50 max-w-[180px] truncate shrink-0">
                            {project.version || project.latestRelease.tagName}
                          </span>
                        )}
                        {project.badge && (
                          <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2.5 py-0.5 text-xs font-bold border border-blue-400/50 max-w-[160px] truncate shrink-0">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Unified Action Hierarchy */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-cyan-300/40 dark:border-cyan-500/20">
                        {project.latestRelease?.primaryAsset && (
                          <a
                            href={project.latestRelease.primaryAsset.downloadUrl}
                            download={project.latestRelease.primaryAsset.name || `${project.name}.apk`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Download ${project.latestRelease.hasApk ? "APK" : "Release Asset"} for ${project.customTitle || project.name}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black font-black text-xs uppercase tracking-wider border border-cyan-400 dark:border-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.25)] transition-all cursor-pointer max-w-full min-w-0"
                          >
                            <IconDownload className="w-3.5 h-3.5 shrink-0" />
                            <span className="shrink-0">{project.latestRelease.hasApk ? "GET_APK" : "GET_ASSET"}</span>
                            <span className="text-[10px] opacity-80 font-normal truncate min-w-0">
                              ({project.latestRelease.primaryAsset.sizeFormatted})
                            </span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-transparent text-cyan-800 dark:text-[#00f0ff] border border-cyan-400 dark:border-[#00f0ff]/60 text-xs font-bold uppercase tracking-wider hover:bg-cyan-500 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black transition-colors cursor-pointer shrink-0"
                        >
                          <IconLayers className="w-3.5 h-3.5" />
                          <span>INSPECT</span>
                        </button>

                        {project.html_url && (
                          <a
                            href={project.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] transition-colors cursor-pointer shrink-0"
                          >
                            <span>SRC</span>
                            <IconExternal className="w-3 h-3 text-cyan-500" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="w-full lg:w-2/3 min-w-0">
                      <div className="flex justify-between items-center mb-4 pl-2 border-l-2 border-cyan-400 dark:border-[#00f0ff]">
                        <span className="text-xs text-cyan-800 dark:text-cyan-500 font-bold uppercase tracking-widest ml-2">
                          COMMITS_TELEMETRY
                        </span>
                        <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono">LIVE_INDEX</span>
                      </div>

                      <div className="bg-white dark:bg-black/50 border border-cyan-200 dark:border-cyan-500/20 p-4">
                        {project.recentCommits && project.recentCommits.length > 0 ? (
                          <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto custom-scrollbar pr-3">
                            {project.recentCommits.slice(0, 4).map((commit, cIdx) => (
                              <div
                                key={commit.sha || cIdx}
                                className="flex flex-col md:flex-row gap-2 border-b border-cyan-100 dark:border-cyan-500/10 pb-3 last:border-0 last:pb-0 items-start md:items-center text-xs"
                              >
                                <span className="text-cyan-600 dark:text-[#00f0ff] font-mono text-[11px] w-20 shrink-0">
                                  {commit.sha ? commit.sha.substring(0, 7) : "commit"}
                                </span>
                                <span className="text-cyan-900 dark:text-cyan-100 flex-1 min-w-0 break-words">
                                  {commit.commit?.message?.split("\n")[0] || "Update"}
                                </span>
                                <span className="text-cyan-500 dark:text-cyan-600 font-mono text-[10px] shrink-0">
                                  {commit.commit?.author?.date ? new Date(commit.commit.author.date).toLocaleDateString() : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-cyan-500 text-xs uppercase tracking-widest block text-center py-6">
                            TELEMETRY_INDEXED_IN_INSPECTION
                          </span>
                        )}
                      </div>

                      {/* UI Previews */}
                      {project.previews && project.previews.length > 0 && (
                        <div className="mt-6 pt-4 border-t border-cyan-300 dark:border-cyan-500/20">
                          <div className="text-xs text-cyan-800 dark:text-cyan-500 font-bold uppercase tracking-widest mb-3 flex items-center justify-between">
                            <span>PREVIEW_BUFFERS ({project.previews.length})</span>
                            <span className="text-[10px] text-cyan-600 font-mono">RENDER_READY</span>
                          </div>
                          <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                            {project.previews.map((prev, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => setSelectedScreenshot(prev)}
                                aria-label={`Open screenshot preview: ${prev.title || pIdx + 1}`}
                                className="group relative shrink-0 w-24 sm:w-28 aspect-[9/16] border border-cyan-400 dark:border-cyan-500/40 overflow-hidden hover:scale-105 transition-all text-left bg-black cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={prev.url}
                                  alt={prev.title || "Screenshot preview"}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                  loading="lazy"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-1 bg-black/85 text-[9px] text-[#00f0ff] font-mono truncate">
                                  {prev.title || `Preview ${pIdx + 1}`}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filteredProjects.length > 6 && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-8 py-3 bg-cyan-500 dark:bg-[#00f0ff] text-white dark:text-black font-black uppercase text-xs tracking-widest border-2 border-cyan-400 dark:border-[#00f0ff] hover:scale-105 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                {showAll ? "COLLAPSE_LOGS ↑" : `EXPAND_ALL (${filteredProjects.length - 6} MORE) ↓`}
              </button>
            </div>
          )}
        </section>

        {/* 5. EXPERIENCE */}
        <section id="experience" className="scroll-mt-16">
          <ScrollReveal animation="fade-left">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words">
                Engineering Timeline
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 05_CHRONOLOGY
              </span>
            </div>
            <div className="flex flex-col gap-6">
              {EXPERIENCE_DATA.map((job, idx) => (
                <div
                  key={idx}
                  className="border border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-black/60 p-6 flex flex-col md:flex-row justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-mono text-cyan-500 dark:text-[#00f0ff] block mb-1">
                      [{job.period}]
                    </span>
                    <h3 className="text-lg font-bold text-cyan-950 dark:text-white uppercase">
                      {job.role}
                    </h3>
                    <p className="text-xs text-cyan-700 dark:text-cyan-400 font-mono mt-1 mb-2">
                      {job.company}
                    </p>
                    <p className="text-sm text-cyan-800 dark:text-cyan-300 leading-relaxed font-mono">
                      {job.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 6. ACHIEVEMENTS */}
        <section id="achievements" className="scroll-mt-16">
          <ScrollReveal animation="fade-right">
            <div className="mb-6 border-b border-cyan-300 dark:border-cyan-500/30 pb-3 flex items-baseline justify-between">
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-cyan-900 dark:text-[#00f0ff] tracking-wider uppercase break-words">
                Milestones & Benchmarks
              </h2>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 uppercase tracking-wider shrink-0">
                // 06_BENCHMARKS
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-cyan-300 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-black/60 p-6"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <IconActivity className="w-4 h-4 text-cyan-500 dark:text-[#00f0ff]" />
                    <span className="text-[10px] font-mono text-cyan-600 dark:text-[#00f0ff] uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-cyan-950 dark:text-white uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cyan-800 dark:text-cyan-300 leading-relaxed font-mono">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 7. CONTACT */}
        <section id="contact" className="scroll-mt-16 text-center py-12 border-t-2 border-cyan-400 dark:border-[#00f0ff]">
          <ScrollReveal animation="fade-up">
            <div className="text-xs font-mono text-cyan-600 dark:text-[#00f0ff] uppercase tracking-widest mb-2">
              // 07_TRANSMISSION_ENDPOINT
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase text-cyan-950 dark:text-[#00f0ff] mb-4 break-words tracking-tight sm:tracking-normal">
              Contact & Comms
            </h2>
            <p className="text-sm sm:text-base text-cyan-800 dark:text-cyan-300 max-w-xl mx-auto mb-8 font-mono">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                aria-label={`Send email to ${PERSONAL_INFO.contact.email}`}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-cyan-500 dark:bg-[#00f0ff] text-white dark:text-black font-black uppercase text-xs tracking-widest border-2 border-cyan-400 dark:border-[#00f0ff] hover:scale-105 transition-all cursor-pointer text-center inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <IconMail className="w-4 h-4" />
                <span className="hidden sm:inline">TRANSMIT_EMAIL ({PERSONAL_INFO.contact.email})</span>
                <span className="sm:hidden">TRANSMIT_EMAIL</span>
              </a>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                aria-label="Download Akshay's Resume PDF"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-cyan-400 dark:border-cyan-600 text-cyan-900 dark:text-cyan-300 font-bold uppercase text-xs tracking-widest hover:bg-cyan-100 dark:hover:bg-cyan-950/40 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer text-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <IconFileText className="w-4 h-4" />
                <span>DOWNLOAD_RESUME</span>
              </a>
            </div>

            {/* Cyber Socials Network Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 text-left">
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (Akshay-86)"
                className="p-4 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/60 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-[#00f0ff] uppercase">// GITHUB</span>
                  <IconExternal className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <IconGithub className="w-4 h-4 text-cyan-600 dark:text-[#00f0ff]" />
                  <span>GitHub</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 mt-1 truncate">{PERSONAL_INFO.handle || "@Akshay-86"}</div>
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (Akshay Kumar)"
                className="p-4 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/60 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-[#00f0ff] uppercase">// LINKEDIN</span>
                  <IconExternal className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <IconLinkedin className="w-4 h-4 text-cyan-600 dark:text-[#00f0ff]" />
                  <span>LinkedIn</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 mt-1 truncate">in/nalliakshaykumar</div>
              </a>

              <a
                href={PERSONAL_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile (@mr_mirk_rex)"
                className="p-4 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/60 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-[#00f0ff] uppercase">// INSTAGRAM</span>
                  <IconExternal className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <IconInstagram className="w-4 h-4 text-cyan-600 dark:text-[#00f0ff]" />
                  <span>Instagram</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 mt-1 truncate">@mr_mirk_rex</div>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                aria-label={`Send email to ${PERSONAL_INFO.contact.email}`}
                className="p-4 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 dark:hover:border-[#00f0ff] bg-cyan-50/50 dark:bg-black/60 hover:bg-cyan-100/70 dark:hover:bg-[#00f0ff]/10 transition-all group cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-[#00f0ff] uppercase">// EMAIL</span>
                  <IconExternal className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="text-sm font-black text-cyan-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <IconMail className="w-4 h-4 text-cyan-600 dark:text-[#00f0ff]" />
                  <span>Email</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 mt-1 truncate">{PERSONAL_INFO.contact.email}</div>
              </a>
            </div>
          </ScrollReveal>
        </section>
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
