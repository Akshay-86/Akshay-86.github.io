"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { M3_ORGANIC_SHAPES, M3_WAVY_DIVIDER_PATHS } from "@/lib/m3Theme";
import { getShowcaseScreens } from "@/lib/projectHelpers";
import { IconAndroid, IconChevronDown, IconDownload, IconExternal } from "../Icons";

export function M3IconCheck({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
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
  );
}

export function M3IconSparkle({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

export function M3IconShield({ className = "w-4 h-4" }) {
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function M3IconCpu({ className = "w-4 h-4" }) {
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
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  );
}

export function M3IconPalette({ className = "w-4 h-4" }) {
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
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  );
}

export function M3IconSend({ className = "w-4 h-4" }) {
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
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export function M3KineticText({ text = "", accent = "primary", className = "" }) {
  const words = String(text).split(" ");
  return (
    <span aria-label={text} className={className}>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${wIdx}-${word}`}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}-${char}`}
                data-accent={accent === "tertiary" ? "tertiary" : undefined}
                className="m3-kinetic-char"
              >
                {char}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

export function M3WavyDivider({
  variant = "subtle",
  animate = true,
  className = "",
}) {
  const def = M3_WAVY_DIVIDER_PATHS[variant] || M3_WAVY_DIVIDER_PATHS.subtle;
  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-6xl mx-auto px-3 sm:px-6 pt-8 sm:pt-10 ${className}`}
    >
      <div className={`m3-wavy-divider ${animate ? "m3-wavy-divider-animate" : ""}`}>
        <svg
          viewBox={def.viewBox}
          preserveAspectRatio="none"
          className="m3-wavy-divider-svg"
          fill="none"
        >
          <path
            d={def.path}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function OrganicShapeBadge({
  shape = "clover",
  className = "w-12 h-12",
  fillClass = "fill-[var(--md-sys-color-primary-container)]",
  strokeClass = "",
  spin = false,
  children,
}) {
  const shapeDef = M3_ORGANIC_SHAPES[shape] || M3_ORGANIC_SHAPES.clover;
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none transition-transform duration-[var(--md-sys-motion-duration-spatial,420ms)] ease-[var(--md-sys-motion-easing-expressive-spatial,cubic-bezier(0.38,1.21,0.22,1))] ${className}`}
    >
      <svg
        viewBox={shapeDef.viewBox}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full ${fillClass} ${strokeClass} ${
          spin ? "m3-ambient-spin" : ""
        }`}
      >
        <path d={shapeDef.path} />
      </svg>
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function OrganicClippedEmblem({
  shape = "cookie12",
  className = "w-40 h-40",
  bgClass = "bg-[var(--md-sys-color-primary)]",
  children,
}) {
  const rawId = useId();
  const clipId = `m3-clip-${rawId.replace(/:/g, "")}`;
  const shapeDef = M3_ORGANIC_SHAPES[shape] || M3_ORGANIC_SHAPES.cookie12;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={shapeDef.clipPath} />
          </clipPath>
        </defs>
      </svg>
      <div
        style={{ clipPath: `url(#${clipId})` }}
        className={`w-full h-full flex items-center justify-center ${bgClass}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Reusable Material 3 Expressive Split Button with connected dropdown menu
 */
export function M3SplitButton({
  primaryLabel,
  primarySublabel,
  primaryIcon,
  primaryHref,
  primaryDownload,
  onPrimaryClick,
  menuItems = [],
  menuAriaLabel = "More actions",
  tone = "primary",
  fullWidthOnMobile = false,
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const toneClasses =
    tone === "tonal"
      ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:brightness-95 dark:hover:brightness-110"
      : "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:brightness-110";

  const sharedBtn =
    "min-h-[44px] inline-flex items-center justify-center gap-2 font-semibold text-xs sm:text-sm transition-all duration-[var(--md-sys-motion-duration-spatial,420ms)] ease-[var(--md-sys-motion-easing-expressive-spatial,cubic-bezier(0.38,1.21,0.22,1))] hover:-translate-y-0.5 hover:scale-[1.02] cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2";

  return (
    <div
      ref={wrapRef}
      className={`relative inline-flex items-stretch gap-[3px] min-w-0 max-w-full ${
        fullWidthOnMobile ? "w-full sm:w-auto" : ""
      }`}
    >
      {primaryHref ? (
        <a
          href={primaryHref}
          download={primaryDownload}
          target={primaryDownload ? "_blank" : undefined}
          rel={primaryDownload ? "noreferrer" : undefined}
          className={`${sharedBtn} ${toneClasses} px-4 sm:px-5 rounded-l-full rounded-r-[8px] active:scale-[0.98] min-w-0 flex-1 sm:flex-initial`}
        >
          {primaryIcon && <span className="shrink-0">{primaryIcon}</span>}
          <span className="truncate">{primaryLabel}</span>
          {primarySublabel && (
            <span className="m3-tabular text-[11px] opacity-85 font-mono truncate hidden sm:inline">
              {primarySublabel}
            </span>
          )}
        </a>
      ) : (
        <button
          type="button"
          onClick={onPrimaryClick}
          className={`${sharedBtn} ${toneClasses} px-4 sm:px-5 rounded-l-full rounded-r-[8px] active:scale-[0.98] min-w-0 flex-1 sm:flex-initial`}
        >
          {primaryIcon && <span className="shrink-0">{primaryIcon}</span>}
          <span className="truncate">{primaryLabel}</span>
        </button>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={menuAriaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`${sharedBtn} ${toneClasses} min-w-[44px] px-3 shrink-0 ${
          open ? "rounded-full" : "rounded-r-full rounded-l-[8px]"
        }`}
      >
        <IconChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && menuItems.length > 0 && (
        <div
          role="menu"
          className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] z-40 w-64 max-w-[calc(100vw-2rem)] p-1.5 rounded-[22px] bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] shadow-lg"
        >
          {menuItems.map((item, idx) => {
            const itemClass =
              "w-full min-h-[44px] px-3.5 py-2 rounded-[16px] flex items-center justify-between gap-2 text-left text-xs font-medium text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] transition-colors cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]";
            if (item.routeHref) {
              return (
                <Link
                  key={idx}
                  role="menuitem"
                  href={item.routeHref}
                  onClick={() => setOpen(false)}
                  className={itemClass}
                >
                  <span className="truncate">{item.label}</span>
                  {item.meta && (
                    <span className="m3-tabular text-[11px] font-mono text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                      {item.meta}
                    </span>
                  )}
                </Link>
              );
            }
            if (item.href) {
              return (
                <a
                  key={idx}
                  role="menuitem"
                  href={item.href}
                  download={item.download}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className={itemClass}
                >
                  <span className="truncate">{item.label}</span>
                  {item.meta && (
                    <span className="m3-tabular text-[11px] font-mono text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                      {item.meta}
                    </span>
                  )}
                </a>
              );
            }
            return (
              <button
                key={idx}
                role="menuitem"
                type="button"
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className={itemClass}
              >
                <span className="truncate">{item.label}</span>
                {item.meta && (
                  <span className="m3-tabular text-[11px] font-mono text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                    {item.meta}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Tilted Android Device Frame (.m3-phone-frame) rendering real project screenshots
 * when available, with a rich data-driven Material You UI fallback when offline or missing.
 */
export default function M3PhonePreview({
  project,
  screenIndex = 0,
  tilt = "0deg",
  className = "w-44 sm:w-52",
  accent = "primary",
  onOpenScreenshot,
  onInspectProject,
}) {
  const [failedUrl, setFailedUrl] = useState(null);
  const [loadedUrl, setLoadedUrl] = useState(null);
  const imgRef = useRef(null);

  const screens = getShowcaseScreens(project);
  const activeScreen = screens[screenIndex] || screens[0] || null;
  const activeUrl = activeScreen?.url || null;
  const hasCandidateImage = Boolean(activeUrl) && failedUrl !== activeUrl;
  const imageLoaded = hasCandidateImage && loadedUrl === activeUrl;

  useEffect(() => {
    const imgEl = imgRef.current;
    if (activeUrl && imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setLoadedUrl(activeUrl);
    }
  }, [activeUrl]);

  if (!project) return null;

  const title = project.customTitle || project.name;
  const version = project.version || project.latestRelease?.version;
  const primaryAsset = project.latestRelease?.primaryAsset;
  const allAssets = Array.isArray(project.latestRelease?.allAssets)
    ? project.latestRelease.allAssets
    : [];
  const archLabels = Array.from(
    new Set(allAssets.map((asset) => asset.arch).filter(Boolean))
  ).slice(0, 3);
  const techStack = Array.isArray(project.techStack) ? project.techStack.slice(0, 4) : [];

  const accentMap = {
    primary: {
      header: "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]",
      pill: "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
      shapeFill: "fill-[var(--md-sys-color-primary)]",
      shapeText: "text-[var(--md-sys-color-on-primary)]",
    },
    tertiary: {
      header: "bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
      pill: "bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)]",
      shapeFill: "fill-[var(--md-sys-color-tertiary)]",
      shapeText: "text-[var(--md-sys-color-on-tertiary)]",
    },
    secondary: {
      header: "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]",
      pill: "bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)]",
      shapeFill: "fill-[var(--md-sys-color-secondary)]",
      shapeText: "text-[var(--md-sys-color-on-secondary)]",
    },
  };
  const palette = accentMap[accent] || accentMap.primary;

  const handleScreenActivate = () => {
    if (imageLoaded && onOpenScreenshot) {
      onOpenScreenshot({
        url: activeUrl,
        title: `${title} — ${activeScreen.title || "Preview"}`,
      });
      return;
    }
    if (onInspectProject) {
      onInspectProject(project);
    }
  };

  const isInteractive = Boolean((imageLoaded && onOpenScreenshot) || onInspectProject);

  return (
    <div
      style={{ "--m3-phone-tilt": tilt }}
      className={`m3-phone-frame shrink-0 ${className}`}
    >
      <div className="m3-phone-screen flex flex-col">
        <button
          type="button"
          onClick={handleScreenActivate}
          disabled={!isInteractive}
          aria-label={
            imageLoaded
              ? `Open ${title} preview`
              : `Inspect ${title} build details`
          }
          className="relative w-full h-full flex flex-col justify-between p-3 pt-7 text-left bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] transition-colors cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          {/* Simulated Android Status Strip (always clear of punch-hole camera) */}
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--md-sys-color-on-surface-variant)] px-0.5 min-w-0">
            <span className="min-w-0 truncate">{project.language || "Android"}</span>
            <span className="m3-tabular shrink-0 max-w-[55%] truncate">
              {version || "Release"}
            </span>
          </div>

          {/* App Tonal Header Card */}
          <div className={`rounded-[18px] p-2.5 mt-1.5 ${palette.header}`}>
            <div className="flex items-center justify-between gap-2">
              <OrganicShapeBadge
                shape="cookie9"
                className="w-8 h-8"
                fillClass={palette.shapeFill}
              >
                <IconAndroid className={`w-4 h-4 ${palette.shapeText}`} />
              </OrganicShapeBadge>
              {primaryAsset?.sizeFormatted && (
                <span
                  className={`m3-tabular px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${palette.pill}`}
                >
                  {primaryAsset.sizeFormatted}
                </span>
              )}
            </div>
            <div className="mt-2">
              <div className="text-xs font-bold leading-tight truncate">{title}</div>
              {project.badge && (
                <div className="text-[10px] opacity-85 truncate mt-0.5">
                  {project.badge}
                </div>
              )}
            </div>
          </div>

          {/* Architecture & Stack Data Blocks */}
          <div className="my-auto space-y-2 py-2">
            <p className="text-[10px] leading-snug text-[var(--md-sys-color-on-surface-variant)] line-clamp-3">
              {project.summary || project.description}
            </p>

            {archLabels.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {archLabels.map((arch) => (
                  <span
                    key={arch}
                    className="px-1.5 py-0.5 rounded-md bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] text-[9px] font-mono"
                  >
                    {arch}
                  </span>
                ))}
              </div>
            )}

            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-1.5 py-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)] text-[9px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Material Pill Dock */}
          <div className="flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)]">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--md-sys-color-primary)] truncate">
              <IconDownload className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {primaryAsset?.isApk ? "APK Ready" : "Inspect"}
              </span>
            </span>
            <span className="w-6 h-1 rounded-full bg-[var(--md-sys-color-on-surface-variant)]/35 shrink-0" />
          </div>

          {/* Real Screenshot Overlay (hidden while pending/blocked so raw alt text never shows) */}
          {hasCandidateImage && (
            <div
              aria-hidden={!imageLoaded}
              className={`absolute inset-0 transition-opacity duration-300 ${
                imageLoaded ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={activeUrl}
                alt={imageLoaded ? `${title} — ${activeScreen.title || "Android screenshot"}` : ""}
                onLoad={() => setLoadedUrl(activeUrl)}
                onError={() => setFailedUrl(activeUrl)}
                className="w-full h-full object-cover object-top"
              />
              {imageLoaded && (
                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-left">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[11px] font-semibold text-white truncate">
                      {title}
                    </span>
                    {version && (
                      <span className="m3-tabular text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-white/20 text-white shrink-0">
                        {version}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-0.5">
                    <span className="text-[10px] text-white/80 truncate">
                      {activeScreen.title || project.badge || project.language}
                    </span>
                    <IconExternal className="w-3 h-3 text-white/85 shrink-0" />
                  </div>
                </div>
              )}
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
