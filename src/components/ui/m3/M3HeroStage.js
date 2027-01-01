"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { getM3CycledShape } from "@/lib/m3Theme";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import { IconArrowRight, IconDownload, IconFileText, IconTerminal } from "../Icons";
import M3PhonePreview, {
  M3IconSparkle,
  M3KineticText,
  M3SplitButton,
  OrganicClippedEmblem,
  OrganicShapeBadge,
} from "./M3PhonePreview";

const STACK_RIBBON_ITEMS = [
  { label: "Kotlin", shape: "clover", tone: "primary" },
  { label: "Jetpack Compose", shape: "cookie7", tone: "secondary" },
  { label: "Android NDK", shape: "cookie9", tone: "tertiary" },
  { label: "C / C++", shape: "softburst", tone: "primary" },
  { label: "Linux Kernel", shape: "flower", tone: "secondary" },
  { label: "POSIX", shape: "gem", tone: "tertiary" },
  { label: "Room DB", shape: "clover", tone: "primary" },
  { label: "Firebase", shape: "cookie9", tone: "secondary" },
];

const RIBBON_TONES = {
  primary: {
    fill: "fill-[var(--md-sys-color-primary-container)]",
    text: "text-[var(--md-sys-color-on-primary-container)]",
  },
  secondary: {
    fill: "fill-[var(--md-sys-color-secondary-container)]",
    text: "text-[var(--md-sys-color-on-secondary-container)]",
  },
  tertiary: {
    fill: "fill-[var(--md-sys-color-tertiary-container)]",
    text: "text-[var(--md-sys-color-on-tertiary-container)]",
  },
};

function findProjectByNames(projects, candidates) {
  for (const candidate of candidates) {
    const match = projects.find(
      (p) => (p.name || "").toLowerCase() === candidate.toLowerCase()
    );
    if (match) return match;
  }
  return null;
}

