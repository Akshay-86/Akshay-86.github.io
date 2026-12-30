"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "../ThemeProvider";
import ScreenshotModal from "../ui/ScreenshotModal";
import MarkdownRenderer from "../ui/MarkdownRenderer";
import {
  IconActivity,
  IconAndroid,
  IconArrowRight,
  IconBox,
  IconDownload,
  IconExternal,
  IconFileText,
  IconFork,
  IconGithub,
  IconLayers,
  IconMoon,
  IconStar,
  IconSun,
  IconTerminal,
} from "../ui/Icons";
import { getShowcaseScreens } from "@/lib/projectHelpers";
import {
  M3_ORGANIC_SHAPES,
  applyM3Seed,
  clearM3Seed,
} from "@/lib/m3Theme";

const STYLE_LABELS = {
  material3: "Material 3",
  minimal: "Minimal",
  bento: "Bento",
  glass: "Glass",
  cyber: "Cyber",
  terminal: "Terminal",
};

const CASE_STUDY_THEMES = {
  material3: {
    page: "min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] font-(family-name:--md-sys-typescale-plain) transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-[var(--md-sys-color-surface)]/90 backdrop-blur-xl border-b border-[var(--md-sys-color-outline-variant)]",
    navLink:
      "m3-morph-squircle m3-state-layer inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--md-sys-color-on-surface)] bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] border border-[var(--md-sys-color-outline-variant)]",
    navSecondaryLink:
      "m3-morph-squircle m3-state-layer inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
    modeBtn:
      "w-10 h-10 m3-morph-squircle m3-state-layer inline-flex items-center justify-center bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-primary-container)] hover:text-[var(--md-sys-color-on-primary-container)] border border-[var(--md-sys-color-outline-variant)] cursor-pointer",
    select:
      "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] rounded-full px-3.5 py-2 text-xs font-semibold outline-none cursor-pointer focus:ring-2 focus:ring-[var(--md-sys-color-primary)]",
    card: "m3-bento-card p-6 sm:p-8",
    heroCard:
      "rounded-[32px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-6 sm:p-10",
    eyebrow:
      "text-xs font-semibold uppercase tracking-[0.16em] text-[var(--md-sys-color-primary)]",
    h1: "m3-display-large text-[var(--md-sys-color-on-surface)]",
    h2: "m3-headline-medium text-[var(--md-sys-color-on-surface)]",
    muted: "text-[var(--md-sys-color-on-surface-variant)]",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
    statPill:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium m3-tabular tabular-nums bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]",
    primaryCta:
      "m3-morph-squircle m3-state-layer inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-sm",
    secondaryCta:
      "m3-morph-squircle m3-state-layer inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]",
    assetCard:
      "group flex items-center justify-between gap-3 p-4 rounded-[20px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-primary-container)]/45 border border-[var(--md-sys-color-outline-variant)] hover:border-[var(--md-sys-color-primary)] transition-all duration-200",
    techPill:
      "px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]",
    notesBox:
      "rounded-[20px] p-5 bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] text-sm text-[var(--md-sys-color-on-surface)]",
    commitCard:
      "p-4 rounded-[20px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shrink-0",
    navCard:
      "m3-bento-card p-5 flex items-center justify-between gap-4 hover:border-[var(--md-sys-color-primary)]",
  },
  minimal: {
    page: "min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-neutral-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-slate-50/85 dark:bg-[#030712]/85 backdrop-blur-xl border-b border-slate-200 dark:border-neutral-800",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold text-slate-900 dark:text-white bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 hover:border-slate-400 dark:hover:border-neutral-600 transition-colors",
    navSecondaryLink:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition-colors",
    modeBtn:
      "w-8 h-8 rounded-md inline-flex items-center justify-center border border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a] text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#0a0a0a] text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-800 rounded-md px-2.5 py-1.5 text-[11px] uppercase tracking-wider font-semibold outline-none cursor-pointer",
    card: "rounded-xl bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8",
    heroCard:
      "rounded-xl bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 p-6 sm:p-10",
    eyebrow:
      "text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-neutral-400",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white",
    muted: "text-slate-600 dark:text-neutral-400",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 dark:bg-neutral-900 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    statPill:
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-slate-50 dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-xs sm:text-sm font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-xs sm:text-sm font-semibold border border-slate-300 dark:border-neutral-700 text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors",
    assetCard:
      "group flex items-center justify-between gap-3 p-3.5 rounded-md bg-slate-50 dark:bg-neutral-900/60 hover:bg-slate-100 dark:hover:bg-neutral-900 border border-slate-200 dark:border-neutral-800 transition-colors",
    techPill:
      "px-2.5 py-1 rounded-md text-xs font-mono bg-slate-50 dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    notesBox:
      "rounded-md p-4 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 text-sm text-slate-700 dark:text-neutral-300",
    commitCard:
      "py-3 border-b border-slate-200 dark:border-neutral-800 last:border-b-0 flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0",
    navCard:
      "rounded-xl bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 hover:border-slate-400 dark:hover:border-neutral-600 p-5 flex items-center justify-between gap-4 transition-colors",
  },
  bento: {
    page: "min-h-screen bg-slate-100 dark:bg-[#080808] text-slate-900 dark:text-neutral-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-slate-100/85 dark:bg-[#080808]/85 backdrop-blur-xl border-b border-slate-200 dark:border-neutral-800",
    navLink:
      "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors shadow-xs",
    navSecondaryLink:
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-neutral-300 hover:bg-white dark:hover:bg-[#141414] transition-colors",
    modeBtn:
      "w-9 h-9 rounded-xl inline-flex items-center justify-center bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#141414] text-slate-800 dark:text-neutral-100 border border-slate-200 dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs font-bold outline-none cursor-pointer",
    card: "rounded-[2rem] bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-8 shadow-sm",
    heroCard:
      "rounded-[2rem] bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 p-6 sm:p-10 shadow-sm",
    eyebrow:
      "text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white",
    muted: "text-slate-600 dark:text-neutral-400",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60",
    statPill:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono font-bold bg-slate-100 dark:bg-[#1b1b1b] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white border border-slate-200 dark:border-neutral-700 transition-colors",
    assetCard:
      "group flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#181818] hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-slate-200 dark:border-neutral-800 hover:border-emerald-400 dark:hover:border-emerald-700 transition-all",
    techPill:
      "px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#1d1d1d] text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-800",
    notesBox:
      "rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-neutral-800 text-sm text-slate-700 dark:text-neutral-300",
    commitCard:
      "p-3.5 rounded-2xl bg-slate-50 dark:bg-[#181818] border border-slate-200 dark:border-neutral-800 flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 shrink-0",
    navCard:
      "rounded-[1.75rem] bg-white dark:bg-[#111] border border-slate-200 dark:border-neutral-800 hover:border-indigo-400 dark:hover:border-indigo-500 p-5 flex items-center justify-between gap-4 shadow-sm transition-colors",
  },
  glass: {
    page: "min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50/70 to-emerald-50/60 dark:from-[#050814] dark:via-[#0b1120] dark:to-[#07151a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-white/60 dark:bg-[#0b1120]/65 backdrop-blur-2xl border-b border-white/75 dark:border-white/15",
    navLink:
      "inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-900 dark:text-white bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md transition-all",
    navSecondaryLink:
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10 transition-colors",
    modeBtn:
      "w-9 h-9 rounded-full inline-flex items-center justify-center bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/20 backdrop-blur-md transition-all cursor-pointer",
    select:
      "bg-white/75 dark:bg-slate-900/75 text-slate-900 dark:text-white border border-white/80 dark:border-white/15 rounded-full px-3.5 py-1.5 text-xs font-semibold outline-none cursor-pointer backdrop-blur-md",
    card: "rounded-[2.25rem] bg-white/55 dark:bg-white/[0.06] backdrop-blur-2xl border border-white/75 dark:border-white/15 p-6 sm:p-8 shadow-lg",
    heroCard:
      "rounded-[2.5rem] bg-white/60 dark:bg-white/[0.07] backdrop-blur-2xl border border-white/80 dark:border-white/15 p-6 sm:p-10 shadow-xl",
    eyebrow:
      "text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300",
    h1: "text-3xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white",
    muted: "text-slate-700 dark:text-slate-300",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border border-emerald-500/25",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-900 dark:text-blue-200 border border-blue-500/25",
    statPill:
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/65 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-white/75 dark:border-white/15",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md transition-all",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-900 dark:text-white border border-white/80 dark:border-white/15 backdrop-blur-md transition-all",
    assetCard:
      "group flex items-center justify-between gap-3 p-4 rounded-3xl bg-white/60 dark:bg-white/[0.06] hover:bg-white/85 dark:hover:bg-white/[0.12] border border-white/75 dark:border-white/15 transition-all",
    techPill:
      "px-3.5 py-1 rounded-full text-xs font-medium bg-white/70 dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-white/80 dark:border-white/15",
    notesBox:
      "rounded-3xl p-5 bg-white/50 dark:bg-black/25 border border-white/75 dark:border-white/15 text-sm text-slate-800 dark:text-slate-200",
    commitCard:
      "p-4 rounded-3xl bg-white/55 dark:bg-white/[0.05] border border-white/75 dark:border-white/10 flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-800 dark:text-blue-300 border border-blue-500/25 shrink-0",
    navCard:
      "rounded-[2rem] bg-white/55 dark:bg-white/[0.06] hover:bg-white/80 dark:hover:bg-white/[0.12] backdrop-blur-2xl border border-white/75 dark:border-white/15 p-5 flex items-center justify-between gap-4 transition-all",
  },
  cyber: {
    page: "min-h-screen bg-cyan-50/40 dark:bg-[#050510] text-cyan-950 dark:text-cyan-100 font-mono bg-[linear-gradient(to_right,rgba(6,182,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(0,240,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.045)_1px,transparent_1px)] bg-[size:2.25rem_2.25rem] transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-white/90 dark:bg-[#050510]/90 backdrop-blur-md border-b border-cyan-400 dark:border-[#00f0ff]/40",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 bg-cyan-50 dark:bg-cyan-950/40 hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors",
    navSecondaryLink:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300 hover:text-cyan-950 dark:hover:text-[#00f0ff] transition-colors",
    modeBtn:
      "w-8 h-8 rounded-none inline-flex items-center justify-center border border-cyan-500 dark:border-[#00f0ff]/50 text-cyan-900 dark:text-[#00f0ff] hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#070b18] text-cyan-950 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 rounded-none px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider outline-none cursor-pointer",
    card: "rounded-none bg-white/95 dark:bg-[#070b18]/90 border border-cyan-400 dark:border-[#00f0ff]/40 p-6 sm:p-8 shadow-[0_0_24px_rgba(6,182,212,0.08)]",
    heroCard:
      "rounded-none bg-white/95 dark:bg-[#070b18]/95 border border-cyan-500 dark:border-[#00f0ff]/55 p-6 sm:p-10 shadow-[0_0_32px_rgba(0,240,255,0.12)]",
    eyebrow:
      "text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-[#00f0ff]",
    h1: "text-2xl sm:text-4xl font-black uppercase tracking-wide text-cyan-950 dark:text-[#00f0ff]",
    h2: "text-base sm:text-lg font-black uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff]",
    muted: "text-cyan-800 dark:text-cyan-300/85",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-xs font-bold uppercase tracking-wider bg-cyan-100 text-cyan-950 border border-cyan-500 dark:bg-[#00f0ff]/15 dark:text-[#00f0ff] dark:border-[#00f0ff]/50",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-900 border border-blue-400 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-500/40",
    statPill:
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none text-xs font-bold uppercase bg-cyan-50 dark:bg-cyan-950/50 text-cyan-900 dark:text-cyan-200 border border-cyan-400 dark:border-cyan-500/40",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none text-xs sm:text-sm font-black uppercase tracking-wider bg-cyan-700 hover:bg-cyan-600 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black border border-cyan-600 dark:border-[#00f0ff] transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-none text-xs sm:text-sm font-bold uppercase tracking-wider bg-white dark:bg-black/60 text-cyan-900 dark:text-[#00f0ff] border border-cyan-500 dark:border-[#00f0ff]/50 hover:bg-cyan-700 hover:text-white dark:hover:bg-[#00f0ff] dark:hover:text-black transition-colors",
    assetCard:
      "group flex items-center justify-between gap-3 p-3.5 rounded-none bg-cyan-50/60 dark:bg-black/50 hover:bg-cyan-100 dark:hover:bg-[#00f0ff]/10 border border-cyan-300 dark:border-cyan-500/35 hover:border-cyan-600 dark:hover:border-[#00f0ff] transition-colors",
    techPill:
      "px-2.5 py-1 rounded-none text-xs font-bold uppercase tracking-wider bg-cyan-50 dark:bg-cyan-950/50 text-cyan-900 dark:text-cyan-200 border border-cyan-400/70 dark:border-cyan-500/40",
    notesBox:
      "rounded-none p-4 bg-cyan-50/50 dark:bg-black/60 border border-cyan-300 dark:border-cyan-500/35 text-xs sm:text-sm text-cyan-950 dark:text-cyan-100",
    commitCard:
      "p-3.5 rounded-none bg-cyan-50/40 dark:bg-black/50 border border-cyan-300 dark:border-cyan-500/30 flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-bold px-2 py-0.5 rounded-none bg-cyan-100 dark:bg-[#00f0ff]/15 text-cyan-900 dark:text-[#00f0ff] border border-cyan-400 dark:border-[#00f0ff]/40 shrink-0",
    navCard:
      "rounded-none bg-white/95 dark:bg-[#070b18]/90 border border-cyan-400 dark:border-[#00f0ff]/40 hover:border-cyan-700 dark:hover:border-[#00f0ff] p-5 flex items-center justify-between gap-4 transition-colors",
  },
  terminal: {
    page: "min-h-screen bg-green-50/60 dark:bg-[#050a07] text-green-950 dark:text-green-200 font-mono transition-colors duration-300",
    nav: "sticky top-0 z-40 bg-green-50/95 dark:bg-[#050a07]/95 backdrop-blur-md border-b border-green-700/30 dark:border-green-500/30",
    navLink:
      "inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-bold text-green-950 dark:text-[#00ff00] bg-green-700/10 dark:bg-green-500/15 border border-green-700/40 dark:border-green-500/40 hover:bg-green-700/20 dark:hover:bg-green-500/25 transition-colors",
    navSecondaryLink:
      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold text-green-800 dark:text-green-400 hover:text-green-950 dark:hover:text-[#00ff00] transition-colors",
    modeBtn:
      "w-8 h-8 rounded-sm inline-flex items-center justify-center border border-green-700/40 dark:border-green-500/40 text-green-900 dark:text-[#00ff00] hover:bg-green-700/15 dark:hover:bg-green-500/20 transition-colors cursor-pointer",
    select:
      "bg-white dark:bg-[#08100b] text-green-950 dark:text-[#00ff00] border border-green-700/40 dark:border-green-500/40 rounded-sm px-2.5 py-1.5 text-xs font-bold outline-none cursor-pointer",
    card: "rounded-md bg-white/85 dark:bg-[#08100b] border border-green-700/30 dark:border-green-500/30 p-6 sm:p-8",
    heroCard:
      "rounded-md bg-white/90 dark:bg-[#08100b] border border-green-700/40 dark:border-green-500/40 p-6 sm:p-10",
    eyebrow:
      "text-xs font-bold text-green-700 dark:text-[#00ff00]",
    h1: "text-2xl sm:text-4xl font-bold tracking-tight text-green-950 dark:text-[#00ff00]",
    h2: "text-base sm:text-lg font-bold text-green-950 dark:text-[#00ff00]",
    muted: "text-green-900/80 dark:text-green-400/85",
    badgePrimary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-xs font-bold bg-green-700/15 text-green-950 dark:bg-green-500/20 dark:text-[#00ff00] border border-green-700/40 dark:border-green-500/40",
    badgeSecondary:
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-xs font-semibold bg-green-900/5 dark:bg-green-950/60 text-green-900 dark:text-green-300 border border-green-700/30 dark:border-green-500/30",
    statPill:
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs bg-green-900/5 dark:bg-[#0b1610] text-green-900 dark:text-green-300 border border-green-700/30 dark:border-green-500/30",
    primaryCta:
      "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-xs sm:text-sm font-bold bg-green-800 hover:bg-green-700 dark:bg-[#00ff00] dark:hover:bg-green-400 text-white dark:text-black transition-colors",
    secondaryCta:
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm text-xs sm:text-sm font-bold border border-green-700/40 dark:border-green-500/40 text-green-950 dark:text-[#00ff00] hover:bg-green-700/10 dark:hover:bg-green-500/15 transition-colors",
    assetCard:
      "group flex items-center justify-between gap-3 p-3.5 rounded-sm bg-green-900/[0.04] dark:bg-[#0b1610] hover:bg-green-700/10 dark:hover:bg-green-500/15 border border-green-700/30 dark:border-green-500/30 transition-colors",
    techPill:
      "px-2.5 py-1 rounded-sm text-xs bg-green-900/5 dark:bg-[#0b1610] text-green-900 dark:text-green-300 border border-green-700/30 dark:border-green-500/30",
    notesBox:
      "rounded-sm p-4 bg-green-900/[0.04] dark:bg-[#040805] border border-green-700/30 dark:border-green-500/30 text-xs sm:text-sm text-green-950 dark:text-green-200",
    commitCard:
      "p-3.5 rounded-sm bg-green-900/[0.04] dark:bg-[#0b1610] border border-green-700/25 dark:border-green-500/25 flex items-start justify-between gap-3",
    commitSha:
      "font-mono text-xs font-bold text-green-800 dark:text-[#00ff00] shrink-0",
    navCard:
      "rounded-md bg-white/85 dark:bg-[#08100b] border border-green-700/30 dark:border-green-500/30 hover:border-green-700 dark:hover:border-[#00ff00] p-5 flex items-center justify-between gap-4 transition-colors",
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

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return "N/A";
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ShowcaseDeviceFrame({
  screen,
  idx,
  title,
  language,
  versionLabel,
  tiltDeg,
  isMaterial3,
  isCyber,
  isTerminal,
  onSelect,
}) {
  const [imgState, setImgState] = useState("loading");
  const imgRef = useRef(null);
  const label = screen.title || `Screen ${idx + 1}`;

  useEffect(() => {
    setImgState("loading");
    const el = imgRef.current;
    if (el && el.complete) {
      setImgState(el.naturalWidth > 0 ? "loaded" : "error");
    }
  }, [screen.url]);

  const frameClass = isMaterial3
    ? "m3-phone-frame w-full text-left cursor-pointer group focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2"
    : `group relative aspect-[9/19] w-full overflow-hidden text-left cursor-pointer transition-all duration-300 hover:!rotate-0 hover:-translate-y-2 hover:scale-[1.02] focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2 ${
        isCyber
          ? "rounded-none border-2 border-cyan-500 dark:border-[#00f0ff]/60 bg-black p-1.5"
          : isTerminal
          ? "rounded-md border-2 border-green-700/50 dark:border-green-500/50 bg-[#040805] p-1.5"
          : "rounded-[26px] border border-slate-300 dark:border-neutral-700 bg-slate-900 p-2 shadow-xl"
      }`;

  const screenClass = isMaterial3
    ? "m3-phone-screen"
    : `relative w-full h-full overflow-hidden ${
        isCyber
          ? "rounded-none bg-[#050814]"
          : isTerminal
          ? "rounded-sm bg-[#061109]"
          : "rounded-[18px] bg-slate-950"
      }`;

  const fallbackBg = isMaterial3
    ? "bg-gradient-to-b from-[var(--md-sys-color-surface-container)] via-[var(--md-sys-color-surface-container-low)] to-[var(--md-sys-color-primary-container)]/40 text-[var(--md-sys-color-on-surface)]"
    : isCyber
    ? "bg-gradient-to-b from-[#071220] to-[#04060f] text-cyan-100"
    : isTerminal
    ? "bg-gradient-to-b from-[#09190f] to-[#040805] text-green-200"
    : "bg-gradient-to-b from-slate-800 to-slate-950 text-slate-100";

  const pillClass = isMaterial3
    ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
    : isCyber
    ? "bg-cyan-500/15 text-[#00f0ff] border border-cyan-500/30"
    : isTerminal
    ? "bg-green-500/15 text-[#00ff00] border border-green-500/30"
    : "bg-white/10 text-white/90";

  return (
    <button
      type="button"
      onClick={() => onSelect(screen)}
      style={isMaterial3 ? { "--m3-phone-tilt": tiltDeg } : { transform: `rotate(${tiltDeg})` }}
      aria-label={`Inspect ${label}`}
      className={frameClass}
    >
      <div className={screenClass}>
        {/* Tonal Device Fallback (base layer while loading or offline) */}
        <div
          aria-hidden={imgState === "loaded"}
          className={`absolute inset-0 flex flex-col justify-between p-3 pt-7 ${fallbackBg}`}
        >
          <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono opacity-85">
            <span className="truncate">{language || "Android"}</span>
            {versionLabel && (
              <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold shrink-0 max-w-[55%] truncate ${pillClass}`}>
                {versionLabel}
              </span>
            )}
          </div>

          <div className="my-auto flex flex-col items-center text-center gap-2 px-1">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${pillClass}`}>
              <IconAndroid className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold leading-snug line-clamp-2">
              {title}
            </p>
            <p className="text-[10px] opacity-75 line-clamp-2">{label}</p>
          </div>

          <div className="h-5" />
        </div>

        {/* Screenshot Layer: fades in only after load succeeds so raw alt text never shows */}
        {imgState !== "error" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={screen.url}
            alt={imgState === "loaded" ? screen.title || `${title} preview ${idx + 1}` : ""}
            loading="lazy"
            onLoad={() => setImgState("loaded")}
            onError={() => setImgState("error")}
            className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${
              imgState === "loaded" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <div className="absolute inset-x-0 bottom-0 z-20 p-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
          <span className="text-[11px] font-semibold text-white block truncate">
            {label}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function ProjectCaseStudyClient({
  project,
  prevProject,
  nextProject,
  allProjects = [],
}) {
  const {
    currentStyle,
    setCurrentStyle,
    themeMode,
    setThemeMode,
    validStyles,
  } = useTheme();
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);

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

  const activeStyle = CASE_STUDY_THEMES[currentStyle] ? currentStyle : "material3";
  const t = CASE_STUDY_THEMES[activeStyle];
  const isMaterial3 = activeStyle === "material3";
  const isCyber = activeStyle === "cyber";
  const isTerminal = activeStyle === "terminal";
  const isGlass = activeStyle === "glass";
  const modalVariant = isTerminal ? "minimal" : activeStyle;

  const screens = useMemo(() => getShowcaseScreens(project), [project]);
  const title = project.customTitle || project.name;
  const latestRelease = project.latestRelease || null;
  const primaryAsset = latestRelease?.primaryAsset || null;
  const allAssets = Array.isArray(latestRelease?.allAssets)
    ? latestRelease.allAssets
    : [];
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];
  const commits = Array.isArray(project.recentCommits)
    ? project.recentCommits
    : [];
  const versionLabel = project.version || latestRelease?.version || null;

  const shapeDef = M3_ORGANIC_SHAPES.softburst;

  return (
    <div className={`relative overflow-x-clip ${t.page}`}>
      {/* Ambient backdrop orbs for Glass mode */}
      {isGlass && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-400/20 dark:bg-blue-600/15 blur-3xl" />
          <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-emerald-400/20 dark:bg-indigo-600/15 blur-3xl" />
        </div>
      )}

      {/* Cohesive Top Navigation Bar */}
      <header className={t.nav}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link href="/" className={t.navLink}>
              <IconArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Back to Portfolio</span>
            </Link>
            <Link href="/about" className={t.navSecondaryLink}>
              <span>About</span>
            </Link>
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
        {/* Hero Case Study Header */}
        <section className={`relative ${t.heroCard}`}>
          {isMaterial3 && (
            <svg
              viewBox={shapeDef.viewBox}
              aria-hidden="true"
              className="hidden sm:block absolute -top-5 -right-5 w-20 h-20 fill-[var(--md-sys-color-primary-container)] opacity-80 pointer-events-none m3-ambient-spin"
            >
              <path d={shapeDef.path} />
            </svg>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={t.eyebrow}>
              {isCyber
                ? "// CASE_STUDY_ARTIFACT"
                : isTerminal
                ? `$ inspect --project ${project.slug}`
                : "Engineering Case Study"}
            </span>
            {project.badge && (
              <span className={t.badgeSecondary}>{project.badge}</span>
            )}
            {versionLabel && (
              <span className={t.badgePrimary}>{versionLabel}</span>
            )}
            {project.fork && (
              <span className={t.statPill}>
                <IconFork className="w-3.5 h-3.5" />
                <span>Fork</span>
              </span>
            )}
          </div>

          <h1 className={t.h1}>{title}</h1>
          <p className={`mt-2 font-mono text-xs sm:text-sm ${t.muted}`}>
            {project.full_name}
          </p>

          <p className={`mt-5 text-base sm:text-lg leading-relaxed max-w-3xl ${t.muted}`}>
            {project.summary || project.description}
          </p>

          {/* Repository Telemetry Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.language && (
              <span className={t.statPill}>
                <IconLayers className="w-3.5 h-3.5" />
                <span>{project.language}</span>
              </span>
            )}
            <span className={t.statPill}>
              <IconStar className="w-3.5 h-3.5" />
              <span>{project.stargazers_count ?? 0} stars</span>
            </span>
            <span className={t.statPill}>
              <IconFork className="w-3.5 h-3.5" />
              <span>{project.forks_count ?? 0} forks</span>
            </span>
            <span className={t.statPill}>
              <IconActivity className="w-3.5 h-3.5" />
              <span>Updated {formatDate(project.pushed_at || project.updated_at)}</span>
            </span>
            {allProjects.length > 0 && (
              <span className={t.statPill}>
                <span>{allProjects.length} total projects in index</span>
              </span>
            )}
          </div>

          {/* Primary Actions: Direct APK CTA + GitHub */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {primaryAsset?.downloadUrl && (
              <a
                href={primaryAsset.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className={t.primaryCta}
              >
                {primaryAsset.isApk ? (
                  <IconAndroid className="w-4 h-4 shrink-0" />
                ) : (
                  <IconDownload className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {primaryAsset.isApk ? "Direct APK Download" : "Download Artifact"}
                </span>
                <span className="opacity-85 text-xs font-mono">
                  ({primaryAsset.arch} • {primaryAsset.sizeFormatted})
                </span>
              </a>
            )}

            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className={t.secondaryCta}
            >
              <IconGithub className="w-4 h-4 shrink-0" />
              <span>Source Repository</span>
              <IconExternal className="w-3.5 h-3.5 shrink-0 opacity-75" />
            </a>

            {latestRelease?.htmlUrl && (
              <a
                href={latestRelease.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className={t.secondaryCta}
              >
                <IconBox className="w-4 h-4 shrink-0" />
                <span>Release Page</span>
                <IconExternal className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>
            )}
          </div>
        </section>

        {/* Multi-Architecture Downloads Grid */}
        <section className={t.card}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              {isMaterial3 && (
                <svg
                  viewBox={M3_ORGANIC_SHAPES.clover.viewBox}
                  aria-hidden="true"
                  className="w-7 h-7 fill-[var(--md-sys-color-primary-container)] shrink-0"
                >
                  <path d={M3_ORGANIC_SHAPES.clover.path} />
                </svg>
              )}
              <div>
                <h2 className={t.h2}>
                  {isTerminal
                    ? "$ ls ./releases/multi-arch"
                    : "Multi-Architecture Downloads"}
                </h2>
                <p className={`text-xs sm:text-sm mt-0.5 ${t.muted}`}>
                  {allAssets.length > 0
                    ? `${allAssets.length} verified release binary artifact${
                        allAssets.length === 1 ? "" : "s"
                      } available`
                    : "Source-distributed repository (no pre-built binary assets attached)"}
                </p>
              </div>
            </div>
            {latestRelease?.tagName && (
              <span className={t.badgePrimary}>{latestRelease.tagName}</span>
            )}
          </div>

          {allAssets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {allAssets.map((asset) => (
                <a
                  key={asset.name}
                  href={asset.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={t.assetCard}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {asset.isApk ? (
                        <IconAndroid className="w-4 h-4 shrink-0 opacity-85" />
                      ) : (
                        <IconBox className="w-4 h-4 shrink-0 opacity-85" />
                      )}
                      <span className="text-sm font-bold truncate">
                        {asset.arch || "Release Asset"}
                      </span>
                    </div>
                    <p className={`text-xs font-mono truncate mt-1 ${t.muted}`}>
                      {asset.name}
                    </p>
                    <p className={`text-[11px] font-mono mt-1 ${t.muted}`}>
                      {asset.sizeFormatted}
                      {asset.downloadCount > 0
                        ? ` • ${asset.downloadCount} downloads`
                        : ""}
                    </p>
                  </div>
                  <IconDownload className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          ) : (
            <div className={t.notesBox}>
              <p className={t.muted}>
                No pre-compiled APK or release archive was published for this repository. Clone or inspect the source tree directly on GitHub.
              </p>
            </div>
          )}
        </section>

        {/* Technology Stack */}
        {techStack.length > 0 && (
          <section className={t.card}>
            <div className="flex items-center gap-2.5 mb-4">
              <IconLayers className="w-4 h-4 shrink-0 opacity-80" />
              <h2 className={t.h2}>
                {isTerminal ? "$ cat stack.lock" : "Technology Stack"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span key={tech} className={t.techPill}>
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Device Screenshot Showcase */}
        <section className={isMaterial3 ? "m3-hero-stage p-6 sm:p-10" : t.card}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className={t.eyebrow}>
                {isCyber
                  ? "// DEVICE_PREVIEW_STAGE"
                  : isTerminal
                  ? "$ render-previews --interactive"
                  : "Interactive Device Showcase"}
              </span>
              <h2 className={`mt-1 ${t.h2}`}>
                {screens.length > 0
                  ? "Runtime Screenshots & Interface Frames"
                  : "Architecture & Runtime Summary"}
              </h2>
            </div>
            {screens.length > 0 && (
              <span className={`text-xs ${t.muted}`}>
                Click any device frame to expand
              </span>
            )}
          </div>

          {screens.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7 py-2">
              {screens.map((screen, idx) => {
                const tiltDeg =
                  idx % 3 === 0 ? "-2.2deg" : idx % 3 === 1 ? "1.6deg" : "-1deg";

                return (
                  <ShowcaseDeviceFrame
                    key={screen.url || idx}
                    screen={screen}
                    idx={idx}
                    title={title}
                    language={project.language}
                    versionLabel={versionLabel}
                    tiltDeg={tiltDeg}
                    isMaterial3={isMaterial3}
                    isCyber={isCyber}
                    isTerminal={isTerminal}
                    onSelect={setSelectedScreenshot}
                  />
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={t.notesBox}>
                <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                  Category
                </p>
                <p className="mt-1.5 text-sm font-semibold capitalize">
                  {project.category || "systems"}
                </p>
              </div>
              <div className={t.notesBox}>
                <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                  Primary Language
                </p>
                <p className="mt-1.5 text-sm font-semibold">
                  {project.language || "Multi-language"}
                </p>
              </div>
              <div className={t.notesBox}>
                <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                  Repository State
                </p>
                <p className="mt-1.5 text-sm font-semibold">
                  {project.private ? "Private Build" : "Public Open Source"}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Project Documentation / README.md */}
        <section className={t.card}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5 min-w-0">
              <IconFileText className="w-4 h-4 shrink-0 opacity-80" />
              <div>
                <span className={t.eyebrow}>
                  {isCyber
                    ? "// DOCUMENTATION_STREAM"
                    : isTerminal
                    ? "$ cat README.md"
                    : "Project Documentation"}
                </span>
                <h2 className={`mt-0.5 ${t.h2}`}>README.md</h2>
              </div>
            </div>
            <span className={t.badgeSecondary}>
              {project.readme ? "Repository Docs" : "Overview"}
            </span>
          </div>

          {project.readme ? (
            <div className="min-w-0 max-w-full overflow-hidden">
              <MarkdownRenderer content={project.readme} variant={activeStyle} />
            </div>
          ) : (
            <div className={t.notesBox}>
              <p className={`leading-relaxed ${t.muted}`}>
                {project.summary ||
                  project.description ||
                  "Source documentation is hosted on GitHub."}
              </p>
            </div>
          )}
        </section>

        {/* Release Notes & Commit Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Release Notes */}
          <section className={t.card}>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <IconFileText className="w-4 h-4 shrink-0 opacity-80" />
                <h2 className={t.h2}>
                  {isTerminal ? "$ git show-ref --tags" : "Release Notes"}
                </h2>
              </div>
              {latestRelease?.isPrerelease && (
                <span className={t.badgeSecondary}>Pre-release</span>
              )}
            </div>

            {latestRelease ? (
              <div className="space-y-3">
                <div className={`flex flex-wrap items-center gap-2 text-xs ${t.muted}`}>
                  <span className="font-mono font-semibold">
                    {latestRelease.rawName || latestRelease.tagName}
                  </span>
                  {latestRelease.publishedAt && (
                    <span>• Published {formatDate(latestRelease.publishedAt)}</span>
                  )}
                </div>
                <div className={t.notesBox}>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm leading-relaxed">
                    {latestRelease.body?.trim() ||
                      "Automated release package with verified build artifacts."}
                  </pre>
                </div>
              </div>
            ) : (
              <div className={t.notesBox}>
                <p className={t.muted}>
                  No tagged GitHub release notes found for this repository.
                </p>
              </div>
            )}
          </section>

          {/* Commit Timeline */}
          <section className={t.card}>
            <div className="flex items-center gap-2 mb-4">
              <IconTerminal className="w-4 h-4 shrink-0 opacity-80" />
              <h2 className={t.h2}>
                {isTerminal ? "$ git log -n 4 --oneline" : "Commit Timeline"}
              </h2>
            </div>

            {commits.length > 0 ? (
              <div className="space-y-3">
                {commits.map((entry, idx) => {
                  const sha = (entry.sha || "").slice(0, 7) || `c${idx + 1}`;
                  const message =
                    (entry.commit?.message || "").split("\n")[0] ||
                    "Repository update";
                  const author =
                    entry.commit?.author?.name ||
                    entry.author?.login ||
                    "Akshay-86";
                  const date = formatDate(entry.commit?.author?.date);

                  return (
                    <div key={entry.sha || idx} className={t.commitCard}>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold break-words">
                          {message}
                        </p>
                        <p className={`text-xs mt-1 ${t.muted}`}>
                          {author} • {date}
                        </p>
                      </div>
                      {entry.html_url ? (
                        <a
                          href={entry.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className={t.commitSha}
                          title="View commit on GitHub"
                        >
                          {sha}
                        </a>
                      ) : (
                        <span className={t.commitSha}>{sha}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={t.notesBox}>
                <p className={t.muted}>
                  Recent commit history is currently cached offline. View full commit history on GitHub.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
        >
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className={t.navCard}>
              <div className="flex items-center gap-3 min-w-0">
                <IconArrowLeft className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                    Previous Project
                  </span>
                  <span className="text-sm sm:text-base font-bold truncate block">
                    {prevProject.customTitle || prevProject.name}
                  </span>
                </div>
              </div>
              {prevProject.language && (
                <span className={t.badgeSecondary}>{prevProject.language}</span>
              )}
            </Link>
          ) : (
            <Link href="/" className={t.navCard}>
              <div className="flex items-center gap-3">
                <IconArrowLeft className="w-4 h-4 shrink-0" />
                <div>
                  <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                    Portfolio Index
                  </span>
                  <span className="text-sm sm:text-base font-bold block">
                    Return to All Projects
                  </span>
                </div>
              </div>
            </Link>
          )}

          {nextProject ? (
            <Link href={`/projects/${nextProject.slug}`} className={t.navCard}>
              <div className="min-w-0">
                <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                  Next Project
                </span>
                <span className="text-sm sm:text-base font-bold truncate block">
                  {nextProject.customTitle || nextProject.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {nextProject.language && (
                  <span className={t.badgeSecondary}>{nextProject.language}</span>
                )}
                <IconArrowRight className="w-4 h-4 shrink-0" />
              </div>
            </Link>
          ) : (
            <Link href="/about" className={t.navCard}>
              <div>
                <span className={`text-[11px] uppercase tracking-wider block ${t.muted}`}>
                  Engineer Profile
                </span>
                <span className="text-sm sm:text-base font-bold block">
                  Read About & Systems Manifesto
                </span>
              </div>
              <IconArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
        </nav>
      </main>

      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant={modalVariant}
      />
    </div>
  );
}
