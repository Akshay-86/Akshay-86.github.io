"use client";

import React, { useEffect } from "react";
import { IconClose } from "./Icons";

export default function ScreenshotModal({ image, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col items-center bg-slate-900/95 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl min-w-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950/80 border-b border-slate-800 text-white min-w-0">
          <span className="font-mono text-xs text-slate-300 font-bold truncate min-w-0 flex-1 pr-2">
            {image.title || "Preview Screenshot"}
          </span>
          <button
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="text-slate-400 hover:text-white w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Image Display */}
        <div className="p-2 sm:p-4 flex items-center justify-center max-h-[80vh] w-full max-w-full overflow-auto custom-scrollbar [WebkitOverflowScrolling:touch]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.url}
            alt={image.title || "Screenshot preview"}
            className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
