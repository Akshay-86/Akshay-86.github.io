"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ABOUT_THEMED_CONTENT,
  ACHIEVEMENTS_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  SKILLS_DATA,
} from "@/data/portfolioData";
import { getM3CycledShape } from "@/lib/m3Theme";
import GitHubHeatmap from "../GitHubHeatmap";
import { IconAndroid, IconArrowRight, IconTerminal } from "../Icons";
import {
  M3IconCpu,
  M3IconShield,
  M3IconSparkle,
  OrganicClippedEmblem,
  OrganicShapeBadge,
} from "./M3PhonePreview";

const SKILL_SHAPES = ["clover", "cookie9", "flower", "gem"];

function renderSkillIcon(iconKey, className) {
  switch (iconKey) {
    case "mobile":
      return <IconAndroid className={className} />;
    case "systems":
      return <M3IconCpu className={className} />;
    case "cloud":
      return <M3IconShield className={className} />;
    default:
      return <IconTerminal className={className} />;
  }
}

function renderMilestoneIcon(iconKey, className) {
  switch (iconKey) {
    case "linux":
      return <IconTerminal className={className} />;
    case "media":
      return <IconAndroid className={className} />;
    case "security":
      return <M3IconShield className={className} />;
    default:
      return <M3IconSparkle className={className} />;
  }
}

function renderPillarIcon(pillarId, className) {
  switch (pillarId) {
    case "origins":
      return <M3IconCpu className={className} />;
    case "craft":
      return <IconAndroid className={className} />;
    default:
      return <IconTerminal className={className} />;
  }
}

