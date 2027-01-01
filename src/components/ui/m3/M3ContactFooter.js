"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { getM3CycledShape } from "@/lib/m3Theme";
import { getProjectSlug, getShowcaseScreens } from "@/lib/projectHelpers";
import { usePointerTracker } from "@/hooks/usePointerTracker";
import ProjectFilterBar from "../ProjectFilterBar";
import {
  IconAndroid,
  IconArrowRight,
  IconBox,
  IconClose,
  IconDownload,
  IconExternal,
  IconFileText,
  IconFork,
  IconGithub,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconStar,
} from "../Icons";
import {
  M3IconCheck,
  M3IconSend,
  M3KineticText,
  OrganicShapeBadge,
} from "./M3PhonePreview";

const CONTACT_TOPICS = [
  { id: "android", label: "Android App", subject: "Android Engineering Inquiry" },
  { id: "systems", label: "Systems / Linux", subject: "Systems & Linux Collaboration" },
  { id: "collab", label: "Open Source", subject: "Open Source Collaboration" },
  { id: "general", label: "General Hello", subject: "Hello Akshay" },
];

export default function M3ContactFooter({
  projectsState,
  featuredProjects = [],
  onInspectProject,
  onOpenScreenshot,
  onScrollTo,
}) {
  const {
    filteredProjects,
    visibleProjects,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    showAll,
    setShowAll,
  } = projectsState;

  const [contactTopic, setContactTopic] = useState("android");
  const [contactSubject, setContactSubject] = useState("Android Engineering Inquiry");
  const [contactSender, setContactSender] = useState("");
  const [contactBody, setContactBody] = useState("");
  const [failedThumbUrls, setFailedThumbUrls] = useState({});
  const [loadedThumbUrls, setLoadedThumbUrls] = useState({});
  const [footerShapeIdx, setFooterShapeIdx] = useState(0);
  const footerRef = useRef(null);
  usePointerTracker(footerRef);
  const footerAccentShape = getM3CycledShape(footerShapeIdx);

  const handleTopicSelect = (topic) => {
    setContactTopic(topic.id);
    setContactSubject(topic.subject);
  };

  const mailtoHref = useMemo(() => {
    const subj = contactSubject.trim() || "Portfolio Inquiry";
    const lines = [];
    if (contactSender.trim()) {
      lines.push(`From: ${contactSender.trim()}`);
      lines.push("");
    }
    lines.push(
      contactBody.trim() ||
        "Hi Akshay, I would love to connect regarding your Android and systems engineering work."
    );
    return `mailto:${PERSONAL_INFO.contact.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [contactSubject, contactSender, contactBody]);

  const footerCaseStudies = useMemo(() => {
    return (featuredProjects || []).slice(0, 4);
  }, [featuredProjects]);

  return (
    <>
      {/* Projects Archive */}
      <section
        id="projects"
        className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-12 sm:pt-16 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="m3-label-large uppercase tracking-widest text-[var(--md-sys-color-primary)]">
              Repository Archive
            </span>
            <h2 className="m3-display-medium text-[var(--md-sys-color-on-surface)]">
              All Builds & Open Source
            </h2>
          </div>
          <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)] max-w-md">
            Filter by platform or release binary, inspect live commits, or open a dedicated case study page.
          </p>
        </div>

        <ProjectFilterBar
          variant="material3"
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={filteredProjects.length}
          visibleCount={visibleProjects.length}
        />

        {visibleProjects.length === 0 ? (
          <div className="rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-8 text-center space-y-3">
            <p className="m3-title-large text-[var(--md-sys-color-on-surface)]">
              No matching projects found
            </p>
            <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)]">
              Try clearing the search query or switching back to All Projects.
            </p>
              <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs font-semibold cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {visibleProjects.map((project) => {
              const slug = getProjectSlug(project);
              const title = project.customTitle || project.name;
              const version = project.version || project.latestRelease?.version;
              const primaryAsset = project.latestRelease?.primaryAsset;
              const screens = getShowcaseScreens(project);
              const firstScreen = screens[0] || null;
              const showThumb =
                Boolean(firstScreen?.url) && !failedThumbUrls[firstScreen.url];
              const latestCommit = Array.isArray(project.recentCommits)
                ? project.recentCommits[0]
                : null;

              return (
                <article
                  key={project.id || project.name}
                  className="m3-bento-card bg-[var(--md-sys-color-surface-container-low)] p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="space-y-3.5 min-w-0">
                    {/* Top Row: Badges + Stats */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        {project.badge && (
                          <span className="px-2.5 py-1 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-[11px] font-semibold">
                            {project.badge}
                          </span>
                        )}
                        {version && (
                          <span className="m3-tabular px-2.5 py-1 rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] text-[11px] font-mono font-semibold">
                            {version}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                        <span className="m3-tabular inline-flex items-center gap-1">
                          <IconStar className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)]" />
                          {project.stargazers_count ?? 0}
                        </span>
                        <span className="m3-tabular inline-flex items-center gap-1">
                          <IconFork className="w-3.5 h-3.5" />
                          {project.forks_count ?? 0}
                        </span>
                      </div>
                    </div>

                    {/* Title + Optional Thumbnail */}
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="min-w-0 space-y-1.5">
                        <h3 className="m3-headline-medium text-[var(--md-sys-color-on-surface)] break-words">
                          {title}
                        </h3>
                        <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)] line-clamp-3">
                          {project.summary || project.description}
                        </p>
                      </div>

                      {showThumb && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenScreenshot?.({
                              url: firstScreen.url,
                              title: `${title} — ${firstScreen.title || "Preview"}`,
                            })
                          }
                          aria-label={`Expand ${title} preview`}
                          className="relative w-16 h-24 rounded-[14px] overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] shrink-0 cursor-pointer hover:border-[var(--md-sys-color-primary)] transition-colors flex items-center justify-center focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
                        >
                          {!loadedThumbUrls[firstScreen.url] && (
                            <IconAndroid className="w-5 h-5 text-[var(--md-sys-color-primary)] opacity-75" />
                          )}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={firstScreen.url}
                            alt={loadedThumbUrls[firstScreen.url] ? `${title} thumbnail` : ""}
                            onLoad={() =>
                              setLoadedThumbUrls((prev) => ({
                                ...prev,
                                [firstScreen.url]: true,
                              }))
                            }
                            onError={() =>
                              setFailedThumbUrls((prev) => ({
                                ...prev,
                                [firstScreen.url]: true,
                              }))
                            }
                            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-200 ${
                              loadedThumbUrls[firstScreen.url]
                                ? "visible opacity-100"
                                : "invisible opacity-0"
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Tech Stack Pills */}
                    {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] text-[11px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Latest Commit Line */}
                    {latestCommit?.commit?.message && (
                      <div className="px-3 py-2 rounded-[14px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] flex items-center justify-between gap-2 text-xs">
                        <span className="truncate text-[var(--md-sys-color-on-surface-variant)]">
                          {latestCommit.commit.message.split("\n")[0]}
                        </span>
                        {latestCommit.sha && (
                          <span className="m3-tabular font-mono text-[11px] text-[var(--md-sys-color-primary)] shrink-0">
                            {latestCommit.sha.slice(0, 7)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-[var(--md-sys-color-outline-variant)] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/projects/${slug}`}
                        className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs font-semibold inline-flex items-center gap-1.5 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                      >
                        <span>Case Study</span>
                        <IconArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onInspectProject?.(project)}
                        className="m3-morph-squircle m3-state-layer min-h-[44px] px-3.5 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                      >
                        <IconBox className="w-3.5 h-3.5 shrink-0" />
                        <span>Inspect</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {primaryAsset?.downloadUrl && (
                        <a
                          href={primaryAsset.downloadUrl}
                          download={primaryAsset.name}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Download ${title} ${primaryAsset.isApk ? "APK" : "asset"}`}
                          className="m3-morph-squircle m3-state-layer min-h-[44px] px-3 bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] text-xs font-semibold inline-flex items-center gap-1.5 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                        >
                          {primaryAsset.isApk ? (
                            <IconAndroid className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <IconDownload className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{primaryAsset.isApk ? "APK" : "Get"}</span>
                        </a>
                      )}

                      <a
                        href={project.html_url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${title} on GitHub`}
                        className="m3-morph-squircle m3-state-layer min-h-[44px] min-w-[44px] px-3 bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] inline-flex items-center justify-center focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                      >
                        <IconGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {filteredProjects.length > 6 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="m3-morph-squircle m3-state-layer min-h-[44px] px-6 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
            >
              <span>
                {showAll
                  ? "Show Fewer Projects"
                  : `Show All ${filteredProjects.length} Projects`}
              </span>
            </button>
          </div>
        )}
      </section>

      {/* Contact Tonal Sheet */}
      <section
        id="contact"
        className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-12 sm:pt-16"
      >
        <div className="rounded-[32px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Direct Channels & Resume */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 min-w-0">
            <div className="space-y-3">
              <span className="m3-label-large uppercase tracking-widest text-[var(--md-sys-color-primary)]">
                Connect
              </span>
              <h2 className="m3-headline-large text-[var(--md-sys-color-on-surface)]">
                Let’s build native Android & systems software.
              </h2>
              <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)]">
                Open to software engineering internships, Android systems work, and open-source collaboration.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 py-2.5 bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <IconMail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.contact.email}</span>
                </span>
                <IconExternal className="w-3.5 h-3.5 shrink-0" />
              </a>

              <div className="flex flex-wrap gap-2">
                <a
                  href={PERSONAL_INFO.contact.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-xs font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconFileText className="w-4 h-4 shrink-0" />
                  <span>Resume PDF</span>
                </a>
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconGithub className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconLinkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-4 bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] text-xs font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <IconInstagram className="w-4 h-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Quick-Note Composer */}
          <div className="lg:col-span-7 rounded-[24px] p-5 sm:p-6 bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] space-y-4 min-w-0">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)]">
                Topic Filter Chips
              </span>
              <div className="flex flex-wrap gap-2">
                {CONTACT_TOPICS.map((topic) => {
                  const active = contactTopic === topic.id;
                  return (
                  <button
                      key={topic.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleTopicSelect(topic)}
                      className={`m3-morph-squircle m3-state-layer min-h-[44px] px-3.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
                        active
                          ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                          : "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)] hover:text-[var(--md-sys-color-on-surface)]"
                      }`}
                    >
                      {active && <M3IconCheck className="w-3.5 h-3.5 shrink-0" />}
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* M3 Filled Subject Field */}
            <div className="rounded-t-2xl bg-[var(--md-sys-color-surface-container-highest)] border-b-2 border-[var(--md-sys-color-outline)] focus-within:border-[var(--md-sys-color-primary)] transition-colors px-4 pt-2.5 pb-2">
              <label
                htmlFor="m3-contact-subject"
                className="block text-[11px] font-semibold tracking-wide text-[var(--md-sys-color-primary)]"
              >
                Subject
              </label>
              <input
                id="m3-contact-subject"
                type="text"
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                placeholder="What would you like to discuss?"
                className="w-full min-h-[36px] bg-transparent text-sm text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)]/70 outline-none"
              />
            </div>

            {/* M3 Outlined Sender Field */}
            <div className="rounded-2xl border border-[var(--md-sys-color-outline)] focus-within:border-2 focus-within:border-[var(--md-sys-color-primary)] px-4 pt-2 pb-2 bg-transparent transition-colors">
              <label
                htmlFor="m3-contact-sender"
                className="block text-[11px] font-semibold tracking-wide text-[var(--md-sys-color-on-surface-variant)]"
              >
                Your Name or Handle
              </label>
              <input
                id="m3-contact-sender"
                type="text"
                value={contactSender}
                onChange={(e) => setContactSender(e.target.value)}
                placeholder="e.g. Alex Rivera (@alex)"
                className="w-full min-h-[36px] bg-transparent text-sm text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)]/70 outline-none"
              />
            </div>

            {/* M3 Outlined Message Field */}
            <div className="rounded-2xl border border-[var(--md-sys-color-outline)] focus-within:border-2 focus-within:border-[var(--md-sys-color-primary)] px-4 pt-2 pb-2.5 bg-transparent transition-colors">
              <label
                htmlFor="m3-contact-message"
                className="block text-[11px] font-semibold tracking-wide text-[var(--md-sys-color-on-surface-variant)]"
              >
                Message Note
              </label>
              <textarea
                id="m3-contact-message"
                rows={3}
                value={contactBody}
                onChange={(e) => setContactBody(e.target.value)}
                placeholder="Share project details, role, or engineering note..."
                className="w-full bg-transparent text-sm text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-on-surface-variant)]/70 outline-none resize-y mt-1"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                Opens your email client pre-addressed to Akshay
              </span>
              <div className="flex items-center gap-2">
                {(contactBody || contactSender) && (
                  <button
                    type="button"
                    onClick={() => {
                      setContactSender("");
                      setContactBody("");
                    }}
                    className="m3-morph-squircle m3-state-layer min-h-[44px] px-3.5 text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)] inline-flex items-center gap-1 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
                  >
                    <IconClose className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
                <a
                  href={mailtoHref}
                  className="m3-morph-squircle m3-state-layer min-h-[44px] px-5 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:brightness-110 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
                >
                  <M3IconSend className="w-4 h-4 shrink-0" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monumental Expressive Footer */}
      <footer className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-12 sm:pt-16 pb-6">
        <div
          ref={footerRef}
          className="relative overflow-hidden rounded-[32px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] p-6 sm:p-10 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <p className="m3-title-large text-[var(--md-sys-color-on-surface)]">
                {PERSONAL_INFO.fullName}
              </p>
              <p className="m3-body-medium text-[var(--md-sys-color-on-surface-variant)]">
                {PERSONAL_INFO.statusText}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2">
                <div className="font-semibold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)]">
                  Pages
                </div>
                <ul className="space-y-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => onScrollTo?.("hero")}
                      className="min-h-[44px] inline-flex items-center text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] rounded-md px-1"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="min-h-[44px] inline-flex items-center text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] rounded-md px-1"
                    >
                      About Profile
                    </Link>
                  </li>
                  <li>
                    <a
                      href={PERSONAL_INFO.contact.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[44px] inline-flex items-center text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] rounded-md px-1"
                    >
                      Resume PDF
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2 col-span-1 sm:col-span-2">
                <div className="font-semibold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)]">
                  Featured Case Studies
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                  {footerCaseStudies.map((proj) => (
                    <li key={proj.id || proj.name}>
                      <Link
                        href={`/projects/${getProjectSlug(proj)}`}
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] rounded-md px-1"
                      >
                        <span className="truncate">
                          {proj.customTitle || proj.name}
                        </span>
                        <IconArrowRight className="w-3 h-3 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Monumental Wordmark + Pointer-Parallax & Click-to-Morph Organic Accent */}
          <div className="m3-footer-wordmark-wrap pt-4 border-t border-[var(--md-sys-color-outline-variant)] flex items-end justify-between gap-4">
            <div className="m3-footer-wordmark text-[var(--md-sys-color-on-surface)] tracking-tight">
              <M3KineticText text="AKSHAY" />
            </div>
            <div
              style={{ "--m3-depth": "16px" }}
              className="m3-parallax-shape shrink-0 mb-1 sm:mb-3"
            >
              <button
                type="button"
                onClick={() => setFooterShapeIdx((prev) => prev + 1)}
                aria-label={`Morph footer accent shape: ${footerAccentShape.label}`}
                className="m3-morph-squircle min-h-[44px] min-w-[44px] p-1 inline-flex items-center justify-center cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)]"
              >
                <OrganicShapeBadge
                  shape="softburst"
                  spin
                  className="w-12 h-12 sm:w-20 sm:h-20"
                  fillClass="fill-[var(--md-sys-color-tertiary-container)]"
                >
                  <OrganicShapeBadge
                    shape={footerAccentShape.id}
                    className="w-6 h-6 sm:w-10 sm:h-10"
                    fillClass="fill-[var(--md-sys-color-primary)]"
                  />
                </OrganicShapeBadge>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
