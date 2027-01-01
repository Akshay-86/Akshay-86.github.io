"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePortfolioProjects } from "@/hooks/usePortfolioProjects";
import {
  M3_DEFAULT_SEED,
  M3_ORGANIC_SHAPES,
  M3_SEED_LIST,
  applyM3Seed,
  clearM3Seed,
} from "@/lib/m3Theme";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import ScreenshotModal from "./ScreenshotModal";
import ProjectDetailModal from "./ProjectDetailModal";
import { IconClose, IconMoon, IconSun } from "./Icons";
import M3HeroStage from "./m3/M3HeroStage";
import M3FeaturedShowcase from "./m3/M3FeaturedShowcase";
import M3BentoOverview from "./m3/M3BentoOverview";
import M3ContactFooter from "./m3/M3ContactFooter";
import {
  M3IconCheck,
  M3IconPalette,
  M3WavyDivider,
  OrganicShapeBadge,
} from "./m3/M3PhonePreview";

const TOP_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "featured", label: "Featured" },
  { id: "bento", label: "Bento" },
  { id: "projects", label: "Archive" },
];

const THEME_OPTIONS = [
  { value: "material3", label: "Material 3" },
  { value: "minimal", label: "Minimal" },
  { value: "bento", label: "Bento" },
  { value: "glass", label: "Glass" },
  { value: "cyber", label: "Cyber" },
  { value: "terminal", label: "Terminal" },
];

const BG_SHAPES = [
  {
    id: "bg-clover-tl",
    shape: "clover",
    depth: "-24px",
    motionClass: "m3-organic-pulse",
    positionClass: "-top-24 -left-24 sm:-top-32 sm:-left-28",
    sizeClass: "w-[300px] h-[300px] sm:w-[460px] sm:h-[460px]",
    fillClass: "fill-[var(--md-sys-color-primary-container)]",
    opacityClass: "opacity-[0.28] dark:opacity-[0.18]",
  },
  {
    id: "bg-softburst-tr",
    shape: "softburst",
    depth: "30px",
    motionClass: "m3-ambient-spin",
    positionClass: "top-[8%] -right-32 sm:-right-36",
    sizeClass: "w-[340px] h-[340px] sm:w-[540px] sm:h-[540px]",
    fillClass: "fill-[var(--md-sys-color-tertiary-container)]",
    opacityClass: "opacity-[0.26] dark:opacity-[0.16]",
  },
  {
    id: "bg-arch-ml",
    shape: "arch",
    depth: "18px",
    motionClass: "m3-drift-reverse",
    positionClass: "top-[42%] -left-24 sm:-left-20",
    sizeClass: "w-[260px] h-[260px] sm:w-[380px] sm:h-[380px]",
    fillClass: "fill-[var(--md-sys-color-secondary-container)]",
    opacityClass: "opacity-[0.22] dark:opacity-[0.14]",
  },
  {
    id: "bg-gem-mr",
    shape: "gem",
    depth: "16px",
    motionClass: "m3-drift-reverse",
    positionClass: "hidden md:block top-[56%] right-[6%]",
    sizeClass: "w-[220px] h-[220px] lg:w-[260px] lg:h-[260px]",
    fillClass: "fill-[var(--md-sys-color-secondary-container)]",
    opacityClass: "opacity-[0.20] dark:opacity-[0.13]",
  },
  {
    id: "bg-flower-bl",
    shape: "flower",
    depth: "-20px",
    motionClass: "m3-organic-pulse",
    positionClass: "-bottom-20 -left-20 sm:-bottom-24 sm:-left-16",
    sizeClass: "w-[280px] h-[280px] sm:w-[400px] sm:h-[400px]",
    fillClass: "fill-[var(--md-sys-color-tertiary-container)]",
    opacityClass: "opacity-[0.24] dark:opacity-[0.15]",
  },
  {
    id: "bg-cookie12-br",
    shape: "cookie12",
    depth: "-28px",
    motionClass: "m3-ambient-spin",
    positionClass: "-bottom-28 -right-28 sm:-bottom-32 sm:-right-24",
    sizeClass: "w-[320px] h-[320px] sm:w-[500px] sm:h-[500px]",
    fillClass: "fill-[var(--md-sys-color-primary-container)]",
    opacityClass: "opacity-[0.30] dark:opacity-[0.19]",
  },
];

