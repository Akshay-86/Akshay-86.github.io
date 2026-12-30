"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ScreenshotModal from "./ScreenshotModal";
import MarkdownRenderer from "./MarkdownRenderer";
import {
  IconDownload,
  IconExternal,
  IconAndroid,
  IconBox,
  IconFileText,
  IconLayers,
  IconStar,
  IconFork,
  IconClose,
  IconChevronDown,
  IconChevronUp,
} from "./Icons";

const SUPPORTED_VARIANTS = new Set(["minimal", "bento", "glass", "cyber", "material3"]);

function normalizeVariant(variant) {
  return SUPPORTED_VARIANTS.has(variant) ? variant : "minimal";
}

const MODAL_STYLES = {
  minimal: {
    backdrop: "bg-black/60",
    shell:
      "font-sans rounded-lg bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-neutral-100 border border-slate-200 dark:border-neutral-800",
    header:
      "p-5 sm:p-8 border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a]",
    title: "text-lg sm:text-3xl font-black tracking-tight text-slate-950 dark:text-white",
    versionPill:
      "px-2 py-0.5 text-[11px] sm:text-xs font-mono font-semibold rounded-md bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60",
    badgePill:
      "px-2 py-0.5 text-[11px] sm:text-xs font-medium rounded-md bg-slate-100 text-slate-700 dark:bg-neutral-900 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
    metaRow: "text-xs text-slate-500 dark:text-neutral-400",
    langDot: "rounded-full bg-slate-900 dark:bg-white",
    starIcon: "text-slate-500 dark:text-neutral-400",
    forkIcon: "text-slate-400 dark:text-neutral-500",
    forkPill:
      "rounded-md border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 text-slate-600 dark:text-neutral-300",
    closeHeaderBtn:
      "w-8 h-8 sm:w-9 sm:h-9 rounded-md border border-slate-200 dark:border-neutral-800 bg-transparent hover:bg-slate-100 dark:hover:bg-neutral-900 text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white focus:outline-none focus:ring-1 focus:ring-slate-400",
    body: "bg-white dark:bg-[#0a0a0a] p-5 sm:p-8 space-y-6",
    sectionWrap: "pt-6 border-t border-slate-200 dark:border-neutral-800",
    sectionHeading:
      "text-[11px] uppercase font-bold tracking-widest text-slate-500 dark:text-neutral-400",
    downloadWrap: "pt-1 max-w-full min-w-0",
    downloadIcon: "text-emerald-600 dark:text-emerald-400",
    downloadTitle: "text-sm sm:text-base font-bold tracking-tight text-slate-950 dark:text-white",
    downloadVersion:
      "px-2 py-0.5 text-[11px] font-mono font-medium rounded-md text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60",
    downloadMeta: "text-xs text-slate-600 dark:text-neutral-400",
    downloadSizeText: "text-slate-900 dark:text-neutral-200",
    primaryBtn:
      "py-2.5 sm:py-3 px-4 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400",
    primaryBtnBadge:
      "rounded-sm bg-white/15 dark:bg-black/10 text-neutral-100 dark:text-neutral-800",
    archBtn:
      "rounded-md bg-transparent hover:bg-slate-100 dark:hover:bg-neutral-900 text-slate-700 dark:text-neutral-300 border-slate-300 dark:border-neutral-700 font-medium focus:outline-none focus:ring-1 focus:ring-slate-400",
    archDivider: "border-slate-200 dark:border-neutral-800",
    archHeading: "text-[11px] text-slate-500 dark:text-neutral-400",
    archCard:
      "rounded-md bg-slate-50 dark:bg-neutral-900/60 hover:bg-slate-100 dark:hover:bg-neutral-900 border-slate-200 dark:border-neutral-800 focus:outline-none focus:ring-1 focus:ring-slate-400",
    archCardTitle: "text-slate-900 dark:text-neutral-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400",
    archCardFile: "text-slate-500 dark:text-neutral-400",
    archCardSize: "text-slate-600 dark:text-neutral-400",
    archCardIcon: "text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    prose: "text-sm sm:text-base text-slate-700 dark:text-neutral-300 font-normal",
    chip:
      "px-2.5 py-1 rounded-md text-xs font-mono bg-transparent text-slate-700 dark:text-neutral-300 border-slate-200 dark:border-neutral-800",
    previewHint: "text-[11px] text-slate-500 dark:text-neutral-400",
    previewCard:
      "rounded-md border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 hover:border-slate-400 dark:hover:border-neutral-600 focus:outline-none focus:ring-1 focus:ring-slate-400",
    previewLabel: "p-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-[10px] text-white font-medium",
    notes:
      "rounded-md bg-slate-50 dark:bg-neutral-950 border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300",
    commitRow: "py-2.5 px-0",
    commitSha: "text-emerald-700 dark:text-emerald-400",
    commitMsg: "text-slate-800 dark:text-neutral-200",
    commitDate: "text-slate-500 dark:text-neutral-500",
    footer: "border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a]",
    sourceLink:
      "text-xs sm:text-sm font-medium text-slate-900 dark:text-neutral-200 hover:underline focus:outline-none focus:ring-1 focus:ring-slate-400",
    closeFooterBtn:
      "px-4 sm:px-5 py-2 rounded-md text-xs sm:text-sm font-medium bg-transparent border border-slate-300 dark:border-neutral-700 text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-900 focus:outline-none focus:ring-1 focus:ring-slate-400",
  },
  bento: {
    backdrop: "bg-black/75",
    shell:
      "font-sans rounded-[2rem] bg-slate-100 dark:bg-[#080808] text-slate-900 dark:text-neutral-100 border border-slate-200 dark:border-neutral-800 shadow-2xl",
    header:
      "p-4 sm:p-6 border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#111]",
    title: "text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white",
    versionPill:
      "px-2.5 py-0.5 text-[11px] sm:text-xs font-mono font-bold rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60",
    badgePill:
      "px-2.5 py-0.5 text-[11px] sm:text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60",
    metaRow: "text-xs text-slate-600 dark:text-neutral-400",
    langDot: "rounded-full bg-indigo-500",
    starIcon: "text-amber-500",
    forkIcon: "text-slate-400 dark:text-neutral-500",
    forkPill:
      "rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50 font-semibold",
    closeHeaderBtn:
      "w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    body: "bg-slate-100 dark:bg-[#080808] p-3.5 sm:p-5 space-y-3.5 sm:space-y-4",
    tile:
      "p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 min-w-0 max-w-full overflow-hidden",
    sectionHeading:
      "text-[11px] uppercase font-extrabold tracking-wider text-slate-500 dark:text-neutral-400 flex items-center gap-2",
    downloadWrap:
      "p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141414] border border-emerald-200 dark:border-emerald-900/60 overflow-hidden max-w-full min-w-0",
    downloadIcon: "text-emerald-600 dark:text-emerald-400",
    downloadTitle: "text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white",
    downloadVersion:
      "px-2.5 py-0.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/50 rounded-lg",
    downloadMeta: "text-xs text-slate-600 dark:text-neutral-400",
    downloadSizeText: "text-slate-900 dark:text-neutral-200",
    primaryBtn:
      "py-3 px-4 sm:px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400",
    primaryBtnBadge: "bg-black/20 text-white rounded-lg",
    archBtn:
      "rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-200 border-slate-200 dark:border-neutral-700 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    archDivider: "border-slate-200 dark:border-neutral-800",
    archHeading: "text-[11px] text-slate-500 dark:text-neutral-400",
    archCard:
      "rounded-xl bg-slate-50 dark:bg-[#1c1c1c] hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border-slate-200 dark:border-neutral-800 hover:border-emerald-300 dark:hover:border-emerald-800/60 focus:outline-none focus:ring-2 focus:ring-emerald-400",
    archCardTitle: "text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400",
    archCardFile: "text-slate-500 dark:text-neutral-400",
    archCardSize: "text-slate-600 dark:text-neutral-300",
    archCardIcon: "text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    prose: "text-sm leading-relaxed text-slate-700 dark:text-neutral-300 font-medium",
    chip:
      "px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-[#222] text-slate-700 dark:text-neutral-200 border-slate-200 dark:border-neutral-700",
    previewHint: "text-[11px] font-medium text-slate-500 dark:text-neutral-400",
    previewCard:
      "rounded-2xl border-slate-200 dark:border-neutral-700 shadow-sm hover:shadow-md hover:scale-[1.03] bg-slate-100 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    previewLabel: "p-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-[10px] text-white font-semibold",
    notes:
      "rounded-xl bg-slate-50 dark:bg-[#1c1c1c] border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300",
    commitRow:
      "p-3 rounded-xl bg-slate-50 dark:bg-[#1c1c1c] border border-slate-200 dark:border-neutral-800",
    commitSha: "text-indigo-600 dark:text-indigo-400",
    commitMsg: "text-slate-800 dark:text-neutral-200",
    commitDate: "text-slate-500 dark:text-neutral-400",
    footer: "border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#111]",
    sourceLink:
      "text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    closeFooterBtn:
      "px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
  },
  glass: {
    backdrop: "bg-slate-950/45 dark:bg-slate-950/75",
    shell:
      "font-sans rounded-[2.5rem] bg-white/88 dark:bg-[#0b1120]/78 backdrop-blur-2xl text-slate-900 dark:text-slate-100 border border-white/80 dark:border-white/15 shadow-2xl",
    header:
      "p-5 sm:p-8 border-white/70 dark:border-white/10 bg-white/45 dark:bg-white/[0.04]",
    title: "text-lg sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white",
    versionPill:
      "px-3 py-0.5 text-[11px] sm:text-xs font-mono font-semibold rounded-full bg-emerald-500/12 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300 border border-emerald-500/25 dark:border-emerald-400/25",
    badgePill:
      "px-3 py-0.5 text-[11px] sm:text-xs font-semibold rounded-full bg-blue-500/12 text-blue-800 dark:bg-blue-400/15 dark:text-blue-200 border border-blue-500/25 dark:border-blue-400/25",
    metaRow: "text-xs text-slate-600 dark:text-slate-300",
    langDot: "rounded-full bg-blue-500",
    starIcon: "text-amber-500 dark:text-amber-400",
    forkIcon: "text-slate-500 dark:text-slate-400",
    forkPill:
      "rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/25",
    closeHeaderBtn:
      "w-9 h-9 rounded-full bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 hover:bg-white dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    body:
      "p-4 sm:p-8 space-y-5 sm:space-y-6 bg-gradient-to-b from-blue-50/35 via-transparent to-indigo-50/35 dark:from-blue-950/15 dark:via-transparent dark:to-indigo-950/20",
    tile:
      "p-4 sm:p-5 rounded-3xl bg-white/60 dark:bg-white/[0.06] border border-white/70 dark:border-white/10 backdrop-blur-md min-w-0 max-w-full overflow-hidden",
    sectionHeading:
      "text-[11px] uppercase font-bold tracking-widest text-slate-600 dark:text-slate-300 flex items-center gap-2.5",
    downloadWrap:
      "p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-emerald-500/10 dark:from-blue-500/15 dark:via-indigo-500/15 dark:to-emerald-500/10 border border-white/80 dark:border-white/15 backdrop-blur-md overflow-hidden max-w-full min-w-0",
    downloadIcon: "text-blue-600 dark:text-blue-400",
    downloadTitle: "text-sm sm:text-base font-bold text-slate-900 dark:text-white",
    downloadVersion:
      "px-3 py-0.5 text-xs font-mono font-semibold text-blue-800 dark:text-blue-200 bg-white/65 dark:bg-white/10 border border-white/80 dark:border-white/15 rounded-full",
    downloadMeta: "text-xs text-slate-700 dark:text-slate-300",
    downloadSizeText: "text-slate-900 dark:text-white",
    primaryBtn:
      "py-3 px-4 sm:px-5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400/60",
    primaryBtnBadge: "bg-white/20 text-white rounded-full",
    archBtn:
      "rounded-full bg-white/70 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-800 dark:text-white border-white/80 dark:border-white/15 font-medium focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    archDivider: "border-slate-300/50 dark:border-white/10",
    archHeading: "text-[11px] text-slate-600 dark:text-slate-300",
    archCard:
      "rounded-2xl bg-white/65 dark:bg-white/[0.06] hover:bg-white/90 dark:hover:bg-white/[0.12] border-white/75 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    archCardTitle: "text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300",
    archCardFile: "text-slate-600 dark:text-slate-400",
    archCardSize: "text-slate-700 dark:text-slate-300",
    archCardIcon: "text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-300",
    prose: "text-sm sm:text-base text-slate-700 dark:text-slate-200 font-normal",
    chip:
      "px-3 py-1 rounded-full text-xs font-medium bg-white/70 dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 border-white/80 dark:border-white/15",
    previewHint: "text-[11px] text-slate-600 dark:text-slate-300",
    previewCard:
      "rounded-2xl border-white/80 dark:border-white/15 shadow-sm hover:shadow-lg hover:scale-[1.03] bg-white/50 dark:bg-black/30 focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    previewLabel: "p-1.5 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent text-[10px] text-white font-medium",
    notes:
      "rounded-2xl bg-white/55 dark:bg-black/25 border-white/70 dark:border-white/10 text-slate-800 dark:text-slate-200",
    commitRow:
      "p-3 rounded-2xl bg-white/55 dark:bg-white/[0.05] border border-white/70 dark:border-white/10",
    commitSha: "text-blue-700 dark:text-blue-300",
    commitMsg: "text-slate-900 dark:text-slate-100",
    commitDate: "text-slate-600 dark:text-slate-400",
    footer: "border-white/70 dark:border-white/10 bg-white/45 dark:bg-white/[0.04]",
    sourceLink:
      "text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    closeFooterBtn:
      "px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 hover:bg-white dark:hover:bg-white/20 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50",
  },
  cyber: {
    backdrop: "bg-slate-950/70 dark:bg-[#02020a]/85",
    shell:
      "font-mono rounded-none bg-white dark:bg-[#050510] text-cyan-950 dark:text-cyan-100 border border-cyan-500 dark:border-[#00f0ff]/55 shadow-[0_0_32px_rgba(6,182,212,0.2)] dark:shadow-[0_0_40px_rgba(0,240,255,0.16)]",
    header:
      "p-4 sm:p-6 md:p-8 border-cyan-300 dark:border-[#00f0ff]/30 bg-cyan-50/85 dark:bg-[#070b18] bg-[linear-gradient(to_right,rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.08)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:2rem_2rem]",
    title: "text-base sm:text-2xl font-black uppercase tracking-wide text-cyan-950 dark:text-[#00f0ff]",
    versionPill:
      "px-2 py-0.5 text-[11px] sm:text-xs font-mono font-bold rounded-none uppercase tracking-wider bg-cyan-100 text-cyan-900 border-cyan-400 dark:bg-cyan-950/60 dark:text-[#00f0ff] dark:border-[#00f0ff]/50",
    badgePill:
      "px-2 py-0.5 text-[11px] sm:text-xs font-bold rounded-none uppercase tracking-wider bg-blue-50 text-blue-900 border-blue-300 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-500/40",
    metaRow: "text-[11px] sm:text-xs text-cyan-800 dark:text-cyan-300",
    langDot: "rounded-none bg-cyan-600 dark:bg-[#00f0ff]",
    starIcon: "text-cyan-600 dark:text-[#00f0ff]",
    forkIcon: "text-cyan-600 dark:text-cyan-400",
    forkPill:
      "rounded-none uppercase font-bold border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/40",
    closeHeaderBtn:
      "w-8 h-8 sm:w-9 sm:h-9 rounded-none border border-cyan-400 dark:border-[#00f0ff]/45 bg-transparent text-cyan-800 dark:text-[#00f0ff] hover:bg-cyan-700 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black focus:outline-none focus:ring-1 focus:ring-cyan-400",
    body: "bg-white dark:bg-[#050510] p-4 sm:p-8 space-y-5 sm:space-y-8",
    sectionHeading:
      "text-[11px] uppercase font-bold tracking-widest text-cyan-700 dark:text-[#00f0ff]",
    downloadWrap:
      "p-3.5 sm:p-5 border rounded-none bg-cyan-50/80 dark:bg-[#071220]/90 border-cyan-400 dark:border-[#00f0ff]/40 overflow-hidden max-w-full min-w-0",
    downloadIcon: "text-cyan-700 dark:text-[#00f0ff]",
    downloadTitle: "text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff]",
    downloadVersion:
      "px-2.5 py-0.5 text-xs font-mono font-semibold rounded-none uppercase tracking-wider text-cyan-900 dark:text-[#00f0ff] bg-cyan-100/80 dark:bg-cyan-950/60 border-cyan-400 dark:border-[#00f0ff]/40",
    downloadMeta: "text-xs text-cyan-800 dark:text-cyan-300",
    downloadSizeText: "text-cyan-950 dark:text-cyan-100",
    primaryBtn:
      "py-2.5 sm:py-3 px-3 sm:px-5 rounded-none bg-cyan-700 hover:bg-cyan-600 dark:bg-[#00f0ff] dark:hover:bg-white text-white dark:text-black text-[11px] sm:text-xs font-black uppercase tracking-wider border border-cyan-600 dark:border-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.22)] focus:outline-none focus:ring-1 focus:ring-cyan-400",
    primaryBtnBadge: "rounded-none bg-black/20 dark:bg-black/15 text-white dark:text-black",
    archBtn:
      "rounded-none font-bold uppercase tracking-wider bg-white dark:bg-black/60 border-cyan-400 dark:border-[#00f0ff]/50 text-cyan-900 dark:text-[#00f0ff] hover:bg-cyan-700 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black focus:outline-none focus:ring-1 focus:ring-cyan-400",
    archDivider: "border-cyan-300 dark:border-cyan-500/30",
    archHeading: "text-[11px] text-cyan-700 dark:text-cyan-400",
    archCard:
      "rounded-none bg-white dark:bg-black/60 hover:bg-cyan-100/80 dark:hover:bg-[#00f0ff]/10 border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-600 dark:hover:border-[#00f0ff] focus:outline-none focus:ring-1 focus:ring-cyan-400",
    archCardTitle: "text-cyan-950 dark:text-cyan-100 group-hover:text-cyan-700 dark:group-hover:text-[#00f0ff]",
    archCardFile: "text-cyan-700 dark:text-cyan-500",
    archCardSize: "text-cyan-800 dark:text-cyan-300",
    archCardIcon: "text-cyan-600 dark:text-cyan-500 group-hover:text-cyan-900 dark:group-hover:text-[#00f0ff]",
    prose: "text-xs sm:text-sm text-cyan-900 dark:text-cyan-200",
    chip:
      "px-2.5 py-1 rounded-none text-[11px] font-bold uppercase tracking-wider bg-cyan-50/70 dark:bg-cyan-950/30 text-cyan-900 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/35",
    previewHint: "text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-500",
    previewCard:
      "rounded-none border-cyan-400 dark:border-cyan-500/50 hover:border-cyan-700 dark:hover:border-[#00f0ff] bg-black focus:outline-none focus:ring-1 focus:ring-cyan-400",
    previewLabel: "p-1 bg-black/85 text-[9px] text-[#00f0ff] font-mono uppercase",
    notes:
      "rounded-none bg-cyan-50/50 dark:bg-black/60 border-cyan-300 dark:border-cyan-500/30 text-cyan-900 dark:text-cyan-200",
    commitRow:
      "p-3 border rounded-none bg-cyan-50/40 dark:bg-black/50 border-cyan-200 dark:border-cyan-500/20",
    commitSha: "text-cyan-700 dark:text-[#00f0ff]",
    commitMsg: "text-cyan-950 dark:text-cyan-100",
    commitDate: "text-cyan-700 dark:text-cyan-500",
    footer: "border-cyan-300 dark:border-[#00f0ff]/30 bg-cyan-50/80 dark:bg-[#070b18]",
    sourceLink:
      "text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-[#00f0ff] hover:text-cyan-950 dark:hover:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400",
    closeFooterBtn:
      "px-4 sm:px-5 py-2 rounded-none text-[11px] sm:text-xs font-black uppercase tracking-wider bg-transparent border border-cyan-500 dark:border-[#00f0ff]/60 text-cyan-900 dark:text-[#00f0ff] hover:bg-cyan-700 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black focus:outline-none focus:ring-1 focus:ring-cyan-400",
  },
  material3: {
    backdrop: "bg-slate-950/45 dark:bg-[#0b0e14]/75",
    shell:
      "font-(family-name:--md-sys-typescale-plain) rounded-[28px] sm:rounded-[32px] bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)]",
    header:
      "p-5 sm:p-8 border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)]",
    title:
      "text-xl sm:text-3xl font-bold tracking-tight text-[var(--md-sys-color-on-surface)] font-(family-name:--md-sys-typescale-brand)",
    versionPill:
      "px-3 py-1 text-[11px] sm:text-xs font-medium m3-tabular tabular-nums rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
    badgePill:
      "px-3 py-1 text-[11px] sm:text-xs font-medium rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]",
    metaRow: "text-xs text-[var(--md-sys-color-on-surface-variant)] m3-tabular tabular-nums",
    langDot: "rounded-full bg-[var(--md-sys-color-primary)]",
    starIcon: "text-[var(--md-sys-color-primary)]",
    forkIcon: "text-[var(--md-sys-color-on-surface-variant)]",
    forkPill:
      "rounded-full bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)]",
    closeHeaderBtn:
      "w-11 h-11 min-w-[44px] min-h-[44px] m3-morph-squircle m3-state-layer bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-secondary-container)] border border-[var(--md-sys-color-outline-variant)] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    body: "bg-[var(--md-sys-color-surface-container-high)] p-4 sm:p-7 space-y-4 sm:space-y-5",
    tile:
      "p-4 sm:p-5 rounded-[24px] bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)]/70 min-w-0 max-w-full overflow-hidden",
    sectionHeading:
      "m3-label-small text-[11px] uppercase font-semibold tracking-wider text-[var(--md-sys-color-on-surface-variant)] flex items-center gap-2",
    downloadWrap:
      "p-4 sm:p-5 rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] overflow-hidden max-w-full min-w-0",
    downloadIcon: "text-[var(--md-sys-color-primary)]",
    downloadTitle:
      "text-sm sm:text-base font-bold tracking-tight text-[var(--md-sys-color-on-surface)] font-(family-name:--md-sys-typescale-brand)",
    downloadVersion:
      "px-3 py-0.5 text-xs font-medium m3-tabular tabular-nums text-[var(--md-sys-color-on-primary-container)] bg-[var(--md-sys-color-primary-container)] rounded-full",
    downloadMeta: "text-xs text-[var(--md-sys-color-on-surface-variant)] m3-tabular tabular-nums",
    downloadSizeText: "text-[var(--md-sys-color-on-surface)] font-semibold m3-tabular tabular-nums",
    primaryBtn:
      "min-h-[44px] py-2.5 sm:py-3 px-5 m3-morph-squircle m3-state-layer bg-[var(--md-sys-color-primary)] hover:opacity-95 text-[var(--md-sys-color-on-primary)] text-xs sm:text-sm font-semibold focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    primaryBtnBadge:
      "rounded-full bg-[var(--md-sys-color-on-primary)]/15 text-[var(--md-sys-color-on-primary)] m3-tabular tabular-nums",
    archBtn:
      "min-h-[44px] border-transparent font-semibold focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    archBtnIdle:
      "m3-morph-squircle m3-state-layer bg-[var(--md-sys-color-secondary-container)] hover:bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-secondary-container)] hover:text-[var(--md-sys-color-on-tertiary-container)]",
    archBtnActive:
      "m3-morph-squircle bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
    archDivider: "border-[var(--md-sys-color-outline-variant)]",
    archHeading: "m3-label-small text-[11px] text-[var(--md-sys-color-on-surface-variant)]",
    archCard:
      "min-h-[44px] rounded-2xl bg-[var(--md-sys-color-surface-container)] hover:bg-[var(--md-sys-color-secondary-container)] border-[var(--md-sys-color-outline-variant)] hover:border-transparent transition-all duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    archCardTitle:
      "text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-on-secondary-container)]",
    archCardFile:
      "text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-secondary-container)]/80",
    archCardSize:
      "text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-on-secondary-container)] m3-tabular tabular-nums",
    archCardIcon:
      "text-[var(--md-sys-color-primary)] group-hover:text-[var(--md-sys-color-on-secondary-container)]",
    prose: "text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] font-normal",
    chip:
      "px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border-transparent",
    previewHint: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",
    previewCard:
      "rounded-[20px] border-[var(--md-sys-color-outline-variant)] hover:border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-surface-container-low)] duration-[420ms] ease-[cubic-bezier(0.38,1.21,0.22,1)] hover:scale-[1.03] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    previewLabel:
      "p-2 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent text-[10px] text-white font-medium",
    notes:
      "rounded-2xl bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)]",
    commitRow:
      "p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70",
    commitSha: "text-[var(--md-sys-color-primary)] m3-tabular tabular-nums",
    commitMsg: "text-[var(--md-sys-color-on-surface)]",
    commitDate: "text-[var(--md-sys-color-on-surface-variant)] m3-tabular tabular-nums",
    footer: "border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)]",
    sourceLink:
      "min-h-[44px] px-4 py-2 m3-morph-squircle m3-state-layer text-xs sm:text-sm font-semibold text-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary-container)] hover:text-[var(--md-sys-color-on-primary-container)] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    closeFooterBtn:
      "min-h-[44px] px-6 py-2 m3-morph-squircle m3-state-layer text-xs sm:text-sm font-semibold bg-[var(--md-sys-color-secondary-container)] hover:bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-secondary-container)] hover:text-[var(--md-sys-color-on-primary)] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
  },
};

const TAB_BAR_STYLES = {
  minimal: {
    wrap: "inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800",
    idle: "px-3 py-1.5 rounded-md text-xs font-medium text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white transition-colors",
    active: "px-3 py-1.5 rounded-md text-xs font-semibold bg-white dark:bg-[#0a0a0a] text-slate-950 dark:text-white shadow-xs border border-slate-200 dark:border-neutral-700",
  },
  bento: {
    wrap: "inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/75 dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800",
    idle: "px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white transition-colors",
    active: "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#111] text-indigo-600 dark:text-indigo-400 shadow-xs",
  },
  glass: {
    wrap: "inline-flex items-center gap-1.5 p-1 rounded-full bg-white/50 dark:bg-white/[0.06] border border-white/75 dark:border-white/15 backdrop-blur-md",
    idle: "px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors",
    active: "px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm",
  },
  cyber: {
    wrap: "inline-flex items-center gap-1 p-1 rounded-none bg-cyan-50/70 dark:bg-black/70 border border-cyan-400 dark:border-[#00f0ff]/40",
    idle: "px-3 py-1.5 rounded-none text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-400 hover:text-cyan-950 dark:hover:text-[#00f0ff] transition-colors",
    active: "px-3 py-1.5 rounded-none text-[11px] font-mono font-black uppercase tracking-wider bg-cyan-700 dark:bg-[#00f0ff] text-white dark:text-black",
  },
  material3: {
    wrap: "m3-connected-group p-1 rounded-full bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)]",
    idle: "m3-connected-item min-h-[38px] px-4 py-1.5 text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
    active: "m3-connected-item min-h-[38px] px-4 py-1.5 text-xs font-semibold bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]",
  },
};

export default function ProjectDetailModal({ project, onClose, variant = "minimal" }) {
  const projectKey = project ? project.id || project.name : null;
  const [trackedProjectKey, setTrackedProjectKey] = useState(projectKey);
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [showAllAssets, setShowAllAssets] = useState(false);
  const [activeTab, setActiveTab] = useState("specs");

  if (projectKey !== trackedProjectKey) {
    setTrackedProjectKey(projectKey);
    setSelectedScreenshot(null);
    setShowAllAssets(false);
    setActiveTab("specs");
  }

  const isOpen = Boolean(project);
  const v = normalizeVariant(variant);
  const isCyber = v === "cyber";
  const isBento = v === "bento";
  const isGlass = v === "glass";
  const isMinimal = v === "minimal";
  const isMaterial3 = v === "material3";
  const s = MODAL_STYLES[v];

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedScreenshot) {
          setSelectedScreenshot(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, selectedScreenshot]);

  if (!project || typeof document === "undefined") return null;

  const release = project.latestRelease;
  const assets = release?.allAssets || [];
  const primaryAsset = release?.primaryAsset;
  const hasMultipleAssets = assets.length > 1;
  const previews = project.previews || [];
  const commits = project.recentCommits || [];
  const hasTechStack = Boolean(project.techStack && project.techStack.length > 0);
  const hasReadme = Boolean(project.readme && project.readme.trim().length > 0);
  const tabStyles = TAB_BAR_STYLES[v] || TAB_BAR_STYLES.minimal;
  const currentTab = hasReadme ? activeTab : "specs";

  const renderSectionHeading = (label) => (
    <h3 className={`${s.sectionHeading} ${isBento || isCyber ? "mb-2.5" : "mb-3"}`}>
      {isGlass && <span className="w-4 h-px bg-slate-400 dark:bg-slate-500 shrink-0" />}
      {isBento && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />}
      {isMaterial3 && <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-primary)] shrink-0" />}
      <span>{label}</span>
    </h3>
  );

  const overviewSection = (
    <div className={isBento || isGlass || isMaterial3 ? `${s.tile} ${isBento ? "flex-1" : ""}` : isMinimal ? (primaryAsset ? s.sectionWrap : "") : ""}>
      {renderSectionHeading(isCyber ? "// ARCHITECTURE_OVERVIEW" : "Architecture & Overview")}
      <p className={`leading-relaxed break-words ${s.prose}`}>
        {project.summary || project.description || "An exploration of robust software engineering and system design."}
      </p>
    </div>
  );

  const techStackSection = hasTechStack ? (
    <div className={isBento || isGlass || isMaterial3 ? `${s.tile} ${isBento ? "flex-1" : ""}` : isMinimal ? s.sectionWrap : ""}>
      {renderSectionHeading(isCyber ? "// TECH_STACK" : "Technologies & Standards")}
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech, tIdx) => (
          <span key={tIdx} className={`border max-w-full break-words ${s.chip}`}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  ) : null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center p-2.5 sm:p-6 backdrop-blur-md overflow-y-auto overscroll-contain ${s.backdrop}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.customTitle || project.name}
        className={`relative z-10 w-full min-w-0 max-w-3xl modal-max-h my-auto flex flex-col overflow-hidden ${s.shell}`}
        onClick={(e) => e.stopPropagation()}
      >
        {isCyber && (
          <div className="shrink-0 h-[2px] w-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-500/20 dark:from-[#00f0ff] dark:via-[#00f0ff]/70 dark:to-transparent" />
        )}

        {/* Modal Header */}
        <div className={`shrink-0 flex items-start justify-between gap-2 border-b min-w-0 ${s.header}`}>
          <div className="space-y-2 min-w-0 flex-1">
            {isCyber && (
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-600 dark:bg-[#00f0ff] animate-pulse shrink-0" />
                <span>// INSPECT_NODE</span>
              </div>
            )}
            {isMinimal && (
              <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 dark:text-neutral-500">
                Project Brief
              </p>
            )}
            {isMaterial3 && (
              <p className="m3-label-small uppercase tracking-[0.14em] text-[var(--md-sys-color-primary)] font-semibold">
                Project Specification
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <h2 className={`break-words [overflow-wrap:anywhere] min-w-0 max-w-full ${s.title}`}>
                {project.customTitle || project.name}
              </h2>
              {project.version && (
                <span className={`truncate inline-block max-w-full sm:max-w-[260px] ${s.versionPill}`}>
                  {project.version}
                </span>
              )}
              {project.badge && (
                <span className={`truncate inline-block max-w-full sm:max-w-[220px] ${s.badgePill}`}>
                  {project.badge}
                </span>
              )}
            </div>
            <div className={`flex flex-wrap items-center gap-3 ${s.metaRow}`}>
              {project.language && (
                <span className="flex items-center gap-1.5 font-medium">
                  <span className={`w-2 h-2 shrink-0 ${s.langDot}`} />
                  {project.language}
                </span>
              )}
              {project.stargazers_count !== undefined && (
                <span className="flex items-center gap-1">
                  <IconStar className={`w-3.5 h-3.5 ${s.starIcon}`} />
                  <span>{project.stargazers_count} stars</span>
                </span>
              )}
              {project.forks_count !== undefined && (
                <span className="flex items-center gap-1">
                  <IconFork className={`w-3.5 h-3.5 ${s.forkIcon}`} />
                  <span>{project.forks_count} forks</span>
                </span>
              )}
              {project.fork && (
                <span className={`px-2 py-0.5 ${isMaterial3 ? "" : "font-mono "}text-[11px] ${s.forkPill}`}>
                  {isCyber ? "FORK" : "Fork"}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`flex items-center justify-center transition-colors cursor-pointer shrink-0 ${s.closeHeaderBtn}`}
            title="Close modal (Esc)"
            aria-label="Close modal"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div
          className={`flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden overscroll-contain custom-scrollbar max-w-full ${s.body}`}
        >
          {/* View Mode Switcher when README.md is present */}
          {hasReadme && (
            <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
              <div role="tablist" aria-label="Project details view" className={tabStyles.wrap}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={currentTab === "specs"}
                  data-selected={currentTab === "specs"}
                  onClick={() => setActiveTab("specs")}
                  className={`inline-flex items-center gap-1.5 cursor-pointer ${
                    currentTab === "specs" ? tabStyles.active : tabStyles.idle
                  }`}
                >
                  <IconLayers className="w-3.5 h-3.5 shrink-0" />
                  <span>{isCyber ? "SPECS_&_BINARIES" : "Specs & Binaries"}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={currentTab === "readme"}
                  data-selected={currentTab === "readme"}
                  onClick={() => setActiveTab("readme")}
                  className={`inline-flex items-center gap-1.5 cursor-pointer ${
                    currentTab === "readme" ? tabStyles.active : tabStyles.idle
                  }`}
                >
                  <IconFileText className="w-3.5 h-3.5 shrink-0" />
                  <span>README.md</span>
                </button>
              </div>
            </div>
          )}

          {currentTab === "readme" && hasReadme ? (
            <div className={isBento || isGlass || isMaterial3 ? s.tile : isMinimal ? "" : ""}>
              <MarkdownRenderer content={project.readme} variant={v} />
            </div>
          ) : (
          <>
          {/* Direct Release / APK Download Banner */}
          {primaryAsset && (
            <div className={s.downloadWrap}>
              <div className="flex flex-col gap-3 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="shrink-0">
                      {release?.hasApk ? (
                        <IconAndroid className={`w-5 h-5 ${s.downloadIcon}`} />
                      ) : (
                        <IconBox className={`w-5 h-5 ${s.downloadIcon}`} />
                      )}
                    </span>
                    <h3 className={`font-bold break-words min-w-0 ${s.downloadTitle}`}>
                      {isCyber
                        ? release?.hasApk
                          ? "DIRECT_APK_INSTALL"
                          : "RELEASE_ASSET_BINARY"
                        : release?.hasApk
                          ? "Direct APK Installation"
                          : "Official Release Asset"}
                    </h3>
                  </div>
                  {(project.version || release?.tagName) && (
                    <span className={`self-start sm:self-auto max-w-full truncate inline-block ${s.downloadVersion}`}>
                      {project.version || release?.tagName}
                    </span>
                  )}
                </div>

                <p className={`flex flex-wrap items-center ${s.downloadMeta}`}>
                  <span>{primaryAsset.arch} package ready to download</span>
                  <span className="mx-1.5 opacity-40">•</span>
                  <span className={`font-mono font-medium ${s.downloadSizeText}`}>
                    {primaryAsset.sizeFormatted}
                  </span>
                </p>

                <div className="flex flex-col sm:flex-row items-stretch gap-2.5 pt-1 min-w-0">
                  <a
                    href={primaryAsset.downloadUrl}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full sm:w-auto sm:flex-1 active:scale-[0.98] transition-all flex items-center justify-between gap-2 cursor-pointer min-w-0 ${s.primaryBtn}`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <IconDownload className="w-4 h-4 shrink-0 text-current" />
                      {isCyber ? (
                        <span className="truncate">
                          {release?.hasApk ? "GET_APK" : "GET_ASSET"}
                          <span className="hidden sm:inline opacity-80"> ({primaryAsset.arch})</span>
                        </span>
                      ) : (
                        <span className="truncate">
                          Download {primaryAsset.arch} {release?.hasApk ? "APK" : "Asset"}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] sm:text-xs font-mono font-medium shrink-0 whitespace-nowrap px-2 py-0.5 ${s.primaryBtnBadge}`}
                    >
                      {primaryAsset.sizeFormatted}
                    </span>
                  </a>

                  {hasMultipleAssets && (
                    <button
                      type="button"
                      onClick={() => setShowAllAssets(!showAllAssets)}
                      aria-expanded={showAllAssets}
                      className={`w-full sm:w-auto py-2.5 sm:py-3 px-4 text-xs transition-colors whitespace-nowrap text-center cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 border ${
                        isMaterial3
                          ? showAllAssets
                            ? s.archBtnActive
                            : s.archBtnIdle
                          : ""
                      } ${s.archBtn}`}
                      title="View all device architectures"
                    >
                      <span className={isMaterial3 ? "m3-tabular tabular-nums" : ""}>
                        {isCyber ? `ARCHS (${assets.length})` : `Architectures (${assets.length})`}
                      </span>
                      {showAllAssets ? (
                        <IconChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <IconChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Multi-Architecture Download Selector */}
              {showAllAssets && hasMultipleAssets && (
                <div className={`mt-4 pt-4 border-t ${s.archDivider}`}>
                  <h4 className={`font-bold uppercase tracking-wider mb-3 ${s.archHeading}`}>
                    {isCyber ? "// AVAILABLE_ARCH_BUILDS" : "Available Architecture Builds:"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
                    {assets.map((asset, aIdx) => (
                      <a
                        key={aIdx}
                        href={asset.downloadUrl}
                        download
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center justify-between gap-2 p-2.5 border transition-colors group min-w-0 max-w-full overflow-hidden ${s.archCard}`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className={`text-xs font-semibold truncate ${s.archCardTitle}`}>
                            {asset.arch}
                          </p>
                          <p className={`text-[11px] font-mono truncate ${s.archCardFile}`}>
                            {asset.name}
                          </p>
                        </div>
                        <span className={`text-[11px] font-mono shrink-0 whitespace-nowrap flex items-center gap-1 ${s.archCardSize}`}>
                          <span>{asset.sizeFormatted}</span>
                          <IconDownload className={`w-3.5 h-3.5 transition-colors ${s.archCardIcon}`} />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Overview + Tech Stack (modular 2-col Bento grid for Bento theme) */}
          {isBento && hasTechStack ? (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 min-w-0">
              <div className="sm:col-span-7 min-w-0 flex flex-col">{overviewSection}</div>
              <div className="sm:col-span-5 min-w-0 flex flex-col">{techStackSection}</div>
            </div>
          ) : (
            <>
              {overviewSection}
              {techStackSection}
            </>
          )}

          {/* Screenshot Gallery - ONLY shown when previews exist */}
          {previews.length > 0 && (
            <div className={isBento || isGlass || isMaterial3 ? s.tile : isMinimal ? s.sectionWrap : "max-w-full overflow-hidden"}>
              <div className="flex items-center justify-between gap-2 mb-3 min-w-0">
                <h3 className={`truncate min-w-0 ${s.sectionHeading}`}>
                  {isGlass && <span className="w-4 h-px bg-slate-400 dark:bg-slate-500 shrink-0" />}
                  {isBento && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />}
                  {isMaterial3 && <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-primary)] shrink-0" />}
                  <span className={`truncate ${isMaterial3 ? "m3-tabular tabular-nums" : ""}`}>
                    {isCyber
                      ? `// SCREENSHOT_BUFFERS (${previews.length})`
                      : `Application Screenshots (${previews.length})`}
                  </span>
                </h3>
                <span className={`shrink-0 hidden sm:inline ${s.previewHint}`}>
                  {isCyber ? "CLICK_TO_EXPAND" : "Click any image to expand"}
                </span>
                <span className={`shrink-0 sm:hidden ${s.previewHint}`}>
                  {isCyber ? "TAP_TO_EXPAND" : "Tap to expand"}
                </span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar max-w-full [-webkit-overflow-scrolling:touch]">
                {previews.map((prev, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => setSelectedScreenshot(prev)}
                    className={`group relative shrink-0 w-28 sm:w-36 aspect-[9/16] overflow-hidden border transition-all text-left cursor-pointer ${s.previewCard}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prev.url}
                      alt={prev.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className={`absolute inset-x-0 bottom-0 truncate ${s.previewLabel}`}>
                      {prev.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Release Notes / Body (if available) */}
          {release?.body && (
            <div className={isBento || isGlass || isMaterial3 ? s.tile : isMinimal ? s.sectionWrap : ""}>
              {renderSectionHeading(isCyber ? "// RELEASE_NOTES" : "Release Notes")}
              <div
                className={`p-4 border font-mono text-xs max-h-48 overflow-y-auto whitespace-pre-wrap break-words [overflow-wrap:anywhere] leading-relaxed custom-scrollbar ${s.notes}`}
              >
                {release.body}
              </div>
            </div>
          )}

          {/* Recent Git Commits Timeline */}
          {commits.length > 0 && (
            <div className={isBento || isGlass || isMaterial3 ? s.tile : isMinimal ? s.sectionWrap : ""}>
              {renderSectionHeading(isCyber ? "// COMMITS_TELEMETRY" : "Recent Git Commits")}
              <div className={isMinimal ? "divide-y divide-slate-100 dark:divide-neutral-900" : "space-y-2"}>
                {commits.map((commitData, cIdx) => (
                  <div
                    key={commitData.sha || cIdx}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-xs min-w-0 overflow-hidden ${s.commitRow}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span className={`font-mono text-[11px] shrink-0 font-semibold ${s.commitSha}`}>
                        {commitData.sha?.substring(0, 7)}
                      </span>
                      <p className={`font-medium truncate min-w-0 flex-1 ${s.commitMsg}`}>
                        {commitData.commit?.message?.split("\n")[0]}
                      </p>
                    </div>
                    {commitData.commit?.author?.date && (
                      <span className={`text-[11px] shrink-0 font-mono self-end sm:self-auto ${s.commitDate}`}>
                        {new Date(commitData.commit.author.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          </>
          )}
        </div>

        {/* Modal Footer */}
        <div
          className={`shrink-0 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6 border-t min-w-0 ${s.footer}`}
        >
          {project.html_url ? (
            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 transition-colors min-w-0 ${s.sourceLink}`}
            >
              <span className="truncate">{isCyber ? "VIEW_SOURCE" : "View Source on GitHub"}</span>
              <IconExternal className="w-3.5 h-3.5 shrink-0" />
            </a>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onClose}
            className={`transition-colors cursor-pointer shrink-0 ml-auto ${s.closeFooterBtn}`}
          >
            {isCyber ? "CLOSE" : "Close"}
          </button>
        </div>
      </div>

      <ScreenshotModal
        image={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        variant={v}
      />
    </div>,
    document.body
  );
}
