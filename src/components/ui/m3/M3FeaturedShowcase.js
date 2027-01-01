"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { getProjectSlug, getShowcaseScreens } from "@/lib/projectHelpers";
import {
  IconAndroid,
  IconArrowRight,
  IconBox,
  IconDownload,
  IconExternal,
  IconFork,
  IconGithub,
  IconStar,
  IconTerminal,
} from "../Icons";
import M3PhonePreview, {
  M3IconCpu,
  M3IconShield,
  M3SplitButton,
  OrganicShapeBadge,
} from "./M3PhonePreview";

const FEATURED_ORDER = [
  "Mueso",
  "LazyVault",
  "termux-app",
  "Sign_Translator",
  "Akshay-86.github.io",
];

const TAB_SHAPES = ["clover", "cookie7", "cookie9", "flower", "gem"];

function getAppIcon(project, className) {
  const name = (project?.name || "").toLowerCase();
  if (name.includes("lazyvault")) return <M3IconShield className={className} />;
  if (name.includes("termux")) return <IconTerminal className={className} />;
  if (name.includes("github.io")) return <M3IconCpu className={className} />;
  if (project?.category === "systems") return <M3IconCpu className={className} />;
  return <IconAndroid className={className} />;
}

export default function M3FeaturedShowcase({
  allProjects = [],
  onOpenScreenshot,
  onInspectProject,
}) {
  const featuredApps = useMemo(() => {
    const picked = [];
    const seen = new Set();

    for (const targetName of FEATURED_ORDER) {
      const match = allProjects.find(
        (p) => (p.name || "").toLowerCase() === targetName.toLowerCase()
      );
      if (match && !seen.has(match.id || match.name)) {
        seen.add(match.id || match.name);
        picked.push(match);
      }
    }

    for (const proj of allProjects) {
      if (picked.length >= 5) break;
      const key = proj.id || proj.name;
      if ((proj.featured || proj.latestRelease?.hasApk) && !seen.has(key)) {
        seen.add(key);
        picked.push(proj);
      }
    }

    return picked.length > 0 ? picked : allProjects.slice(0, 5);
  }, [allProjects]);

  const [selectedSlug, setSelectedSlug] = useState(null);
  const [screenIndexMap, setScreenIndexMap] = useState({});

  const activeApp = useMemo(() => {
    if (!featuredApps.length) return null;
    if (selectedSlug) {
      const found = featuredApps.find((p) => getProjectSlug(p) === selectedSlug);
      if (found) return found;
    }
    return featuredApps[0];
  }, [featuredApps, selectedSlug]);

  if (!activeApp) return null;

  const activeSlug = getProjectSlug(activeApp);
  const activeScreens = getShowcaseScreens(activeApp);
  const rawScreenIdx = screenIndexMap[activeSlug] ?? 0;
  const activeScreenIdx =
    activeScreens.length > 0 ? Math.min(rawScreenIdx, activeScreens.length - 1) : 0;

  const title = activeApp.customTitle || activeApp.name;
  const version = activeApp.version || activeApp.latestRelease?.version;
  const primaryAsset = activeApp.latestRelease?.primaryAsset;
  const allAssets = Array.isArray(activeApp.latestRelease?.allAssets)
    ? activeApp.latestRelease.allAssets
    : [];
  const commits = Array.isArray(activeApp.recentCommits)
    ? activeApp.recentCommits.slice(0, 2)
    : [];

  return (
    <section
      id="featured"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-12 sm:pt-16 space-y-5"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <span className="m3-label-large uppercase tracking-widest text-[var(--md-sys-color-primary)]">
            Featured Stage
          </span>
          <h2 className="m3-display-medium text-[var(--md-sys-color-on-surface)]">
            Flagship Builds & Case Studies
          </h2>
        </div>
        <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)] max-w-md">
          Select an application rail item to inspect live device previews, multi-architecture APK binaries, and architecture notes.
        </p>
      </div>

      {/* Asymmetric Tabbed App Stage (.app-side) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Left Vertical Connected Tab Rail */}
        <div
          role="tablist"
          aria-label="Featured applications"
          className="lg:col-span-4 m3-connected-vertical justify-start"
        >
          {featuredApps.map((app, index) => {
            const slug = getProjectSlug(app);
            const isSelected = slug === activeSlug;
            const appTitle = app.customTitle || app.name;
            const appVersion = app.version || app.latestRelease?.version;
            const shape = TAB_SHAPES[index % TAB_SHAPES.length];

            return (
              <button
                key={app.id || app.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(slug)}
                className={`m3-connected-item m3-state-layer w-full min-h-[68px] px-4 py-3 text-left flex items-center justify-between gap-3 border cursor-pointer ${
                  isSelected
                    ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border-transparent shadow-sm"
                    : "bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <OrganicShapeBadge
                    shape={shape}
                    className="w-10 h-10"
                    fillClass={
                      isSelected
                        ? "fill-[var(--md-sys-color-primary)]"
                        : "fill-[var(--md-sys-color-surface-container-highest)]"
                    }
                  >
                    {getAppIcon(
                      app,
                      `w-4 h-4 ${
                        isSelected
                          ? "text-[var(--md-sys-color-on-primary)]"
                          : "text-[var(--md-sys-color-on-surface-variant)]"
                      }`
                    )}
                  </OrganicShapeBadge>

                  <div className="min-w-0">
                    <div className="m3-title-medium truncate">{appTitle}</div>
                    <div className="text-xs opacity-80 truncate">
                      {app.badge || app.language}
                    </div>
                  </div>
                </div>

                {appVersion && (
                  <span
                    className={`m3-tabular shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold ${
                      isSelected
                        ? "bg-[var(--md-sys-color-surface-container-lowest)]/80 text-[var(--md-sys-color-on-surface)]"
                        : "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]"
                    }`}
                  >
                    {appVersion}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Showcase Canvas */}
        <div
          role="tabpanel"
          aria-label={title}
          className="lg:col-span-8 rounded-[32px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-5 sm:p-8 flex flex-col justify-between gap-6 min-w-0"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Large Tilted Device Frame + Screenshot Strip */}
            <div className="md:col-span-5 flex flex-col items-center gap-4 min-w-0">
              <M3PhonePreview
                project={activeApp}
                screenIndex={activeScreenIdx}
                tilt="-3deg"
                accent="primary"
                className="w-44 sm:w-52"
                onOpenScreenshot={onOpenScreenshot}
                onInspectProject={onInspectProject}
              />

              {activeScreens.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1 px-1 custom-scrollbar">
                  {activeScreens.map((screen, sIdx) => {
                    const selected = sIdx === activeScreenIdx;
                    return (
                      <button
                        key={screen.fileName || screen.url || sIdx}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setScreenIndexMap((prev) => ({
                            ...prev,
                            [activeSlug]: sIdx,
                          }))
                        }
                        aria-label={`Select screen ${screen.title || sIdx + 1}`}
                        className={`m3-morph-squircle m3-state-layer min-h-[44px] px-3 text-[11px] font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] ${
                          selected
                            ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                            : "bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]"
                        }`}
                      >
                        {screen.title || `Screen ${sIdx + 1}`}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Architecture Summary, Metrics & Actions */}
            <div className="md:col-span-7 space-y-4 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {activeApp.badge && (
                  <span className="px-3 py-1 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-xs font-semibold">
                    {activeApp.badge}
                  </span>
                )}
                {version && (
                  <span className="m3-tabular px-3 py-1 rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] text-xs font-mono font-semibold">
                    {version}
                  </span>
                )}
                <span className="m3-tabular inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  <IconStar className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)]" />
                  {activeApp.stargazers_count ?? 0}
                </span>
                <span className="m3-tabular inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  <IconFork className="w-3.5 h-3.5" />
                  {activeApp.forks_count ?? 0}
                </span>
              </div>

              <div>
                <h3 className="m3-headline-large text-[var(--md-sys-color-on-surface)] break-words">
                  {title}
                </h3>
                <p className="m3-body-large text-[var(--md-sys-color-on-surface-variant)] mt-2">
                  {activeApp.summary || activeApp.description}
                </p>
              </div>

              {/* Tech Stack Chips */}
              {Array.isArray(activeApp.techStack) && activeApp.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {activeApp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Recent Commits Preview */}
              {commits.length > 0 && (
                <div className="rounded-[20px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] p-3.5 space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)]">
                    Latest Commits
                  </div>
                  {commits.map((commit, cIdx) => {
                    const msg = commit?.commit?.message?.split("\n")[0] || "Update";
                    const sha = (commit?.sha || "").slice(0, 7);
                    return (
                      <div
                        key={commit?.sha || cIdx}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="truncate text-[var(--md-sys-color-on-surface)]">
                          {msg}
                        </span>
                        {sha && (
                          <span className="m3-tabular font-mono text-[11px] text-[var(--md-sys-color-primary)] shrink-0">
                            {sha}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Unified Action Row */}
          <div className="pt-4 border-t border-[var(--md-sys-color-outline-variant)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {primaryAsset ? (
                <M3SplitButton
                  primaryLabel={primaryAsset.isApk ? "Download APK" : "Download Asset"}
                  primarySublabel={primaryAsset.sizeFormatted}
                  primaryIcon={<IconDownload className="w-4 h-4" />}
                  primaryHref={primaryAsset.downloadUrl}
                  primaryDownload={primaryAsset.name}
                  menuAriaLabel="Select build architecture"
                  menuItems={[
                    ...allAssets.map((asset) => ({
                      label: asset.arch || asset.name,
                      meta: asset.sizeFormatted,
                      href: asset.downloadUrl,
                      download: asset.name,
                      external: true,
                    })),
                    {
                      label: "All GitHub Releases",
                      meta: "External",
                      href:
                        activeApp.latestRelease?.htmlUrl ||
                        `${activeApp.html_url}/releases`,
                      external: true,
                    },
                  ]}
                />
              ) : (
                <a
                  href={activeApp.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconGithub className="w-4 h-4 shrink-0" />
                  <span>View Repository</span>
                  <IconExternal className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              <Link
                href={`/projects/${activeSlug}`}
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <span>Open Case Study</span>
                <IconArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onInspectProject?.(activeApp)}
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <IconBox className="w-4 h-4 shrink-0" />
                <span>Inspect</span>
              </button>

              {primaryAsset && (
                <a
                  href={activeApp.html_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${title} source on GitHub`}
                  className="m3-morph-squircle m3-state-layer min-h-[44px] min-w-[44px] px-3 bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] inline-flex items-center justify-center focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconGithub className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
