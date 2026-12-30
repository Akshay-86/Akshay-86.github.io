"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTheme } from "../ThemeProvider";
import GitHubHeatmap from "../ui/GitHubHeatmap";
import {
  IconActivity,
  IconAndroid,
  IconArrowRight,
  IconBox,
  IconDownload,
  IconExternal,
  IconGithub,
  IconInstagram,
  IconLayers,
  IconLinkedin,
  IconMail,
  IconMoon,
  IconStar,
  IconSun,
  IconTerminal,
} from "../ui/Icons";
import {
  ABOUT_THEMED_CONTENT,
  ACHIEVEMENTS_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  SKILLS_DATA,
} from "@/data/portfolioData";
import {
  M3_ORGANIC_SHAPES,
  M3_SHAPE_CYCLE,
  applyM3Seed,
  clearM3Seed,
  getM3CycledShape,
} from "@/lib/m3Theme";

const STYLE_LABELS = {
  material3: "Material 3",
  minimal: "Minimal",
  bento: "Bento",
  glass: "Glass",
  cyber: "Cyber",
  terminal: "Terminal",
};

const ABOUT_THEMES = {
  material3: {
    page: "min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] font-(family-name:--md-sys-typescale-plain) transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-[var(--md-sys-color-surface)]/90 backdrop-blur-xl border-b border-[var(--md-sys-color-outline-variant)]",
    navLink:
      "m3-morph-squircle m3-state-layer inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--md-sys-color-on-surface)] bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] border border-[var(--md-sys-color-outline-variant)]",
    navActive:
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]",
    modeBtn:
      "w-10 h-10 m3-morph-squircle m3-state-layer inline-flex items-center justify-center bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-primary-container)] hover:text-[var(--md-sys-color-on-primary-container)] border border-[var(--md-sys-color-outline-variant)] cursor-pointer",
    select:
      "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] rounded-full px-3.5 py-2 text-xs font-semibold outline-none cursor-pointer focus:ring-2 focus:ring-[var(--md-sys-color-primary)]",
    heroCard:
      "rounded-[32px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-6 sm:p-10",
    card: "m3-bento-card p-6 sm:p-8",
    subCard:
      "rounded-[22px] p-5 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]",
    eyebrow:
      "text-xs font-semibold uppercase tracking-[0.16em] text-[var(--md-sys-color-primary)]",
    h1: "m3-display-large text-[var(--md-sys-color-on-surface)]",
    h2: "m3-headline-medium text-[var(--md-sys-color-on-surface)]",
    muted: "text-[var(--md-sys-color-on-surface-variant)]",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
    toolPill:
      "px-3 py-1 rounded-full text-xs font-medium bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]",
    primaryCta:
      "m3-morph-squircle m3-state-layer inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-sm",
    secondaryCta:
      "m3-morph-squircle m3-state-layer inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]",
  },
  minimal: {
    page: "min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-neutral-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-slate-50/85 dark:bg-[#030712]/85 backdrop-blur-xl border-b border-slate-200 dark:border-neutral-800",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold text-slate-900 dark:text-white bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 hover:border-slate-400 dark:hover:border-neutral-600 transition-colors",
    navActive:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-black",
    modeBtn:
      "w-8 h-8 rounded-md inline-flex items-center justify-center border border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a] text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#0a0a0a] text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-800 rounded-md px-2.5 py-1.5 text-[11px] uppercase tracking-wider font-semibold outline-none cursor-pointer",
    heroCard:
      "rounded-xl bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 p-6 sm:p-10",
    card: "rounded-xl bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8",
    subCard:
      "rounded-lg p-5 bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800",
    eyebrow:
      "text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-neutral-400",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white",
    muted: "text-slate-600 dark:text-neutral-400",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 dark:bg-neutral-900 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    toolPill:
      "px-2.5 py-1 rounded-md text-xs font-mono bg-white dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-xs sm:text-sm font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-xs sm:text-sm font-semibold border border-slate-300 dark:border-neutral-700 text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors",
  },
  bento: {
    page: "min-h-screen bg-slate-100 dark:bg-[#080808] text-slate-900 dark:text-neutral-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-slate-100/85 dark:bg-[#080808]/85 backdrop-blur-xl border-b border-slate-200 dark:border-neutral-800",
    navLink:
      "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors shadow-xs",
    navActive:
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white",
    modeBtn:
      "w-9 h-9 rounded-xl inline-flex items-center justify-center bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#141414] text-slate-800 dark:text-neutral-100 border border-slate-200 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs font-bold outline-none cursor-pointer",
    heroCard:
      "rounded-[2rem] bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-10 shadow-sm",
    card: "rounded-[2rem] bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8 shadow-sm",
    subCard:
      "rounded-2xl p-5 bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-neutral-800",
    eyebrow:
      "text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white",
    muted: "text-slate-600 dark:text-neutral-400",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60",
    toolPill:
      "px-3 py-1 rounded-xl text-xs font-bold bg-white dark:bg-[#222] text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-700",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white border border-slate-200 dark:border-neutral-700 transition-colors",
  },
  glass: {
    page: "min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50/70 to-emerald-50/60 dark:from-[#050814] dark:via-[#0b1120] dark:to-[#07151a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-white/60 dark:bg-[#0b1120]/65 backdrop-blur-2xl border-b border-white/75 dark:border-white/15",
    navLink:
      "inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-900 dark:text-white bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md transition-all",
    navActive:
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm",
    modeBtn:
      "w-9 h-9 rounded-full inline-flex items-center justify-center bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md transition-all cursor-pointer",
    select:
      "bg-white/75 dark:bg-slate-900/75 text-slate-900 dark:text-white border border-white/80 dark:border-white/15 rounded-full px-3.5 py-1.5 text-xs font-semibold outline-none cursor-pointer backdrop-blur-md",
    heroCard:
      "rounded-[2.5rem] bg-white/60 dark:bg-white/[0.07] backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 sm:p-10 shadow-xl",
    card: "rounded-[2.25rem] bg-white/55 dark:bg-white/[0.06] backdrop-blur-2xl border border-white/75 dark:border-white/15 p-6 sm:p-8 shadow-lg",
    subCard:
      "rounded-3xl p-5 bg-white/55 dark:bg-white/[0.05] border border-white/75 dark:border-white/10 backdrop-blur-md",
    eyebrow:
      "text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white",
    muted: "text-slate-700 dark:text-slate-300",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border border-emerald-500/25",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-900 dark:text-blue-200 border border-blue-500/25",
    toolPill:
      "px-3 py-1 rounded-full text-xs font-medium bg-white/70 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-white/80 dark:border-white/15",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md transition-all",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-900 dark:text-white border border-white/80 dark:border-white/15 backdrop-blur-md transition-all",
  },
  cyber: {
    page: "min-h-screen bg-cyan-50/40 dark:bg-[#050510] text-cyan-950 dark:text-cyan-100 font-mono bg-[linear-gradient(to_right,rgba(6,182,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(0,240,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.045)_1px,transparent_1px)] bg-[size:2.25rem_2.25rem] transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-white/90 dark:bg-[#050510]/90 backdrop-blur-md border-b border-cyan-400 dark:border-[#00f0ff]/40",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 bg-cyan-50 dark:bg-cyan-950/40 hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors",
    navActive:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-black uppercase tracking-wider bg-cyan-700 text-white dark:bg-[#00f0ff] dark:text-black",
    modeBtn:
      "w-8 h-8 rounded-none inline-flex items-center justify-center border border-cyan-500 dark:border-[#00f0ff]/50 text-cyan-900 dark:text-[#00f0ff] hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#070b18] text-cyan-950 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 rounded-none px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider outline-none cursor-pointer",
    heroCard:
      "rounded-none bg-white/95 dark:bg-[#070b18]/95 border border-cyan-500 dark:border-[#00f0ff]/55 p-6 sm:p-10 shadow-[0_0_32px_rgba(0,240,255,0.12)]",
    card: "rounded-none bg-white/95 dark:bg-[#070b18]/90 border border-cyan-400 dark:border-[#00f0ff]/40 p-6 sm:p-8 shadow-[0_0_24px_rgba(6,182,212,0.08)]",
    subCard:
      "rounded-none p-5 bg-cyan-50/60 dark:bg-black/50 border border-cyan-300 dark:border-cyan-500/35",
    eyebrow:
      "text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-[#00f0ff]",
    h1: "text-2xl sm:text-4xl font-black uppercase tracking-wide text-cyan-950 dark:text-[#00f0ff]",
    h2: "text-base sm:text-lg font-black uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff]",
    muted: "text-cyan-800 dark:text-cyan-300/85",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-xs font-bold uppercase tracking-wider bg-cyan-100 text-cyan-950 border border-cyan-500 dark:bg-[#00f0ff]/15 dark:text-[#00f0ff] dark:border-[#00f0ff]/50",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-900 border border-blue-400 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-500/40",
    toolPill:
      "px-2.5 py-1 rounded-none text-xs font-bold uppercase tracking-wider bg-white dark:bg-black/60 text-cyan-900 dark:text-cyan-200 border border-cyan-400/70 dark:border-cyan-500/40",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none text-xs sm:text-sm font-black uppercase tracking-wider bg-cyan-700 hover:bg-cyan-600 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black border border-cyan-600 dark:border-[#00f0ff] transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-none text-xs sm:text-sm font-bold uppercase tracking-wider bg-white dark:bg-black/60 text-cyan-900 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors",
  },
  terminal: {
    page: "min-h-screen bg-green-50/60 dark:bg-[#050a07] text-green-950 dark:text-green-200 font-mono transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-green-50/95 dark:bg-[#050a07]/95 backdrop-blur-md border-b border-green-700/30 dark:border-green-500/30",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-bold text-green-950 dark:text-[#00ff00] bg-green-700/10 dark:bg-green-500/15 border border-green-700/40 dark:border-green-500/40 hover:bg-green-700/20 dark:hover:bg-green-500/25 transition-colors",
    navActive:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold bg-green-800 text-white dark:bg-[#00ff00] dark:text-black",
    modeBtn:
      "w-8 h-8 rounded-sm inline-flex items-center justify-center border border-green-700/40 dark:border-green-500/40 text-green-900 dark:text-[#00ff00] hover:bg-green-700/15 dark:hover:bg-green-500/20 transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#08100b] text-green-950 dark:text-[#00ff00] border border-green-700/40 dark:border-green-500/40 rounded-sm px-2.5 py-1.5 text-xs font-bold outline-none cursor-pointer",
    heroCard:
      "rounded-md bg-white/90 dark:bg-[#08100b] border border-green-700/40 dark:border-green-500/40 p-6 sm:p-10",
    card: "rounded-md bg-white/85 dark:bg-[#08100b] border border-green-700/30 dark:border-green-500/30 p-6 sm:p-8",
    subCard:
      "rounded-sm p-5 bg-green-900/[0.04] dark:bg-[#0b1610] border border-green-700/25 dark:border-green-500/25",
    eyebrow: "text-xs font-bold text-green-700 dark:text-[#00ff00]",
    h1: "text-2xl sm:text-4xl font-bold tracking-tight text-green-950 dark:text-[#00ff00]",
    h2: "text-base sm:text-lg font-bold text-green-950 dark:text-[#00ff00]",
    muted: "text-green-900/80 dark:text-green-400/85",
    pillPrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-xs font-bold bg-green-700/15 text-green-950 dark:bg-green-500/20 dark:text-[#00ff00] border border-green-700/40 dark:border-green-500/40",
    pillSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-xs font-semibold bg-green-900/5 dark:bg-green-950/60 text-green-900 dark:text-green-300 border border-green-700/30 dark:border-green-500/30",
    toolPill:
      "px-2.5 py-1 rounded-sm text-xs bg-white dark:bg-[#08100b] text-green-900 dark:text-green-300 border border-green-700/30 dark:border-green-500/30",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-xs sm:text-sm font-bold bg-green-800 hover:bg-green-700 dark:bg-[#00ff00] dark:hover:bg-green-400 text-white dark:text-black transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm text-xs sm:text-sm font-bold border border-green-700/40 dark:border-green-500/40 text-green-950 dark:text-[#00ff00] hover:bg-green-700/10 dark:hover:bg-green-500/15 transition-colors",
  },
};

function IconArrowLeft({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function IconShield({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconCpu({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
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

function renderSkillIcon(iconKey) {
  switch (iconKey) {
    case "mobile":
      return <IconAndroid className="w-4 h-4 shrink-0" />;
    case "systems":
      return <IconCpu className="w-4 h-4 shrink-0" />;
    case "cloud":
      return <IconShield className="w-4 h-4 shrink-0" />;
    default:
      return <IconTerminal className="w-4 h-4 shrink-0" />;
  }
}

function renderAchievementIcon(iconKey) {
  switch (iconKey) {
    case "linux":
      return <IconTerminal className="w-4 h-4 shrink-0" />;
    case "media":
      return <IconActivity className="w-4 h-4 shrink-0" />;
    case "security":
      return <IconShield className="w-4 h-4 shrink-0" />;
    default:
      return <IconCpu className="w-4 h-4 shrink-0" />;
  }
}

function ThemedAboutNarrative({ activeStyle, t }) {
  const [m3Tab, setM3Tab] = useState("pillars");
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [shapeStep, setShapeStep] = useState(0);
  const [activeGlassLens, setActiveGlassLens] = useState("story");

  if (activeStyle === "material3") {
    const m3 = ABOUT_THEMED_CONTENT.material3;
    const activePillar = m3.pillars[activePillarIdx] || m3.pillars[0];

    return (
      <section className={t.card}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className={t.eyebrow}>Story & Architecture</span>
            <h2 className={`mt-1 ${t.h2}`}>{m3.headline}</h2>
          </div>

          <div role="tablist" aria-label="About viewpoint" className="m3-connected-group p-1 rounded-full bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] self-start">
            <button
              type="button"
              role="tab"
              aria-selected={m3Tab === "pillars"}
              data-selected={m3Tab === "pillars"}
              onClick={() => setM3Tab("pillars")}
              className={`m3-connected-item min-h-[40px] px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                m3Tab === "pillars"
                  ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]"
                  : "text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]"
              }`}
            >
              Story & Pillars
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={m3Tab === "manifesto"}
              data-selected={m3Tab === "manifesto"}
              onClick={() => setM3Tab("manifesto")}
              className={`m3-connected-item min-h-[40px] px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                m3Tab === "manifesto"
                  ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]"
                  : "text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]"
              }`}
            >
              Systems Manifesto
            </button>
          </div>
        </div>

        <p className={`text-sm sm:text-base leading-relaxed max-w-3xl mb-6 ${t.muted}`}>
          {m3.subhead}
        </p>

        {m3Tab === "pillars" ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {m3.pillars.map((pillar, idx) => {
                const isSelected = idx === activePillarIdx;
                const cycledShape = isSelected
                  ? getM3CycledShape(
                      Math.max(0, M3_SHAPE_CYCLE.indexOf(pillar.shape)) + shapeStep
                    )
                  : M3_ORGANIC_SHAPES[pillar.shape] || M3_ORGANIC_SHAPES.clover;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => {
                      setActivePillarIdx(idx);
                      setShapeStep((s) => s + 1);
                    }}
                    className={`text-left p-5 rounded-[24px] border transition-all duration-300 cursor-pointer focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
                      isSelected
                        ? "bg-[var(--md-sys-color-primary-container)]/35 border-[var(--md-sys-color-primary)]"
                        : "bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)] hover:border-[var(--md-sys-color-primary)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={t.pillSecondary}>{pillar.tag}</span>
                      <svg
                        viewBox={cycledShape.viewBox}
                        aria-hidden="true"
                        className={`w-9 h-9 shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? "fill-[var(--md-sys-color-primary)] scale-110"
                            : "fill-[var(--md-sys-color-secondary-container)]"
                        }`}
                      >
                        <path d={cycledShape.path} />
                      </svg>
                    </div>
                    <h3 className="text-base font-bold">{pillar.title}</h3>
                    <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${t.muted}`}>
                      {pillar.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            <blockquote className="rounded-[24px] p-5 sm:p-6 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] flex items-start gap-4">
              <svg
                viewBox={M3_ORGANIC_SHAPES.clover.viewBox}
                aria-hidden="true"
                className="w-8 h-8 shrink-0 fill-[var(--md-sys-color-tertiary-container)] mt-0.5"
              >
                <path d={M3_ORGANIC_SHAPES.clover.path} />
              </svg>
              <div>
                <p className="text-sm sm:text-base font-semibold italic leading-relaxed">
                  "{m3.quote}"
                </p>
                <span className={`block mt-1.5 text-xs ${t.muted}`}>
                  Active Pillar: {activePillar.title} — tap cards to morph shapes
                </span>
              </div>
            </blockquote>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={t.subCard}>
              <span className={t.pillPrimary}>Today — Native Android Craft</span>
              <p className={`mt-3 text-sm leading-relaxed ${t.muted}`}>
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>
              <p className={`mt-2.5 text-xs ${t.muted}`}>
                <strong>Undergraduate:</strong> {PERSONAL_INFO.college}
              </p>
            </div>
            <div className={t.subCard}>
              <span className={t.pillSecondary}>Tomorrow — Linux Kernel Horizon</span>
              <p className={`mt-3 text-sm leading-relaxed ${t.muted}`}>
                {PERSONAL_INFO.aboutParagraphs[1]}
              </p>
              <p className={`mt-2.5 text-xs ${t.muted}`}>
                <strong>Diploma:</strong> {PERSONAL_INFO.diplomaCollege}
              </p>
            </div>
          </div>
        )}
      </section>
    );
  }

  if (activeStyle === "minimal") {
    const min = ABOUT_THEMED_CONTENT.minimal;
    return (
      <section className={t.card}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className={t.eyebrow}>Editorial Biography</span>
              <p className="mt-3 text-lg sm:text-xl font-bold tracking-tight leading-snug">
                {min.essayLead}
              </p>
            </div>

            <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${t.muted}`}>
              {min.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-neutral-800 space-y-2.5">
              <p className={t.eyebrow}>Margin Footnotes</p>
              {min.footnotes.map((fn) => (
                <p key={fn.num} className={`text-xs leading-relaxed ${t.muted}`}>
                  <span className="font-mono font-bold mr-2">[{fn.num}]</span>
                  {fn.text}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className={t.subCard}>
              <p className={`${t.eyebrow} mb-3`}>Curriculum Vitae Index</p>
              <dl className="divide-y divide-slate-200 dark:divide-neutral-800">
                {min.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.muted}`}>
                      {fact.label}
                    </dt>
                    <dd className="font-semibold text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    );
  }

  if (activeStyle === "bento") {
    const { education, stackFocus, engineeringRule, northStar } =
      ABOUT_THEMED_CONTENT.bento.tiles;

    return (
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className={`md:col-span-6 bento-tilt-card ${t.card}`}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className={t.pillSecondary}>{education.label}</span>
            <span className={`text-xs font-mono font-bold ${t.muted}`}>
              {education.meta}
            </span>
          </div>
          <h2 className={t.h2}>{education.title}</h2>
          <p className={`mt-2.5 text-sm leading-relaxed ${t.muted}`}>
            {education.summary}
          </p>
        </div>

        <div className={`md:col-span-6 bento-tilt-card ${t.card}`}>
          <span className={t.pillPrimary}>{stackFocus.label}</span>
          <h2 className={`mt-3 ${t.h2}`}>{stackFocus.title}</h2>
          <p className={`mt-2.5 text-sm leading-relaxed ${t.muted}`}>
            {stackFocus.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {stackFocus.tags.map((tag) => (
              <span key={tag} className={t.toolPill}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={`md:col-span-5 bento-tilt-card ${t.card}`}>
          <span className={t.pillSecondary}>{engineeringRule.label}</span>
          <h2 className={`mt-3 ${t.h2}`}>{engineeringRule.title}</h2>
          <p className={`mt-2.5 text-sm leading-relaxed ${t.muted}`}>
            {engineeringRule.summary}
          </p>
          <p className={`mt-3 text-xs font-mono font-semibold ${t.muted}`}>
            {engineeringRule.meta}
          </p>
        </div>

        <div className={`md:col-span-7 bento-tilt-card ${t.card}`}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className={t.pillPrimary}>{northStar.label}</span>
            <span className={`text-xs font-mono font-bold ${t.muted}`}>
              {northStar.meta}
            </span>
          </div>
          <h2 className={t.h2}>{northStar.title}</h2>
          <p className={`mt-2.5 text-sm leading-relaxed ${t.muted}`}>
            {northStar.summary}
          </p>
        </div>
      </section>
    );
  }

  if (activeStyle === "glass") {
    const lenses = ABOUT_THEMED_CONTENT.glass.lenses;
    const currentLens =
      lenses.find((lens) => lens.id === activeGlassLens) || lenses[0];

    return (
      <section className={t.card}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className={t.eyebrow}>Focal Lenses</span>
            <h2 className={`mt-1 ${t.h2}`}>{currentLens.title}</h2>
          </div>

          <div
            role="tablist"
            aria-label="About focal lenses"
            className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white/55 dark:bg-white/[0.06] border border-white/75 dark:border-white/15 backdrop-blur-md self-start"
          >
            {lenses.map((lens) => {
              const selected = lens.id === currentLens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGlassLens(lens.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                      : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {lens.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={t.subCard}>
          <p className={`text-sm sm:text-base leading-relaxed ${t.muted}`}>
            {currentLens.body}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {currentLens.highlights.map((item) => (
              <span key={item} className={t.toolPill}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeStyle === "cyber") {
    const cyber = ABOUT_THEMED_CONTENT.cyber;
    return (
      <section className={t.card}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-cyan-300 dark:border-[#00f0ff]/30">
          <span className={t.eyebrow}>// /ETC/PROFILE :: KERNEL_SPEC</span>
          <span className={t.pillPrimary}>STATUS: ONLINE</span>
        </div>

        <p className="text-xs sm:text-sm font-bold mb-5 text-cyan-900 dark:text-[#00f0ff]">
          &gt; {cyber.uname}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className={`lg:col-span-7 ${t.subCard}`}>
            <p className={`${t.eyebrow} mb-3`}>// SYS_TABLE</p>
            <dl className="divide-y divide-cyan-200 dark:divide-cyan-500/20">
              {cyber.kernelSpecs.map((spec) => (
                <div
                  key={spec.key}
                  className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs"
                >
                  <dt className="font-bold text-cyan-700 dark:text-[#00f0ff]">
                    {spec.key}
                  </dt>
                  <dd className={t.muted}>{spec.val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`lg:col-span-5 ${t.subCard}`}>
            <p className={`${t.eyebrow} mb-3`}>// DIRECTIVES</p>
            <ol className="space-y-2.5 text-xs leading-relaxed">
              {cyber.directives.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-cyan-700 dark:text-[#00f0ff] shrink-0">
                    [0{idx + 1}]
                  </span>
                  <span className={t.muted}>{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  // Terminal TTY dossier
  return (
    <section className={t.card}>
      <div className="space-y-5 text-xs sm:text-sm">
        <div>
          <p className="font-bold text-green-800 dark:text-[#00ff00]">
            akshay@archlinux:~$ cat /etc/akshay.conf
          </p>
          <div className={`mt-2 ${t.subCard} space-y-1 font-mono`}>
            <p>FULL_NAME="{PERSONAL_INFO.fullName}"</p>
            <p>HANDLE="{PERSONAL_INFO.handle}"</p>
            <p>COLLEGE="{PERSONAL_INFO.college}"</p>
            <p>DIPLOMA="{PERSONAL_INFO.diplomaCollege} (2023-2026)"</p>
            <p>INTERNSHIP="Bhairav Robotics, Kakinada (2026)"</p>
            <p>OBJECTIVE="Accepted patch in mainline Linux kernel"</p>
          </div>
        </div>

        <div>
          <p className="font-bold text-green-800 dark:text-[#00ff00]">
            akshay@archlinux:~$ cat ~/manifesto.txt
          </p>
          <div className={`mt-2 ${t.subCard} space-y-3 leading-relaxed ${t.muted}`}>
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPageClient({ allProjects = [] }) {
  const {
    currentStyle,
    setCurrentStyle,
    themeMode,
    setThemeMode,
    validStyles,
  } = useTheme();

  useEffect(() => {
    if (currentStyle === "material3") {
      applyM3Seed("indigo");
    } else {
      clearM3Seed();
    }
    return () => {
      clearM3Seed();
    };
  }, [currentStyle]);

  const activeStyle = ABOUT_THEMES[currentStyle] ? currentStyle : "material3";
  const t = ABOUT_THEMES[activeStyle];
  const isMaterial3 = activeStyle === "material3";
  const isCyber = activeStyle === "cyber";
  const isTerminal = activeStyle === "terminal";
  const isGlass = activeStyle === "glass";

  const stats = useMemo(() => {
    const totalStars = allProjects.reduce(
      (sum, p) => sum + (p.stargazers_count || 0),
      0
    );
    const apkCount = allProjects.filter(
      (p) => p.latestRelease?.hasApk || p.latestRelease?.primaryAsset?.isApk
    ).length;
    const featured = allProjects.filter((p) => p.featured).slice(0, 4);
    return {
      totalRepos: allProjects.length,
      totalStars,
      apkCount,
      featured,
    };
  }, [allProjects]);

  return (
    <div className={`relative overflow-x-clip ${t.page}`}>
      {isGlass && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-400/20 dark:bg-blue-600/15 blur-3xl" />
          <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-emerald-400/20 dark:bg-indigo-600/15 blur-3xl" />
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className={t.nav}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link href="/" className={t.navLink}>
              <IconArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Back to Portfolio</span>
            </Link>
            <span className={t.navActive}>About</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setThemeMode(themeMode === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color mode"
              title={
                themeMode === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className={t.modeBtn}
            >
              {themeMode === "dark" ? (
                <IconSun className="w-4 h-4" />
              ) : (
                <IconMoon className="w-4 h-4" />
              )}
            </button>

            <select
              value={activeStyle}
              onChange={(e) => setCurrentStyle(e.target.value)}
              aria-label="Select portfolio theme"
              className={t.select}
            >
              {validStyles.map((styleId) => (
                <option
                  key={styleId}
                  value={styleId}
                  className="bg-white text-slate-900 dark:bg-neutral-900 dark:text-neutral-100"
                >
                  {STYLE_LABELS[styleId] || styleId}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Hero Identity & Live Telemetry */}
        <section className={`relative ${t.heroCard}`}>
          {isMaterial3 && (
            <svg
              viewBox={M3_ORGANIC_SHAPES.softburst.viewBox}
              aria-hidden="true"
              className="hidden sm:block absolute -top-5 -right-5 w-20 h-20 fill-[var(--md-sys-color-primary-container)] opacity-80 pointer-events-none m3-ambient-spin"
            >
              <path d={M3_ORGANIC_SHAPES.softburst.path} />
            </svg>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={t.eyebrow}>
              {isCyber
                ? "// ENGINEER_DOSSIER"
                : isTerminal
                ? "$ whoami --verbose"
                : "Engineer Profile & Systems Manifesto"}
            </span>
            <span className={t.pillPrimary}>{PERSONAL_INFO.handle}</span>
            <span className={t.pillSecondary}>{PERSONAL_INFO.location}</span>
          </div>

          <h1 className={t.h1}>{PERSONAL_INFO.fullName}</h1>
          <p className={`mt-4 text-base sm:text-xl leading-relaxed max-w-3xl ${t.muted}`}>
            {PERSONAL_INFO.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {PERSONAL_INFO.roles.map((role) => (
              <span key={role} className={t.toolPill}>
                {role}
              </span>
            ))}
          </div>

          {/* Live Portfolio Stats */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className={t.subCard}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-75">
                <IconBox className="w-3.5 h-3.5" />
                <span>Repositories</span>
              </div>
              <p className="mt-1.5 text-2xl font-black m3-tabular tabular-nums">
                {stats.totalRepos}
              </p>
            </div>
            <div className={t.subCard}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-75">
                <IconStar className="w-3.5 h-3.5" />
                <span>GitHub Stars</span>
              </div>
              <p className="mt-1.5 text-2xl font-black m3-tabular tabular-nums">
                {stats.totalStars}
              </p>
            </div>
            <div className={t.subCard}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-75">
                <IconAndroid className="w-3.5 h-3.5" />
                <span>APK Releases</span>
              </div>
              <p className="mt-1.5 text-2xl font-black m3-tabular tabular-nums">
                {stats.apkCount}
              </p>
            </div>
            <div className={t.subCard}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-75">
                <IconLayers className="w-3.5 h-3.5" />
                <span>UI Engines</span>
              </div>
              <p className="mt-1.5 text-2xl font-black m3-tabular tabular-nums">
                {validStyles.length}
              </p>
            </div>
          </div>

          {/* Quick Case Study Links */}
          {stats.featured.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className={`text-xs font-semibold mr-1 ${t.muted}`}>
                Featured case studies:
              </span>
              {stats.featured.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className={t.pillSecondary}
                >
                  <span>{proj.customTitle || proj.name}</span>
                  <IconArrowRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Theme-Distinct Biographical Narrative & Manifesto */}
        <ThemedAboutNarrative activeStyle={activeStyle} t={t} />

        {/* Categorized Skills Matrix */}
        <section className={t.card}>
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <span className={t.eyebrow}>
                {isCyber
                  ? "// CAPABILITY_MATRIX"
                  : isTerminal
                  ? "$ env --skills"
                  : "Technical Matrix"}
              </span>
              <h2 className={`mt-1 ${t.h2}`}>Core Stack & Engineering Domains</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SKILLS_DATA.map((group) => (
              <div key={group.category} className={t.subCard}>
                <div className="flex items-center gap-2.5 mb-3">
                  {renderSkillIcon(group.icon)}
                  <h3 className="text-sm sm:text-base font-bold">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span key={tool} className={t.toolPill}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline & Achievements Benchmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Experience Timeline */}
          <section className={t.card}>
            <div className="mb-5">
              <span className={t.eyebrow}>
                {isCyber
                  ? "// ACADEMIC_&_INDUSTRY_LOG"
                  : isTerminal
                  ? "$ history --education"
                  : "Education & Experience"}
              </span>
              <h2 className={`mt-1 ${t.h2}`}>Timeline</h2>
            </div>

            <div className="space-y-4">
              {EXPERIENCE_DATA.map((item) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className={t.subCard}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={t.pillPrimary}>{item.period}</span>
                    <span className={t.pillSecondary}>{item.type}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold">{item.role}</h3>
                  <p className={`text-xs font-semibold mt-0.5 ${t.muted}`}>
                    {item.company}
                  </p>
                  <p className={`mt-2 text-sm leading-relaxed ${t.muted}`}>
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Achievements Benchmarks */}
          <section className={t.card}>
            <div className="mb-5">
              <span className={t.eyebrow}>
                {isCyber
                  ? "// SYSTEMS_BENCHMARKS"
                  : isTerminal
                  ? "$ cat milestones.log"
                  : "Milestones & Benchmarks"}
              </span>
              <h2 className={`mt-1 ${t.h2}`}>Key Engineering Highlights</h2>
            </div>

            <div className="space-y-4">
              {ACHIEVEMENTS_DATA.map((item) => (
                <article key={item.title} className={t.subCard}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {renderAchievementIcon(item.icon)}
                      <span className={t.pillSecondary}>{item.tag}</span>
                    </div>
                  </div>
                  <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${t.muted}`}>
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Live GitHub Heatmap */}
        <section>
          <GitHubHeatmap
            username={PERSONAL_INFO.contact.githubUsername}
            variant={activeStyle}
          />
        </section>

        {/* Resume Download & Social Links */}
        <section className={t.card}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className={t.eyebrow}>
                {isCyber
                  ? "// DIRECT_UPLINK"
                  : isTerminal
                  ? "$ ./connect.sh"
                  : "Resume & Channels"}
              </span>
              <h2 className={`mt-1 ${t.h2}`}>
                Open for Systems & Android Collaboration
              </h2>
              <p className={`mt-2 text-sm max-w-xl ${t.muted}`}>
                {PERSONAL_INFO.statusText}. Download my resume or inspect repositories directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.contact.resumeUrl}
                download={PERSONAL_INFO.contact.resumeFilename}
                className={t.primaryCta}
              >
                <IconDownload className="w-4 h-4 shrink-0" />
                <span>Download Resume</span>
              </a>

              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noreferrer"
                className={t.secondaryCta}
              >
                <IconGithub className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
                <IconExternal className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className={t.secondaryCta}
              >
                <IconLinkedin className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
                <IconExternal className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>

              <a
                href={PERSONAL_INFO.contact.instagram}
                target="_blank"
                rel="noreferrer"
                className={t.secondaryCta}
              >
                <IconInstagram className="w-4 h-4 shrink-0" />
                <span>Instagram</span>
                <IconExternal className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className={t.secondaryCta}
              >
                <IconMail className="w-4 h-4 shrink-0" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
