"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { IconClose } from "./Icons";

const SUPPORTED_VARIANTS = new Set(["minimal", "bento", "glass", "cyber", "material3"]);

function normalizeVariant(variant) {
  return SUPPORTED_VARIANTS.has(variant) ? variant : "minimal";
}

const SCREENSHOT_STYLES = {
  minimal: {
    backdrop: "bg-black/65",
    shell:
      "font-sans rounded-lg bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800",
    header:
      "bg-white dark:bg-[#0a0a0a] border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white",
    title: "font-sans text-xs font-semibold tracking-tight text-slate-900 dark:text-white",
    close:
      "rounded-md border border-slate-200 dark:border-neutral-800 text-slate-500 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-900 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-1 focus:ring-slate-400",
    body: "bg-slate-50 dark:bg-[#050505]",
    img: "rounded-md border border-slate-200 dark:border-neutral-800",
  },
  bento: {
    backdrop: "bg-black/75",
    shell:
      "font-sans rounded-[2rem] bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-neutral-800 shadow-2xl",
    header:
      "bg-white dark:bg-[#111] border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white px-4 sm:px-6",
    title: "font-sans text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white",
    close:
      "rounded-xl bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
    body: "bg-slate-100 dark:bg-[#080808] p-3 sm:p-4",
    imgWrap:
      "bg-white dark:bg-[#141414] border border-slate-200 dark:border-neutral-800 rounded-2xl p-2 sm:p-3 flex items-center justify-center max-w-full",
    img: "rounded-xl",
  },
  glass: {
    backdrop: "bg-slate-950/50 dark:bg-slate-950/75",
    shell:
      "font-sans rounded-[2.5rem] bg-white/88 dark:bg-[#0b1120]/78 backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-2xl",
    header:
      "bg-white/50 dark:bg-white/[0.04] border-white/70 dark:border-white/10 text-slate-900 dark:text-white px-5 sm:px-6",
    title: "font-sans text-xs sm:text-sm font-semibold text-slate-900 dark:text-white",
    close:
      "rounded-full bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/20 hover:text-slate-950 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50",
    body: "bg-gradient-to-b from-blue-50/40 via-transparent to-indigo-50/40 dark:from-blue-950/20 dark:via-transparent dark:to-indigo-950/20",
    img: "rounded-2xl border border-white/70 dark:border-white/15 shadow-xl",
  },
  cyber: {
    backdrop: "bg-slate-950/75 dark:bg-[#02020a]/85",
    shell:
      "font-mono rounded-none bg-white dark:bg-[#050510] border border-cyan-500 dark:border-[#00f0ff]/55 shadow-[0_0_32px_rgba(6,182,212,0.2)] dark:shadow-[0_0_40px_rgba(0,240,255,0.16)]",
    header:
      "bg-cyan-50/90 dark:bg-[#070b18] border-cyan-300 dark:border-[#00f0ff]/30 text-cyan-950 dark:text-[#00f0ff]",
    title: "font-mono text-xs font-bold uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff]",
    close:
      "rounded-none border border-cyan-400 dark:border-[#00f0ff]/45 text-cyan-800 dark:text-[#00f0ff] hover:bg-cyan-700 dark:hover:bg-[#00f0ff] hover:text-white dark:hover:text-black focus:outline-none focus:ring-1 focus:ring-cyan-400",
    body:
      "bg-cyan-50/40 dark:bg-black/70 bg-[linear-gradient(to_right,rgba(6,182,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(0,240,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.04)_1px,transparent_1px)] bg-[size:2rem_2rem]",
    img: "rounded-none border border-cyan-300 dark:border-cyan-500/35 shadow-lg",
  },
  material3: {
    backdrop: "bg-slate-950/45 dark:bg-[#0b0e14]/75",
    shell:
      "font-(family-name:--md-sys-typescale-plain) rounded-[28px] bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)]",
    header:
      "bg-[var(--md-sys-color-surface-container-high)] border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] px-4 sm:px-6",
    title:
      "text-sm sm:text-base font-bold tracking-tight text-[var(--md-sys-color-on-surface)] font-(family-name:--md-sys-typescale-brand)",
    close:
      "rounded-full bg-[var(--md-sys-color-secondary-container)] hover:bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-secondary-container)] hover:text-[var(--md-sys-color-on-primary)] transition-all duration-[420ms] ease-[cubic-bezier(0.38,1.21,0.22,1)] focus:outline-none focus-visible:outline-solid focus-visible:outline-[3px] focus-visible:outline-[var(--md-sys-color-primary)] focus-visible:outline-offset-2",
    body: "bg-[var(--md-sys-color-surface-container-high)] p-3 sm:p-4",
    imgWrap:
      "bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] rounded-[22px] p-2 sm:p-3 flex items-center justify-center max-w-full",
    img: "rounded-2xl",
  },
};

export default function ScreenshotModal({ image, onClose, variant = "minimal" }) {
  const isOpen = Boolean(image);
  const v = normalizeVariant(variant);
  const isCyber = v === "cyber";
  const isBento = v === "bento";
  const isMaterial3 = v === "material3";
  const s = SCREENSHOT_STYLES[v];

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
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!image || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-6 overflow-y-auto overscroll-contain backdrop-blur-md ${s.backdrop}`}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={image.title || "Screenshot preview"}
        className={`relative w-full min-w-0 max-w-4xl modal-max-h my-auto flex flex-col items-center overflow-hidden ${s.shell}`}
        onClick={(e) => e.stopPropagation()}
      >
        {isCyber && (
          <div className="shrink-0 h-[2px] w-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-500/20 dark:from-[#00f0ff] dark:via-[#00f0ff]/70 dark:to-transparent" />
        )}

        {/* Header bar */}
        <div
          className={`shrink-0 w-full flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b min-w-0 ${s.header}`}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {isCyber && (
              <span className="w-1.5 h-1.5 bg-cyan-600 dark:bg-[#00f0ff] shrink-0" />
            )}
            {isBento && (
              <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
            )}
            {isMaterial3 && (
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--md-sys-color-primary)] shrink-0" />
            )}
            <span className={`truncate min-w-0 ${s.title}`}>
              {isCyber
                ? `// ${image.title || "PREVIEW_BUFFER"}`
                : image.title || "Preview Screenshot"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className={`${
              isMaterial3
                ? "min-w-[44px] h-11 px-3.5 sm:px-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold"
                : "w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center"
            } transition-colors shrink-0 cursor-pointer ${s.close}`}
          >
            <IconClose className="w-4 h-4 shrink-0" />
            {isMaterial3 && <span>Close</span>}
          </button>
        </div>

        {/* Image Display */}
        <div
          className={`flex-1 min-h-0 p-2 sm:p-4 flex items-center justify-center w-full max-w-full overflow-auto overscroll-contain custom-scrollbar [-webkit-overflow-scrolling:touch] ${s.body}`}
        >
          {isBento || isMaterial3 ? (
            <div className={s.imgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.title || "Screenshot preview"}
                className={`${
                  isMaterial3
                    ? "max-h-[calc(100dvh-9.5rem)] sm:max-h-[calc(100dvh-11.5rem)]"
                    : "max-h-[calc(100dvh-8.5rem)] sm:max-h-[calc(100dvh-11rem)]"
                } max-w-full w-auto h-auto object-contain ${s.img}`}
              />
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={image.url}
              alt={image.title || "Screenshot preview"}
              className={`screenshot-img-max-h max-w-full w-auto h-auto object-contain ${s.img}`}
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
