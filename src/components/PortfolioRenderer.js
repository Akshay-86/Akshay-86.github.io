"use client";

import React, { useState, useEffect, useCallback } from "react";
import TerminalUI from "./ui/TerminalUI";
import CyberUI from "./ui/CyberUI";
import GlassUI from "./ui/GlassUI";
import MinimalUI from "./ui/MinimalUI";
import BentoUI from "./ui/BentoUI";
import Material3UI from "./ui/Material3UI";
import BootSequence from "./BootSequence";
import { ThemeProvider, VALID_STYLES, useTheme } from "./ThemeProvider";
import { IconClose, IconTerminal } from "./ui/Icons";
import {
  fetchProjects as fbFetchProjects,
  addProject as fbAddProject,
  updateProject as fbUpdateProject,
  deleteProject as fbDeleteProject,
  getAdminHash,
  setAdminHash,
} from "../lib/firebase";
import { PROJECT_METADATA_OVERRIDES } from "@/data/portfolioData";
import { getProjectSlug } from "@/lib/projectHelpers";

const BOOT_BANNER_THEMES = {
  material3: {
    container:
      "rounded-full bg-[var(--md-sys-color-inverse-surface,#1e293b)] text-[var(--md-sys-color-inverse-on-surface,#f8fafc)] border border-[var(--md-sys-color-outline-variant,rgba(255,255,255,0.12))] shadow-xl font-(family-name:--md-sys-typescale-plain)",
    icon: "text-[var(--md-sys-color-inverse-primary,#93c5fd)]",
    code: "bg-white/15 px-1.5 py-0.5 rounded-md text-[11px] font-mono",
    close: "text-current/70 hover:text-current hover:bg-white/10 rounded-full",
  },
  minimal: {
    container:
      "rounded-full bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 shadow-lg",
    icon: "text-slate-600 dark:text-neutral-300",
    code: "bg-slate-100 dark:bg-neutral-800 text-slate-900 dark:text-white px-1.5 py-0.5 rounded text-[11px] font-mono",
    close:
      "text-slate-400 hover:text-slate-900 dark:text-neutral-500 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full",
  },
  bento: {
    container:
      "rounded-2xl bg-white/95 dark:bg-[#141414]/95 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 shadow-xl",
    icon: "text-indigo-500 dark:text-indigo-400",
    code: "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded-md text-[11px] font-mono",
    close:
      "text-slate-400 hover:text-slate-900 dark:text-neutral-500 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl",
  },
  glass: {
    container:
      "rounded-full bg-white/75 dark:bg-slate-900/65 backdrop-blur-2xl border border-white/80 dark:border-white/15 text-slate-900 dark:text-white shadow-2xl",
    icon: "text-blue-600 dark:text-cyan-400",
    code: "bg-slate-900/10 dark:bg-white/15 px-1.5 py-0.5 rounded-full text-[11px] font-mono",
    close:
      "text-slate-500 hover:text-slate-900 dark:text-white/70 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/10 rounded-full",
  },
  cyber: {
    container:
      "rounded-none bg-cyan-50/95 dark:bg-[#050510]/95 backdrop-blur-md border border-cyan-500 dark:border-[#00f0ff]/60 text-cyan-950 dark:text-[#00f0ff] font-mono shadow-[0_0_24px_rgba(0,240,255,0.2)]",
    icon: "text-cyan-700 dark:text-[#00f0ff]",
    code: "bg-cyan-200/70 dark:bg-cyan-950/80 border border-cyan-400/50 dark:border-[#00f0ff]/40 px-1.5 py-0.5 rounded-none text-[11px] font-mono",
    close:
      "text-cyan-700 hover:text-cyan-950 dark:text-[#00f0ff]/70 dark:hover:text-[#00f0ff] hover:bg-cyan-200/50 dark:hover:bg-[#00f0ff]/10 rounded-none",
  },
  terminal: {
    container:
      "rounded-lg bg-slate-900/95 dark:bg-[#080d08]/95 backdrop-blur-md border border-emerald-500/50 text-emerald-100 dark:text-emerald-300 font-mono shadow-2xl",
    icon: "text-emerald-400",
    code: "bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded text-[11px] font-mono",
    close:
      "text-emerald-300/70 hover:text-emerald-200 hover:bg-emerald-500/15 rounded",
  },
};