export default function M3BentoOverview() {
  const aboutM3 = ABOUT_THEMED_CONTENT.material3;
  const pillars = aboutM3?.pillars || [];
  const [activePillarId, setActivePillarId] = useState(
    pillars[0]?.id || "origins"
  );
  const [morphOffset, setMorphOffset] = useState(0);

  const activePillarIndex = Math.max(
    0,
    pillars.findIndex((p) => p.id === activePillarId)
  );
  const activePillar = pillars[activePillarIndex] || pillars[0];
  const headerShape =
    morphOffset > 0
      ? getM3CycledShape(activePillarIndex + morphOffset).id
      : activePillar?.shape || "softburst";

  const handleSelectPillar = (pillarId) => {
    setActivePillarId(pillarId);
    setMorphOffset((prev) => prev + 1);
  };

  return (
    <section
      id="bento"
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-10 sm:pt-12 space-y-5"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <span className="m3-label-large uppercase tracking-widest text-[var(--md-sys-color-primary)]">
            Engineering Overview
          </span>
          <h2 className="m3-display-medium text-[var(--md-sys-color-on-surface)]">
            Craft, Toolchain & Trajectory
          </h2>
        </div>
        <Link
          href="/about"
          className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold inline-flex items-center gap-2 self-start sm:self-auto focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
        >
          <span>Full Systems Profile</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Asymmetric 12-Col Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* 1. Distinct Material 3 Interactive Pillars & Manifesto (lg:col-span-7) */}
        <article className="lg:col-span-7 m3-bento-card bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border-transparent p-6 sm:p-8 flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/85 text-[var(--md-sys-color-on-surface)] text-xs font-semibold">
                About & Manifesto
              </span>
              <OrganicShapeBadge
                shape={headerShape}
                className="w-11 h-11 m3-organic-pulse"
                fillClass="fill-[var(--md-sys-color-primary)]"
              >
                {renderPillarIcon(
                  activePillar?.id,
                  "w-4 h-4 text-[var(--md-sys-color-on-primary)]"
                )}
              </OrganicShapeBadge>
            </div>

            <div className="space-y-2">
              <h3 className="m3-headline-large leading-tight">
                {aboutM3?.headline}
              </h3>
              <p className="m3-body-large opacity-90">{aboutM3?.subhead}</p>
            </div>

            {/* Interactive Pillar Cards */}
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {pillars.map((pillar, idx) => {
                const isSelected = pillar.id === activePillar?.id;
                const badgeShape = isSelected
                  ? headerShape
                  : pillar.shape || SKILL_SHAPES[idx % SKILL_SHAPES.length];

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPillar(pillar.id)}
                    className={`m3-state-layer w-full min-h-[44px] text-left p-4 rounded-[22px] border transition-all duration-[420ms] ease-[cubic-bezier(0.38,1.21,0.22,1)] flex items-start gap-3.5 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] ${
                      isSelected
                        ? "bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] border-transparent shadow-sm scale-[1.005]"
                        : "bg-[var(--md-sys-color-surface-container-low)]/55 text-[var(--md-sys-color-on-primary-container)] border-current/15 hover:bg-[var(--md-sys-color-surface-container-lowest)]/75 hover:text-[var(--md-sys-color-on-surface)]"
                    }`}
                  >
                    <OrganicShapeBadge
                      shape={badgeShape}
                      className="w-10 h-10 mt-0.5 shrink-0"
                      fillClass={
                        isSelected
                          ? "fill-[var(--md-sys-color-tertiary-container)]"
                          : "fill-[var(--md-sys-color-primary)]/20"
                      }
                    >
                      {renderPillarIcon(
                        pillar.id,
                        `w-4 h-4 ${
                          isSelected
                            ? "text-[var(--md-sys-color-on-tertiary-container)]"
                            : "text-current"
                        }`
                      )}
                    </OrganicShapeBadge>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="m3-label-small font-mono uppercase tracking-wider opacity-75">
                          {pillar.tag}
                        </span>
                      </div>
                      <div className="m3-title-medium leading-snug">
                        {pillar.title}
                      </div>
                      <p className="m3-body-medium opacity-85">{pillar.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stylized Editorial Quote with Organic Accent */}
            {aboutM3?.quote && (
              <blockquote className="rounded-[22px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-4 flex items-start gap-3">
                <OrganicShapeBadge
                  shape="softburst"
                  className="w-8 h-8 mt-0.5 shrink-0"
                  fillClass="fill-[var(--md-sys-color-tertiary)]"
                >
                  <M3IconSparkle className="w-3.5 h-3.5 text-[var(--md-sys-color-on-tertiary)]" />
                </OrganicShapeBadge>
                <p className="m3-body-medium font-medium italic leading-relaxed">
                  “{aboutM3.quote}”
                </p>
              </blockquote>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-current/15">
            <div className="text-xs font-medium opacity-85 space-y-0.5">
              <div>{PERSONAL_INFO.college}</div>
              <div>{PERSONAL_INFO.diplomaCollege}</div>
            </div>

            <Link
              href="/about"
              className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
            >
              <span>Read Full Bio</span>
              <IconArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </article>

        {/* 2. Skills Matrix with M3_ORGANIC_SHAPES Icon Masks (lg:col-span-5) */}
        <article className="lg:col-span-5 m3-bento-card bg-[var(--md-sys-color-surface-container-low)] p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="m3-label-small uppercase tracking-widest text-[var(--md-sys-color-primary)]">
                Technical Stack
              </span>
              <h3 className="m3-headline-medium text-[var(--md-sys-color-on-surface)] mt-0.5">
                Skills Matrix
              </h3>
            </div>
            <span className="m3-tabular px-3 py-1 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-xs font-semibold">
              {SKILLS_DATA.length} Domains
            </span>
          </div>

          <div className="space-y-4">
            {SKILLS_DATA.map((group, idx) => {
              const shape = SKILL_SHAPES[idx % SKILL_SHAPES.length];
              return (
                <div
                  key={group.category}
                  className="rounded-[20px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] p-3.5 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <OrganicClippedEmblem
                      shape={shape}
                      className="w-8 h-8 shrink-0"
                      bgClass={
                        idx % 2 === 0
                          ? "bg-[var(--md-sys-color-secondary-container)]"
                          : "bg-[var(--md-sys-color-tertiary-container)]"
                      }
                    >
                      {renderSkillIcon(
                        group.icon,
                        `w-4 h-4 ${
                          idx % 2 === 0
                            ? "text-[var(--md-sys-color-on-secondary-container)]"
                            : "text-[var(--md-sys-color-on-tertiary-container)]"
                        }`
                      )}
                    </OrganicClippedEmblem>
                    <h4 className="m3-title-medium text-sm text-[var(--md-sys-color-on-surface)]">
                      {group.category}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] text-[11px] font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* 3. GitHub Contribution Heatmap (lg:col-span-12) */}
        <div className="lg:col-span-12 m3-bento-card p-1 sm:p-1.5 bg-[var(--md-sys-color-surface-container-low)] min-w-0">
          <GitHubHeatmap variant="material3" />
        </div>

        {/* 4. Experience Timeline (lg:col-span-6) */}
        <article className="lg:col-span-6 m3-bento-card bg-[var(--md-sys-color-surface-container-low)] p-6 sm:p-7 space-y-5 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="m3-label-small uppercase tracking-widest text-[var(--md-sys-color-primary)]">
                Education & Training
              </span>
              <h3 className="m3-headline-medium text-[var(--md-sys-color-on-surface)] mt-0.5">
                Experience Timeline
              </h3>
            </div>
            <span className="m3-tabular px-3 py-1 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold">
              {EXPERIENCE_DATA.length} Entries
            </span>
          </div>

          <ol className="space-y-4">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <li
                key={`${exp.role}-${idx}`}
                className="rounded-[22px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] text-[11px] font-semibold">
                    {exp.type}
                  </span>
                  <span className="m3-tabular text-xs font-mono text-[var(--md-sys-color-on-surface-variant)]">
                    {exp.period}
                  </span>
                </div>
                <div>
                  <h4 className="m3-title-medium text-[var(--md-sys-color-on-surface)]">
                    {exp.role}
                  </h4>
                  <p className="text-xs font-medium text-[var(--md-sys-color-primary)] mt-0.5">
                    {exp.company}
                  </p>
                </div>
                <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)]">
                  {exp.desc}
                </p>
              </li>
            ))}
          </ol>
        </article>

        {/* 5. Milestones & Linux Quest (lg:col-span-6) */}
        <article className="lg:col-span-6 m3-bento-card bg-[var(--md-sys-color-surface-container-low)] p-6 sm:p-7 space-y-5 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="m3-label-small uppercase tracking-widest text-[var(--md-sys-color-tertiary)]">
                North Star & Highlights
              </span>
              <h3 className="m3-headline-medium text-[var(--md-sys-color-on-surface)] mt-0.5">
                Milestones & Linux Quest
              </h3>
            </div>
            <OrganicShapeBadge
              shape="cookie7"
              className="w-9 h-9"
              fillClass="fill-[var(--md-sys-color-tertiary-container)]"
            >
              <M3IconSparkle className="w-4 h-4 text-[var(--md-sys-color-on-tertiary-container)]" />
            </OrganicShapeBadge>
          </div>

          <div className="space-y-3.5">
            {ACHIEVEMENTS_DATA.map((item, idx) => {
              const isQuest = item.icon === "linux";
              return (
                <div
                  key={`${item.title}-${idx}`}
                  className={`rounded-[22px] p-4 border flex items-start gap-3.5 ${
                    isQuest
                      ? "bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] border-transparent"
                      : "bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] border-[var(--md-sys-color-outline-variant)]"
                  }`}
                >
                  <OrganicShapeBadge
                    shape={isQuest ? "softburst" : SKILL_SHAPES[idx % SKILL_SHAPES.length]}
                    className="w-10 h-10 mt-0.5"
                    fillClass={
                      isQuest
                        ? "fill-[var(--md-sys-color-tertiary)]"
                        : "fill-[var(--md-sys-color-secondary-container)]"
                    }
                  >
                    {renderMilestoneIcon(
                      item.icon,
                      `w-4 h-4 ${
                        isQuest
                          ? "text-[var(--md-sys-color-on-tertiary)]"
                          : "text-[var(--md-sys-color-on-secondary-container)]"
                      }`
                    )}
                  </OrganicShapeBadge>

                  <div className="min-w-0 space-y-1">
                    <span
                      className={`inline-block text-[11px] font-semibold uppercase tracking-wider ${
                        isQuest
                          ? "opacity-85"
                          : "text-[var(--md-sys-color-on-surface-variant)]"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <h4 className="m3-title-medium leading-snug">{item.title}</h4>
                    <p
                      className={`m3-body-medium ${
                        isQuest
                          ? "opacity-90"
                          : "text-[var(--md-sys-color-on-surface-variant)]"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