function IconMenu({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export default function Material3UI({ publicProjects, privateProjects, controls }) {
  const { themeMode, setThemeMode, currentStyle, setCurrentStyle } = controls || {};
  const isDark = themeMode === "dark";

  const [seed, setSeed] = useState(M3_DEFAULT_SEED);
  const [activeNav, setActiveNav] = useState("hero");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const rootRef = useRef(null);
  const paletteRef = useRef(null);
  usePointerTracker(rootRef);

  const projectsState = usePortfolioProjects(publicProjects, privateProjects, {
    initialSortBy: "stars",
    limit: 6,
  });
  const { allProjects, sortedProjects } = projectsState;

  // Apply active Material You seed to <html> and clean up on unmount
  useEffect(() => {
    applyM3Seed(seed);
    return () => {
      clearM3Seed();
    };
  }, [seed]);

  // Track visible section in top app bar
  useEffect(() => {
    const ids = TOP_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Dismiss palette popover on outside click or Escape
  useEffect(() => {
    if (!paletteOpen) return undefined;
    const handlePointerDown = (e) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target)) {
        setPaletteOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [paletteOpen]);

  const apkCount = useMemo(
    () =>
      allProjects.filter(
        (p) => p.latestRelease?.hasApk || p.latestRelease?.primaryAsset
      ).length,
    [allProjects]
  );

  const featuredProjects = useMemo(
    () => sortedProjects.filter((p) => p.featured || p.latestRelease?.hasApk),
    [sortedProjects]
  );

  const scrollTo = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const toggleThemeMode = () => {
    setThemeMode?.(isDark ? "light" : "dark");
  };

  return (
    <div
      ref={rootRef}
      style={{
        fontFamily:
          "var(--md-sys-typescale-plain, var(--font-roboto-flex), var(--font-plus-jakarta), sans-serif)",
      }}
      className="relative min-h-screen w-full max-w-full overflow-x-clip bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] transition-colors duration-200 pb-16 selection:bg-[var(--md-sys-color-primary)] selection:text-[var(--md-sys-color-on-primary)]"
    >
      {/* Living M3 Expressive Background Canvas (scroll-persistent + pointer parallax) */}
      <div
        aria-hidden="true"
        className="m3-page-bg fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {BG_SHAPES.map((item) => {
          const shapeDef = M3_ORGANIC_SHAPES[item.shape] || M3_ORGANIC_SHAPES.clover;
          return (
            <div
              key={item.id}
              style={{ "--m3-depth": item.depth }}
              className={`m3-parallax-shape absolute ${item.positionClass} ${item.sizeClass} ${item.opacityClass}`}
            >
              <svg
                viewBox={shapeDef.viewBox}
                aria-hidden="true"
                className={`w-full h-full ${item.fillClass} ${item.motionClass}`}
              >
                <path d={shapeDef.path} />
              </svg>
            </div>
          );
        })}
      </div>

      {/* Floating Pill Top App Bar */}
      <header className="sticky top-2.5 z-50 w-full max-w-6xl mx-auto px-2 sm:px-6">
        <div ref={paletteRef} className="relative">
          <nav
            aria-label="Primary navigation"
            className="rounded-full bg-[var(--md-sys-color-surface-container)]/90 backdrop-blur-md border border-[var(--md-sys-color-outline-variant)] px-2 sm:px-3.5 py-1.5 flex items-center justify-between gap-1.5 sm:gap-3 shadow-sm"
          >
            {/* Brand Pill */}
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              className="m3-morph-squircle m3-state-layer min-h-[44px] inline-flex items-center gap-2 pl-1 pr-2.5 hover:bg-[var(--md-sys-color-surface-container-high)] cursor-pointer shrink-0 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
            >
              <OrganicShapeBadge
                shape="cookie9"
                className="w-8 h-8 max-[359px]:hidden"
                fillClass="fill-[var(--md-sys-color-primary-container)]"
              >
                <span className="text-xs font-extrabold text-[var(--md-sys-color-on-primary-container)]">
                  A
                </span>
              </OrganicShapeBadge>
              <span className="m3-title-medium text-sm sm:text-base text-[var(--md-sys-color-on-surface)]">
                Akshay
              </span>
            </button>

            {/* Desktop Section Pills + /about Route Link */}
            <div className="hidden md:flex items-center gap-1 min-w-0">
              {TOP_SECTIONS.map((sec) => {
                const isActive = activeNav === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollTo(sec.id)}
                    aria-current={isActive ? "page" : undefined}
                    data-selected={isActive ? "true" : undefined}
                    className={`m3-morph-squircle m3-state-layer min-h-[44px] px-3.5 text-xs font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
                      isActive
                        ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                        : "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)]"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}

              <Link
                href="/about"
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-3.5 text-xs font-semibold inline-flex items-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] whitespace-nowrap focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                About
              </Link>
            </div>

            {/* Right Utility Controls: Palette Popover + 6-Theme Switcher + Mobile Menu */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPaletteOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                aria-label="Open color palette and appearance settings"
                aria-haspopup="dialog"
                aria-expanded={paletteOpen}
                data-selected={paletteOpen ? "true" : undefined}
                className={`m3-morph-squircle m3-state-layer min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 border cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
                  paletteOpen
                    ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border-transparent"
                    : "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]"
                }`}
              >
                <M3IconPalette className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Palette</span>
              </button>

              <label htmlFor="m3-theme-switcher" className="sr-only">
                Select portfolio theme
              </label>
              <select
                id="m3-theme-switcher"
                value={currentStyle || "material3"}
                onChange={(e) => setCurrentStyle?.(e.target.value)}
                aria-label="Switch portfolio UI theme"
                className="min-h-[44px] max-w-[104px] sm:max-w-none px-2.5 sm:px-3 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold cursor-pointer outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                {THEME_OPTIONS.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-white"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setPaletteOpen(false);
                }}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                className="md:hidden min-h-[44px] min-w-[44px] rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] inline-flex items-center justify-center cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                {mobileMenuOpen ? (
                  <IconClose className="w-4 h-4" />
                ) : (
                  <IconMenu className="w-4 h-4" />
                )}
              </button>
            </div>
          </nav>

          {/* Compact Palette Popover (4 Dynamic Seeds + M3 Light/Dark Switch) */}
          {paletteOpen && (
            <div
              role="dialog"
              aria-label="Material You palette and appearance"
              className="absolute right-0 top-[calc(100%+10px)] z-50 w-72 max-w-[calc(100vw-1rem)] rounded-[28px] bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] shadow-xl p-4 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="m3-title-medium text-sm text-[var(--md-sys-color-on-surface)]">
                    Dynamic Color
                  </div>
                  <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                    Tonal seed & surface brightness
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close palette settings"
                  className="min-h-[44px] min-w-[44px] rounded-full hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center justify-center cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Seed Swatches */}
              <div className="grid grid-cols-2 gap-2">
                {M3_SEED_LIST.map((preset) => {
                  const selected = seed === preset.id;
                  const swatchColor = isDark ? preset.swatchDark : preset.swatchLight;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSeed(preset.id)}
                      aria-pressed={selected}
                      className={`m3-morph-squircle m3-state-layer min-h-[44px] px-3 py-2 flex items-center gap-2.5 text-xs font-semibold cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] ${
                        selected
                          ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]"
                          : "bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatchColor }}
                        className="w-5 h-5 rounded-full shrink-0 inline-flex items-center justify-center border border-black/15 dark:border-white/20"
                      >
                        {selected && (
                          <M3IconCheck className="w-3 h-3 text-white dark:text-black" />
                        )}
                      </span>
                      <span className="truncate">{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* M3 Switch (Light / Dark) */}
              <div className="pt-3 border-t border-[var(--md-sys-color-outline-variant)] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--md-sys-color-on-surface)]">
                    {isDark ? "Dark Surface" : "Light Surface"}
                  </div>
                  <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                    Toggle M3 tonal mode
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isDark}
                  aria-label="Toggle dark mode"
                  onClick={toggleThemeMode}
                  className={`relative min-h-[44px] w-[72px] px-1.5 rounded-full inline-flex items-center transition-colors duration-150 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
                    isDark
                      ? "bg-[var(--md-sys-color-primary)]"
                      : "bg-[var(--md-sys-color-surface-container-highest)] border border-[var(--md-sys-color-outline)]"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full inline-flex items-center justify-center shadow-sm transition-transform duration-[200ms] ease-[var(--md-sys-motion-easing-spring-snappy,cubic-bezier(0.34,1.56,0.64,1))] ${
                      isDark
                        ? "translate-x-[28px] bg-[var(--md-sys-color-on-primary)] text-[var(--md-sys-color-primary)]"
                        : "translate-x-0 bg-[var(--md-sys-color-outline)] text-white"
                    }`}
                  >
                    {isDark ? (
                      <IconMoon className="w-4 h-4" />
                    ) : (
                      <IconSun className="w-4 h-4" />
                    )}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-2 rounded-[28px] bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] shadow-lg p-3 space-y-1.5">
              {TOP_SECTIONS.map((sec) => {
                const isActive = activeNav === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollTo(sec.id)}
                    className={`w-full min-h-[44px] px-4 rounded-full text-left text-xs font-semibold flex items-center justify-between cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] ${
                      isActive
                        ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                        : "text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container)]"
                    }`}
                  >
                    <span>{sec.label}</span>
                    {isActive && <M3IconCheck className="w-3.5 h-3.5" />}
                  </button>
                );
              })}

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] px-4 rounded-full text-xs font-semibold flex items-center text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container)] focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
              >
                About Akshay
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="relative z-10 min-w-0">
        <M3HeroStage
          allProjects={allProjects}
          apkCount={apkCount}
          onScrollTo={scrollTo}
          onOpenScreenshot={setSelectedScreenshot}
          onInspectProject={setSelectedProject}
        />

        <M3WavyDivider variant="expressive" />

        <M3FeaturedShowcase
          allProjects={sortedProjects}
          onOpenScreenshot={setSelectedScreenshot}
          onInspectProject={setSelectedProject}
        />

        <M3WavyDivider variant="subtle" />

        <M3BentoOverview />

        <M3WavyDivider variant="expressive" />

        <M3ContactFooter
          projectsState={projectsState}
          featuredProjects={featuredProjects}
          onInspectProject={setSelectedProject}
          onOpenScreenshot={setSelectedScreenshot}
          onScrollTo={scrollTo}
        />
      </main>

      {/* Modals */}
      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant="material3"
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        variant="material3"
      />
    </div>
  );
}