function PortfolioRendererInner({ publicProjects, privateProjects }) {
  const theme = useTheme();
  const currentStyle = theme.currentStyle;
  const setCurrentStyle = theme.setCurrentStyle;
  const themeMode = theme.themeMode;
  const setThemeMode = theme.setThemeMode;
  const validStyles = theme.validStyles || VALID_STYLES;
  const contextSetBootPref = theme.setBootPref;

  const [booting, setBooting] = useState(() => {
    if (!theme.mounted || typeof window === "undefined") return true;
    const bootPref = localStorage.getItem("portfolio-boot");
    const hasVisited = localStorage.getItem("hasVisited");
    if (bootPref === "always") return true;
    if (bootPref === "disabled") return false;
    if (hasVisited) return false;
    return true;
  });
  const [firebaseProjects, setFirebaseProjects] = useState([]);
  const [showBootBanner, setShowBootBanner] = useState(false);
  const [bannerDismissing, setBannerDismissing] = useState(false);
  const [livePublicProjects, setLivePublicProjects] = useState(publicProjects || []);

  // Load Firebase projects on mount
  useEffect(() => {
    fbFetchProjects().then((projects) => {
      setFirebaseProjects(
        (projects || []).map((project) => ({
          ...project,
          slug: project.slug || getProjectSlug(project),
        }))
      );
    });
  }, []);

  // Live client-side fetch of GitHub public repos on mount for instant real-time updates
  useEffect(() => {
    async function fetchLiveGitHubRepos() {
      try {
        const res = await fetch(
          "https://api.github.com/users/Akshay-86/repos?sort=updated&per_page=100"
        );
        if (res.ok) {
          const fetchedRepos = await res.json();
          const initialMap = new Map(
            (publicProjects || []).map((p) => [p.id || p.name, p])
          );

          const merged = await Promise.all(
            fetchedRepos.map(async (repo) => {
              const existing = initialMap.get(repo.id) || initialMap.get(repo.name);
              const meta = PROJECT_METADATA_OVERRIDES[repo.name];
              const activeRelease = existing?.latestRelease || meta?.defaultRelease || null;
              const enrichedBase = {
                slug: existing?.slug || getProjectSlug(repo),
                customTitle: meta?.customTitle || existing?.customTitle,
                badge: meta?.badge || existing?.badge,
                category: meta?.category || existing?.category || "other",
                summary: meta?.summary || existing?.summary,
                techStack: meta?.techStack || existing?.techStack,
                accent: meta?.accent || existing?.accent,
                featured: meta?.featured !== undefined ? meta.featured : existing?.featured || false,
                latestRelease: activeRelease,
                version: existing?.version || activeRelease?.version || null,
                previews: existing?.previews,
              };

              const isUnchanged =
                existing &&
                existing.recentCommits &&
                existing.recentCommits.length > 0 &&
                existing.pushed_at === repo.pushed_at;
              if (isUnchanged) {
                return {
                  ...repo,
                  ...enrichedBase,
                  recentCommits: existing.recentCommits,
                };
              }
              try {
                const isFork = repo.fork;
                const perPage = isFork ? 20 : 4;
                const commitsRes = await fetch(
                  `https://api.github.com/repos/${repo.owner?.login || "Akshay-86"}/${repo.name}/commits?per_page=${perPage}`
                );
                if (commitsRes.ok) {
                  const commits = await commitsRes.json();
                  if (isFork) {
                    const userCommits = (commits || []).filter(
                      (c) =>
                        c.author?.login?.toLowerCase() === "akshay-86" ||
                        c.committer?.login?.toLowerCase() === "akshay-86"
                    );
                    return {
                      ...repo,
                      ...enrichedBase,
                      recentCommits: userCommits.slice(0, 4),
                    };
                  }
                  return {
                    ...repo,
                    ...enrichedBase,
                    recentCommits: commits,
                  };
                }
              } catch {
                // Silently ignore commit fetch failures for individual repos
              }
              return {
                ...repo,
                ...enrichedBase,
                recentCommits: existing?.recentCommits || [],
              };
            })
          );

          setLivePublicProjects(merged);
        }
      } catch (err) {
        console.warn(
          "Client-side GitHub revalidation skipped (using pre-rendered repos).",
          err
        );
      }
    }

    fetchLiveGitHubRepos();
  }, [publicProjects]);

  useEffect(() => {
    const bootPref = localStorage.getItem("portfolio-boot");
    const hasVisited = localStorage.getItem("hasVisited");
    const bannerDismissed = localStorage.getItem("portfolio-boot-banner-dismissed");

    if (bootPref === "always") {
      setBooting(true);
      setShowBootBanner(false);
    } else if (bootPref === "once") {
      if (hasVisited) {
        setBooting(false);
        setShowBootBanner(false);
      } else {
        setBooting(true);
      }
    } else if (bootPref === "disabled") {
      setBooting(false);
      setShowBootBanner(!bannerDismissed);
    } else {
      if (hasVisited) {
        setBooting(false);
        setShowBootBanner(!bannerDismissed);
      }
    }
    localStorage.setItem("hasVisited", "true");
  }, []);

  const dismissBanner = () => {
    setBannerDismissing(true);
    setTimeout(() => {
      setShowBootBanner(false);
      setBannerDismissing(false);
      localStorage.setItem("portfolio-boot-banner-dismissed", "true");
    }, 400);
  };

  // Firebase-backed project operations
  const addLocalProject = async (project) => {
    const docId = await fbAddProject(project);
    const newProject = {
      id: docId,
      slug: getProjectSlug({ id: docId, name: project.name }),
      name: project.name,
      description: project.description || "",
      language: project.language || "Unknown",
      stargazers_count: parseInt(project.stars, 10) || 0,
      html_url: project.url || "",
      private: false,
      isLocal: true,
      localTag: project.tag || "local",
      startTime: project.startTime || "",
      endTime: project.endTime || "Ongoing",
      recentCommits: [],
    };
    setFirebaseProjects((prev) => [...prev, newProject]);
    return docId;
  };

  const editLocalProject = async (docId, updates) => {
    await fbUpdateProject(docId, updates);
    setFirebaseProjects((prev) =>
      prev.map((p) => (p.id === docId ? { ...p, ...updates } : p))
    );
  };

  const deleteLocalProject = async (docId) => {
    await fbDeleteProject(docId);
    setFirebaseProjects((prev) => prev.filter((p) => p.id !== docId));
  };

  const setBootPref = useCallback(
    (pref) => {
      contextSetBootPref?.(pref);
      if (typeof window !== "undefined") {
        localStorage.setItem("portfolio-boot", pref);
        if (pref === "disabled") {
          setShowBootBanner(true);
          localStorage.removeItem("portfolio-boot-banner-dismissed");
        } else {
          setShowBootBanner(false);
        }
      }
    },
    [contextSetBootPref]
  );

  const allPublic = [...(livePublicProjects || []), ...firebaseProjects];

  const controls = {
    themeMode,
    setThemeMode,
    currentStyle,
    setCurrentStyle,
    style: currentStyle,
    setStyle: setCurrentStyle,
    changeStyle: setCurrentStyle,
    validStyles,
    addLocalProject,
    editLocalProject,
    deleteLocalProject,
    getAdminHash,
    setAdminHash,
    setBootPref,
    showBootBanner,
    setShowBootBanner,
    firebaseProjects,
  };

  const renderUI = () => {
    switch (currentStyle) {
      case "terminal":
        return (
          <TerminalUI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
      case "cyber":
        return (
          <CyberUI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
      case "glass":
        return (
          <GlassUI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
      case "bento":
        return (
          <BentoUI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
      case "minimal":
        return (
          <MinimalUI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
      case "material3":
      default:
        return (
          <Material3UI
            publicProjects={allPublic}
            privateProjects={privateProjects}
            controls={controls}
          />
        );
    }
  };

  if (booting) return <BootSequence onComplete={() => setBooting(false)} />;

  const bannerTheme =
    BOOT_BANNER_THEMES[currentStyle] || BOOT_BANNER_THEMES.material3;

  return (
    <>
      {showBootBanner && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] text-center py-2 px-4 sm:px-5 text-xs font-medium flex items-center justify-center gap-2.5 max-w-[90vw] ${bannerTheme.container} ${
            bannerDismissing
              ? "animate-[slideUp_0.4s_ease-in_forwards]"
              : "animate-[slideDown_0.4s_ease-out]"
          }`}
        >
          <IconTerminal className={`w-3.5 h-3.5 shrink-0 ${bannerTheme.icon}`} />
          <span>
            Boot sequence disabled. Type{" "}
            <code className={bannerTheme.code}>enable boot</code> in Terminal to
            restore.
          </span>
          <button
            onClick={dismissBanner}
            aria-label="Dismiss banner"
            className={`p-1 transition-colors cursor-pointer shrink-0 ml-1 ${bannerTheme.close}`}
          >
            <IconClose className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      {renderUI()}
    </>
  );
}

export default function PortfolioRenderer({ publicProjects, privateProjects }) {
  const theme = useTheme();

  if (!theme._hasProvider) {
    return (
      <ThemeProvider>
        <PortfolioRendererInner
          publicProjects={publicProjects}
          privateProjects={privateProjects}
        />
      </ThemeProvider>
    );
  }

  return (
    <PortfolioRendererInner
      publicProjects={publicProjects}
      privateProjects={privateProjects}
    />
  );
}