export default function M3HeroStage({
  allProjects = [],
  apkCount = 0,
  onScrollTo,
  onOpenScreenshot,
  onInspectProject,
}) {
  const heroStageRef = useRef(null);
  usePointerTracker(heroStageRef);

  const [emblemIndex, setEmblemIndex] = useState(0);
  const currentShape = getM3CycledShape(emblemIndex);

  const primaryPhoneProject =
    findProjectByNames(allProjects, ["Mueso", "Sign_Translator", "LazyVault"]) ||
    allProjects[0] ||
    null;

  const secondaryPhoneProject =
    findProjectByNames(
      allProjects.filter((p) => p !== primaryPhoneProject),
      ["LazyVault", "Sign_Translator", "termux-app"]
    ) ||
    allProjects.find((p) => p !== primaryPhoneProject) ||
    primaryPhoneProject;

  return (
    <section
      id="hero"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 sm:pt-8 space-y-6 sm:space-y-8"
    >
      {/* Main Hero Stage with Pointer Parallax */}
      <div ref={heroStageRef} className="m3-hero-stage p-5 sm:p-9 lg:p-12">
        {/* Ambient Pointer-Parallax Organic Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]"
        >
          <div
            style={{ "--m3-depth": "-16px" }}
            className="m3-parallax-shape absolute -top-6 -left-6 opacity-55"
          >
            <OrganicShapeBadge
              shape="clover"
              className="w-24 h-24 sm:w-32 sm:h-32 m3-organic-pulse"
              fillClass="fill-[var(--md-sys-color-secondary-container)]"
            />
          </div>

          <div
            style={{ "--m3-depth": "18px" }}
            className="m3-parallax-shape hidden sm:block absolute bottom-6 left-[42%] opacity-60"
          >
            <OrganicShapeBadge
              shape="gem"
              className="w-16 h-16 m3-drift-reverse"
              fillClass="fill-[var(--md-sys-color-tertiary-container)]"
            />
          </div>

          <div
            style={{ "--m3-depth": "22px" }}
            className="m3-parallax-shape absolute -top-5 right-6 sm:right-12 opacity-65"
          >
            <OrganicShapeBadge
              shape="flower"
              className="w-16 h-16 sm:w-20 sm:h-20 m3-organic-pulse"
              fillClass="fill-[var(--md-sys-color-tertiary-container)]"
            />
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold">
                <IconTerminal className="w-3.5 h-3.5 shrink-0" />
                <span>{PERSONAL_INFO.roles[0]}</span>
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="space-y-2 min-w-0">
              <h1 className="m3-display-expressive text-[var(--md-sys-color-on-surface)] break-words">
                <M3KineticText text="Native Android" className="block" />
                <M3KineticText
                  text="Systems Craft"
                  accent="tertiary"
                  className="m3-display-accent block mt-1"
                />
              </h1>
              <p className="m3-title-large text-[var(--md-sys-color-on-surface-variant)] pt-1">
                {PERSONAL_INFO.fullName}{" "}
                <span className="font-mono text-sm sm:text-base opacity-80">
                  ({PERSONAL_INFO.handle})
                </span>
              </p>
            </div>

            <p className="m3-body-large text-[var(--md-sys-color-on-surface-variant)] max-w-2xl">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Primary Split Button + Morphing Squircle Resume & About Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <M3SplitButton
                primaryLabel="Explore Builds"
                primaryIcon={<IconArrowRight className="w-4 h-4" />}
                onPrimaryClick={() => onScrollTo?.("featured")}
                menuAriaLabel="Quick navigation jumps"
                menuItems={[
                  {
                    label: "Featured Apps Stage",
                    meta: "#featured",
                    onClick: () => onScrollTo?.("featured"),
                  },
                  {
                    label: "Bento Overview",
                    meta: "#bento",
                    onClick: () => onScrollTo?.("bento"),
                  },
                  {
                    label: "Projects Archive",
                    meta: "#projects",
                    onClick: () => onScrollTo?.("projects"),
                  },
                  {
                    label: "About Akshay",
                    meta: "/about",
                    routeHref: "/about",
                  },
                  {
                    label: "Resume PDF",
                    meta: "PDF",
                    href: PERSONAL_INFO.contact.resumeUrl,
                    download: PERSONAL_INFO.contact.resumeFilename,
                    external: true,
                  },
                ]}
              />

              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <IconDownload className="w-4 h-4 shrink-0" />
                <span>View Resume</span>
              </a>

              <Link
                href="/about"
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <IconFileText className="w-4 h-4 shrink-0" />
                <span>About</span>
              </Link>
            </div>

            {/* Real Metric Chips + Click-to-Morph Shape Badge */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="m3-tabular min-h-[36px] inline-flex items-center px-3.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-xs font-medium text-[var(--md-sys-color-on-surface)]">
                {allProjects.length} Repositories
              </span>
              <span className="m3-tabular min-h-[36px] inline-flex items-center px-3.5 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-xs font-semibold">
                {apkCount} APK Releases
              </span>
              <span className="min-h-[36px] inline-flex items-center px-3.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                {PERSONAL_INFO.college}
              </span>
            </div>
          </div>

          {/* Right Organic Halo + Click-to-Morph Emblem + Tilted Overlapping Android Mockups */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-4 pb-2 lg:py-0 min-w-0">
            {/* Spinning SoftBurst Halo + Parallax Backdrop */}
            <div
              style={{ "--m3-depth": "14px" }}
              className="m3-parallax-shape pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <OrganicShapeBadge
                shape="softburst"
                spin
                className="w-60 h-60 sm:w-80 sm:h-80 opacity-75"
                fillClass="fill-[var(--md-sys-color-primary-container)]"
              >
                <OrganicClippedEmblem
                  shape={currentShape.id}
                  className="w-24 h-24 sm:w-28 sm:h-28 opacity-55 transition-transform duration-200"
                  bgClass="bg-[var(--md-sys-color-tertiary-container)]"
                >
                  <span className="m3-display-medium text-[var(--md-sys-color-on-tertiary-container)]">
                    A
                  </span>
                </OrganicClippedEmblem>
              </OrganicShapeBadge>
            </div>

            {/* Interactive Click-to-Morph Shape Chip */}
            <div className="relative z-20 self-end mb-1 sm:mb-2">
              <button
                type="button"
                onClick={() => setEmblemIndex((prev) => prev + 1)}
                aria-label={`Morph organic shape: currently ${currentShape.label}`}
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-3 py-1.5 bg-[var(--md-sys-color-surface-container-high)]/95 text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] shadow-sm inline-flex items-center gap-2 text-xs font-semibold cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <OrganicShapeBadge
                  shape={currentShape.id}
                  className="w-6 h-6"
                  fillClass="fill-[var(--md-sys-color-primary)]"
                >
                  <M3IconSparkle className="w-3 h-3 text-[var(--md-sys-color-on-primary)]" />
                </OrganicShapeBadge>
                <span className="truncate max-w-[130px]">{currentShape.label}</span>
              </button>
            </div>

            {/* Overlapping Android Device Mockups */}
            <div className="relative z-10 flex items-end justify-center max-w-full pt-1 sm:pt-2 lg:translate-y-5">
              {primaryPhoneProject && (
                <M3PhonePreview
                  project={primaryPhoneProject}
                  screenIndex={0}
                  tilt="-5deg"
                  accent="primary"
                  className="w-[136px] sm:w-[172px] md:w-[186px] relative z-10"
                  onOpenScreenshot={onOpenScreenshot}
                  onInspectProject={onInspectProject}
                />
              )}
              {secondaryPhoneProject && (
                <M3PhonePreview
                  project={secondaryPhoneProject}
                  screenIndex={0}
                  tilt="5deg"
                  accent="tertiary"
                  className="w-[136px] sm:w-[172px] md:w-[186px] -ml-7 sm:-ml-11 translate-y-3 sm:translate-y-4 relative z-20"
                  onOpenScreenshot={onOpenScreenshot}
                  onInspectProject={onInspectProject}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Organic Shape & Stack Ribbon */}
      <div
        aria-label="Core engineering stack ribbon"
        className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] py-3 px-2"
      >
        <div className="m3-marquee">
          <div className="m3-marquee-track gap-3 sm:gap-4">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center gap-3 sm:gap-4 shrink-0 pr-3 sm:pr-4"
              >
                {STACK_RIBBON_ITEMS.map((item) => {
                  const tone = RIBBON_TONES[item.tone] || RIBBON_TONES.primary;
                  return (
                    <div
                      key={`${dupIdx}-${item.label}`}
                      className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] shrink-0"
                    >
                      <OrganicShapeBadge
                        shape={item.shape}
                        className="w-8 h-8"
                        fillClass={tone.fill}
                      >
                        <span className={`text-[11px] font-extrabold ${tone.text}`}>
                          {item.label.slice(0, 2).toUpperCase()}
                        </span>
                      </OrganicShapeBadge>
                      <span className="m3-label-large text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
