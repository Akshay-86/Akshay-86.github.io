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
  IconActivity,
  IconMail,
} from "./Icons";
import {
  PERSONAL_INFO,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

export default function GlassUI({ publicProjects, privateProjects, controls }) {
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
    <div className="min-h-screen relative font-sans text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-[#030712] transition-colors duration-1000 pb-32 max-w-full w-full">
      {/* Calm ambient background gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20 transition-opacity duration-1000">
        <div className="absolute -top-[15%] left-[10%] w-[60%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-[40%] right-[5%] w-[50%] h-[40%] rounded-full bg-indigo-400/20 dark:bg-indigo-600/10 blur-[140px]" />
      </div>

      {/* Glass Nav */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-[#030712]/70 backdrop-blur-2xl border-b border-white/40 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 gap-2">
          <span className="text-sm font-black tracking-tight text-blue-600 dark:text-blue-400 truncate min-w-0">
            {PERSONAL_INFO.name}.
          </span>
          <div className="hidden md:flex items-center gap-1">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="px-3 py-1 text-[11px] uppercase tracking-widest font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/10 rounded-full transition-all cursor-pointer"
              >
                {id}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setThemeMode?.(themeMode === "dark" ? "light" : "dark")}
              className="w-8 h-8 flex items-center justify-center rounded-full text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/10 backdrop-blur-md hover:bg-white/80 dark:hover:bg-white/20 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400/60"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {themeMode === "dark" ? <IconSun className="w-3.5 h-3.5" /> : <IconMoon className="w-3.5 h-3.5" />}
            </button>
            <select
              value={currentStyle}
              onChange={(e) => setCurrentStyle?.(e.target.value)}
              aria-label="Select theme style"
              className="bg-white/75 dark:bg-slate-900/75 border border-white/70 dark:border-white/15 backdrop-blur-md text-[11px] font-medium text-slate-800 dark:text-slate-200 outline-none cursor-pointer rounded-full px-2.5 sm:px-3 py-1.5 hover:bg-white/90 dark:hover:bg-slate-800/80 focus:ring-2 focus:ring-blue-400/60 transition-all"
            >
              <option value="minimal" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Minimal</option>
              <option value="bento" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Bento</option>
              <option value="glass" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Glass</option>
              <option value="cyber" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Cyber</option>
              <option value="terminal" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">Terminal</option>
            </select>
            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 rounded-full bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/10 backdrop-blur-md hover:bg-white/80 dark:hover:bg-white/20 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400/60"
            >
              <span
                className={`block w-3.5 h-0.5 bg-slate-600 dark:bg-slate-300 transition-all ${
                  mobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-3.5 h-0.5 bg-slate-600 dark:bg-slate-300 transition-all ${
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
          <div className="bg-white/90 dark:bg-[#030712]/95 backdrop-blur-2xl border-t border-white/20 dark:border-white/5 px-6 py-3 flex flex-col gap-1">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-left py-2 text-sm font-medium uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex flex-col gap-24">
        {/* 1. Hero */}
        <section id="hero" className="min-h-[70vh] flex flex-col justify-center items-center text-center min-w-0">
          <ScrollReveal animation="blur-in" duration={1200} className="min-w-0 w-full">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 mx-auto mb-8 shadow-xl flex items-center justify-center text-white text-3xl sm:text-4xl font-black">
              A
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tight mb-6 break-words">
              {PERSONAL_INFO.name}.
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-slate-600 dark:text-slate-300 font-light max-w-2xl mx-auto mb-6 break-words">
              Native Android Developer & Aspiring Systems Engineer
            </p>
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-normal max-w-xl mx-auto mb-10">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <button
                onClick={() => scrollTo("projects")}
                className="px-8 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold shadow-md hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-2 text-sm"
              >
                <IconLayers className="w-4 h-4" />
                <span>Explore Projects</span>
              </button>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className="px-8 py-3.5 rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 border border-white/60 dark:border-white/10 backdrop-blur-md text-slate-800 dark:text-white font-bold transition-all hover:scale-105 inline-flex items-center gap-2 cursor-pointer text-sm"
              >
                <IconFileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>Resume</span>
              </a>
            </div>
          </ScrollReveal>
        </section>

        {/* 2. About Me */}
        <section id="about">
          <ScrollReveal animation="fade-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
              <span>About Me</span>
            </h2>
            <div className="bg-white/50 dark:bg-black/30 border border-white/80 dark:border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl shadow-lg">
              <div className="space-y-6 text-base md:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                {PERSONAL_INFO.aboutParagraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. Skills */}
        <section id="skills">
          <ScrollReveal animation="fade-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
              <span>Technical Arsenal</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS_DATA.map((skillset, i) => (
                <div
                  key={i}
                  className="bg-white/50 dark:bg-black/40 border border-white/60 dark:border-white/5 p-8 rounded-3xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <IconActivity className="w-4 h-4 text-blue-500" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {skillset.category}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {skillset.tools.map((tool) => (
                      <li key={tool} className="text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Live Heatmap Section */}
        <section id="activity">
          <ScrollReveal animation="fade-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-4">
              <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
              <span>Live Activity & Commits</span>
            </h2>
            <GitHubHeatmap username={PERSONAL_INFO.contact.githubUsername} variant="glass" />
          </ScrollReveal>
        </section>

        {/* 4. Projects */}
        <section id="projects">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-4">
                <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
                <span>Case Studies & Repositories</span>
              </h2>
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
          </ScrollReveal>

          <div className="flex flex-col gap-8">
            {visibleProjects.map((project, idx) => (
              <ScrollReveal key={project.id || project.name} animation="fade-up" delay={50 * idx} duration={800} className="w-full">
                <div className="flex flex-col gap-8 md:flex-row md:gap-12 bg-white/50 dark:bg-black/30 border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 md:p-12 rounded-[2.5rem] backdrop-blur-2xl relative overflow-hidden group hover:border-slate-300 dark:hover:border-white/20 transition-colors duration-500 shadow-lg max-w-full min-w-0">
                  <div className="w-full md:w-1/3 shrink-0 min-w-0">
                    <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono tracking-widest uppercase mb-4 block border-b border-slate-200 dark:border-white/10 pb-2">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight break-words">
                      {project.customTitle || project.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 font-normal leading-relaxed mb-6 text-sm sm:text-base break-words">
                      {project.summary || project.description || "Foundational exploration module."}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap mb-6">
                      {project.language && (
                        <span className="px-3 py-1 bg-white/60 dark:bg-white/5 rounded-full text-xs text-slate-800 dark:text-white uppercase tracking-wider font-mono border border-white/60 dark:border-white/10 shrink-0">
                          {project.language}
                        </span>
                      )}
                      {project.version && (
                        <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-xs text-emerald-700 dark:text-emerald-400 uppercase tracking-wider font-bold border border-emerald-500/20 font-mono max-w-[200px] truncate shrink-0">
                          {project.version}
                        </span>
                      )}
                      {project.badge && (
                        <span className="px-3 py-1 bg-blue-500/10 rounded-full text-xs text-blue-700 dark:text-blue-400 uppercase tracking-wider font-bold border border-blue-500/20 max-w-[180px] truncate shrink-0">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    {/* Unified Action Hierarchy */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-white/10">
                      {project.latestRelease?.primaryAsset && (
                        <a
                          href={project.latestRelease.primaryAsset.downloadUrl}
                          download
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full shadow-sm transition-all text-xs cursor-pointer max-w-full min-w-0"
                        >
                          <IconDownload className="w-3.5 h-3.5 shrink-0" />
                          <span className="shrink-0">Download {project.latestRelease.hasApk ? "APK" : "Release"}</span>
                          <span className="text-[11px] font-mono opacity-80 font-normal truncate min-w-0">
                            ({project.latestRelease.primaryAsset.sizeFormatted})
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white dark:bg-white dark:text-black font-bold rounded-full hover:opacity-90 transition-opacity cursor-pointer text-xs shrink-0"
                      >
                        <IconLayers className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>

                      {project.html_url && (
                        <a
                          href={project.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer shrink-0 rounded-full hover:bg-white/50 dark:hover:bg-white/10"
                          title="View source code on GitHub"
                        >
                          <span>Code</span>
                          <IconExternal className="w-3 h-3 text-slate-400" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10 pt-8 md:pt-0 md:pl-8 lg:pl-12 min-w-0">
                    <div className="bg-white/60 dark:bg-black/40 backdrop-blur-3xl rounded-[2rem] p-4 sm:p-6 md:p-8 border border-white/60 dark:border-white/5 shadow-inner w-full min-w-0">
                      <div className="flex justify-between items-center mb-6 pb-3 border-b border-slate-200 dark:border-white/10">
                        <span className="text-xs font-bold tracking-widest text-slate-800 dark:text-slate-300 uppercase flex items-center gap-2">
                          <IconActivity className="w-4 h-4 text-blue-500" />
                          <span>Major Implementations</span>
                        </span>
                      </div>

                      {project.recentCommits && project.recentCommits.length > 0 ? (
                        <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-3 min-w-0">
                          {project.recentCommits.slice(0, 4).map((commit) => (
                            <div
                              key={commit.sha}
                              className="flex flex-col sm:flex-row justify-between items-start gap-1 sm:gap-2 border-b border-slate-200/50 dark:border-white/5 pb-3 sm:pb-4 last:border-0 last:pb-0 min-w-0"
                            >
                              <div className="flex-1 min-w-0 pr-2">
                                <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 block mb-1 font-semibold">
                                  {commit.sha?.substring(0, 7)}
                                </span>
                                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed break-words">
                                  {commit.commit?.message?.split("\n")[0]}
                                </p>
                              </div>
                              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 shrink-0 self-end sm:self-auto">
                                {commit.commit?.author?.date ? new Date(commit.commit.author.date).toLocaleDateString() : ""}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-slate-400 dark:text-slate-500 text-xs italic text-center py-8">
                          Telemetry indexed in deep dive inspection.
                        </div>
                      )}
                    </div>

                    {/* Previews */}
                    {project.previews && project.previews.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 max-w-full overflow-hidden">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <IconLayers className="w-4 h-4 text-slate-400" />
                            <span>UI Previews & Screenshots ({project.previews.length})</span>
                          </span>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-3 custom-scrollbar max-w-full [-webkit-overflow-scrolling:touch] touch-pan-x overscroll-x-contain">
                          {project.previews.map((prev, pIdx) => (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => setSelectedScreenshot(prev)}
                              className="group relative shrink-0 w-24 sm:w-28 aspect-[9/16] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm hover:scale-105 transition-all text-left bg-slate-100 dark:bg-neutral-900 cursor-pointer"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={prev.url}
                                alt={prev.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                              />
                              <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-[9px] text-white font-medium truncate">
                                {prev.title}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filteredProjects.length > 6 && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-8 py-3 rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 border border-white/60 dark:border-white/10 text-slate-900 dark:text-white font-bold transition-all hover:scale-105 cursor-pointer text-sm"
              >
                {showAll ? "Show Less ↑" : `Show More (${filteredProjects.length - 6} more) ↓`}
              </button>
            </div>
          )}
        </section>

        {/* 5. Experience */}
        <section id="experience">
          <ScrollReveal animation="fade-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
              <span>Experience & Learning</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EXPERIENCE_DATA.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white/50 dark:bg-black/30 border border-white/60 dark:border-white/10 p-8 rounded-3xl backdrop-blur-xl flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-2">
                      {job.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{job.role}</h3>
                    <p className="text-xs uppercase font-medium text-slate-400 dark:text-slate-500 mb-4">
                      {job.company}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                      {job.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 6. Achievements */}
        <section id="achievements">
          <ScrollReveal animation="fade-up">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-slate-400 dark:bg-slate-600" />
              <span>Achievements & Milestones</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/50 dark:bg-black/30 border border-white/60 dark:border-white/10 p-8 rounded-3xl backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <IconActivity className="w-5 h-5 text-blue-500" />
                    <span className="text-[10px] font-mono uppercase text-blue-600 dark:text-blue-400">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="text-center py-12">
          <ScrollReveal animation="fade-up">
            <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-6">
              Let's Build.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-10">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold shadow-md hover:scale-105 transition-transform cursor-pointer inline-flex items-center gap-2"
              >
                <IconMail className="w-4 h-4" />
                <span>Say Hello ({PERSONAL_INFO.contact.email})</span>
              </a>
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className="px-8 py-4 rounded-full bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/10 text-slate-900 dark:text-white font-bold backdrop-blur-md hover:scale-105 transition-transform inline-flex items-center gap-2 cursor-pointer"
              >
                <IconFileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </ScrollReveal>
        </section>
      </div>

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
