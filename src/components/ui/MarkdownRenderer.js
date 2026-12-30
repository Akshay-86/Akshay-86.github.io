"use client";

import React, { useMemo, useState } from "react";

const SUPPORTED_VARIANTS = new Set([
  "material3",
  "minimal",
  "bento",
  "glass",
  "cyber",
  "terminal",
]);

function normalizeVariant(variant) {
  return SUPPORTED_VARIANTS.has(variant) ? variant : "minimal";
}

/**
 * Validates Markdown link and image URLs.
 * Allows only http:, https:, root-relative (/... excluding //), and #anchors.
 * Blocks javascript:, data:, vbscript:, file:, and protocol-relative URLs.
 */
export function sanitizeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const cleaned = rawUrl.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!cleaned) return null;

  if (cleaned.startsWith("#")) {
    return cleaned;
  }

  if (cleaned.startsWith("/") && !cleaned.startsWith("//")) {
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Strips HTML comments (<!-- ... -->) outside fenced code blocks
 * and normalizes line endings.
 */
function stripHtmlCommentsOutsideCode(line, state) {
  let out = "";
  let i = 0;

  while (i < line.length) {
    if (state.inComment) {
      const endIdx = line.indexOf("-->", i);
      if (endIdx === -1) {
        return out;
      }
      state.inComment = false;
      i = endIdx + 3;
      continue;
    }

    const startIdx = line.indexOf("<!--", i);
    if (startIdx === -1) {
      out += line.slice(i);
      break;
    }

    out += line.slice(i, startIdx);
    const endIdx = line.indexOf("-->", startIdx + 4);
    if (endIdx === -1) {
      state.inComment = true;
      break;
    }
    i = endIdx + 3;
  }

  return out;
}

function isHorizontalRule(line) {
  return /^\s*(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})\s*$/.test(line);
}

function parseFenceOpen(line) {
  const match = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
  if (!match) return null;
  const fence = match[1];
  const info = match[2].trim();
  // Backtick fences cannot contain backticks in the info string per CommonMark
  if (fence[0] === "`" && info.includes("`")) return null;
  const lang = info.split(/\s+/)[0] || "";
  return {
    char: fence[0],
    length: fence.length,
    lang,
  };
}

function isFenceClose(line, fence) {
  const trimmed = line.trim();
  if (!trimmed.startsWith(fence.char.repeat(fence.length))) return false;
  for (let i = 0; i < trimmed.length; i += 1) {
    if (trimmed[i] !== fence.char) return false;
  }
  return trimmed.length >= fence.length;
}

function parseHeading(line) {
  const match = line.match(/^\s{0,3}(#{1,6})\s+(.*)$/);
  if (!match) return null;
  const level = Math.min(match[1].length, 4);
  const text = match[2].replace(/\s+#+\s*$/, "").trim();
  if (!text) return null;
  return { level, text };
}

function splitTableCells(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) {
    trimmed = trimmed.slice(0, -1);
  }

  const cells = [];
  let current = "";
  for (let i = 0; i < trimmed.length; i += 1) {
    if (trimmed[i] === "\\" && trimmed[i + 1] === "|") {
      current += "|";
      i += 1;
      continue;
    }
    if (trimmed[i] === "|") {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += trimmed[i];
  }
  cells.push(current.trim());
  return cells;
}

function parseTableSeparator(line) {
  if (!line || !line.includes("|")) return null;
  const cells = splitTableCells(line);
  if (cells.length === 0) return null;

  const alignments = [];
  for (const cell of cells) {
    if (!/^:?-{2,}:?$/.test(cell)) {
      return null;
    }
    if (cell.startsWith(":") && cell.endsWith(":")) {
      alignments.push("center");
    } else if (cell.endsWith(":")) {
      alignments.push("right");
    } else {
      alignments.push("left");
    }
  }
  return alignments;
}

function parseListLine(line) {
  const ulMatch = line.match(/^(\s*)[-*+]\s+(.*)$/);
  if (ulMatch) {
    const indent = ulMatch[1].replace(/\t/g, "  ").length;
    const rawText = ulMatch[2];
    const taskMatch = rawText.match(/^\[([ xX])\]\s+(.*)$/);
    if (taskMatch) {
      return {
        ordered: false,
        indent,
        task: true,
        checked: taskMatch[1].toLowerCase() === "x",
        text: taskMatch[2],
      };
    }
    return {
      ordered: false,
      indent,
      task: false,
      checked: false,
      text: rawText,
    };
  }

  const olMatch = line.match(/^(\s*)(\d+)\.\s+(.*)$/);
  if (olMatch) {
    const indent = olMatch[1].replace(/\t/g, "  ").length;
    return {
      ordered: true,
      start: Number(olMatch[2]) || 1,
      indent,
      task: false,
      checked: false,
      text: olMatch[3],
    };
  }

  return null;
}

function isBlockStarter(lines, idx) {
  const line = lines[idx];
  if (line == null || line.trim() === "") return true;
  if (parseFenceOpen(line)) return true;
  if (parseHeading(line)) return true;
  if (isHorizontalRule(line)) return true;
  if (/^\s*>/.test(line)) return true;
  if (parseListLine(line)) return true;
  if (line.includes("|") && idx + 1 < lines.length && parseTableSeparator(lines[idx + 1])) {
    return true;
  }
  return false;
}

/**
 * Parses a Markdown string into structured AST blocks.
 */
export function parseMarkdownBlocks(markdown = "") {
  if (typeof markdown !== "string" || !markdown.trim()) return [];

  const rawLines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const lines = [];
  const commentState = { inComment: false };
  let fenceState = null;

  for (const rawLine of rawLines) {
    if (fenceState) {
      lines.push(rawLine);
      if (isFenceClose(rawLine, fenceState)) {
        fenceState = null;
      }
      continue;
    }

    const fenceOpen = parseFenceOpen(rawLine);
    if (fenceOpen && !commentState.inComment) {
      fenceState = fenceOpen;
      lines.push(rawLine);
      continue;
    }

    const stripped = stripHtmlCommentsOutsideCode(rawLine, commentState);
    // Skip lines that became empty solely because a comment spanned them
    if (commentState.inComment && stripped.trim() === "") {
      continue;
    }
    lines.push(stripped);
  }

  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line || line.trim() === "") {
      i += 1;
      continue;
    }

    // 1. Fenced code block
    const fence = parseFenceOpen(line);
    if (fence) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !isFenceClose(lines[i], fence)) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1; // consume closing fence
      blocks.push({
        type: "code",
        lang: fence.lang || "text",
        code: codeLines.join("\n"),
      });
      continue;
    }

    // 2. Heading
    const heading = parseHeading(line);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading.level,
        text: heading.text,
      });
      i += 1;
      continue;
    }

    // 3. Horizontal rule
    if (isHorizontalRule(line)) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    // 4. Table
    if (line.includes("|") && i + 1 < lines.length) {
      const alignments = parseTableSeparator(lines[i + 1]);
      if (alignments) {
        const headers = splitTableCells(line);
        const rows = [];
        i += 2;
        while (
          i < lines.length &&
          lines[i].trim() !== "" &&
          lines[i].includes("|") &&
          !parseFenceOpen(lines[i])
        ) {
          rows.push(splitTableCells(lines[i]));
          i += 1;
        }
        blocks.push({
          type: "table",
          headers,
          alignments,
          rows,
        });
        continue;
      }
    }

    // 5. Blockquote
    if (/^\s*>/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      blocks.push({
        type: "blockquote",
        blocks: parseMarkdownBlocks(quoteLines.join("\n")),
      });
      continue;
    }

    // 6. Ordered / Unordered / Task List
    const firstList = parseListLine(line);
    if (firstList) {
      const baseOrdered = firstList.ordered;
      const baseIndent = firstList.indent;
      const items = [];

      while (i < lines.length) {
        const item = parseListLine(lines[i]);
        if (!item) break;
        if (item.indent <= baseIndent && item.ordered !== baseOrdered) break;

        if (item.indent > baseIndent && items.length > 0) {
          const nestedLines = [];
          const nestedIndent = item.indent;
          while (i < lines.length) {
            const nextItem = parseListLine(lines[i]);
            if (nextItem && nextItem.indent >= nestedIndent) {
              nestedLines.push(lines[i].slice(Math.min(lines[i].length, baseIndent + 2)));
              i += 1;
            } else if (
              lines[i].trim() !== "" &&
              !isBlockStarter(lines, i) &&
              /^\s{2,}/.test(lines[i])
            ) {
              nestedLines.push(lines[i].slice(Math.min(lines[i].length, baseIndent + 2)));
              i += 1;
            } else {
              break;
            }
          }
          items[items.length - 1].children = parseMarkdownBlocks(nestedLines.join("\n"));
          continue;
        }

        const textLines = [item.text];
        i += 1;
        while (
          i < lines.length &&
          lines[i].trim() !== "" &&
          !isBlockStarter(lines, i) &&
          /^\s{2,}/.test(lines[i])
        ) {
          textLines.push(lines[i].trim());
          i += 1;
        }

        items.push({
          task: item.task,
          checked: item.checked,
          text: textLines.join(" "),
          children: [],
        });
      }

      blocks.push({
        type: "list",
        ordered: baseOrdered,
        start: firstList.start || 1,
        items,
      });
      continue;
    }

    // 7. Paragraph
    const paraLines = [];
    while (i < lines.length && !isBlockStarter(lines, i)) {
      const trimmed = lines[i].trim();
      // Ignore benign standalone HTML alignment wrappers like <p align="center"> or </div>
      if (/^<\/?(?:p|div|center|span)(?:\s+[^>]*)?>$/i.test(trimmed)) {
        i += 1;
        continue;
      }
      paraLines.push(trimmed);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push({
        type: "paragraph",
        text: paraLines.join(" "),
      });
    } else if (i < lines.length) {
      i += 1;
    }
  }

  return blocks;
}

function findMatchingParen(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === "\\" && i + 1 < str.length) {
      i += 1;
      continue;
    }
    if (str[i] === "(") depth += 1;
    else if (str[i] === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findClosingBracket(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === "\\" && i + 1 < str.length) {
      i += 1;
      continue;
    }
    if (str[i] === "[") depth += 1;
    else if (str[i] === "]") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Parses inline Markdown tokens:
 * inline code, linked images/badges, images, links, bold, italic, strikethrough, and <br/>.
 */
export function parseInlineTokens(text = "", depth = 0) {
  if (typeof text !== "string" || !text) return [];
  if (depth > 8) return [{ type: "text", value: text }];

  const tokens = [];
  let buffer = "";
  let i = 0;

  const flushBuffer = () => {
    if (buffer) {
      tokens.push({ type: "text", value: buffer });
      buffer = "";
    }
  };

  while (i < text.length) {
    // Escaped markdown punctuation
    if (text[i] === "\\" && i + 1 < text.length && /[\\`*_{}[\]()#+\-.!|]/.test(text[i + 1])) {
      buffer += text[i + 1];
      i += 2;
      continue;
    }

    // Inline <br> / <br/>
    if (text[i] === "<") {
      const brMatch = text.slice(i).match(/^<br\s*\/?>/i);
      if (brMatch) {
        flushBuffer();
        tokens.push({ type: "br" });
        i += brMatch[0].length;
        continue;
      }
    }

    // Inline code (`...` or ``...``)
    if (text[i] === "`") {
      let tickCount = 1;
      while (text[i + tickCount] === "`") tickCount += 1;
      const closingFence = "`".repeat(tickCount);
      const closeIdx = text.indexOf(closingFence, i + tickCount);
      if (closeIdx !== -1) {
        flushBuffer();
        tokens.push({
          type: "code",
          value: text.slice(i + tickCount, closeIdx).trim(),
        });
        i = closeIdx + tickCount;
        continue;
      }
    }

    // Image ![alt](url)
    if (text[i] === "!" && text[i + 1] === "[") {
      const closeAlt = findClosingBracket(text, i + 1);
      if (closeAlt !== -1 && text[closeAlt + 1] === "(") {
        const closeUrl = findMatchingParen(text, closeAlt + 1);
        if (closeUrl !== -1) {
          flushBuffer();
          const alt = text.slice(i + 2, closeAlt);
          const rawSrc = text.slice(closeAlt + 2, closeUrl).split(/\s+"/)[0];
          tokens.push({
            type: "image",
            alt,
            src: sanitizeUrl(rawSrc),
          });
          i = closeUrl + 1;
          continue;
        }
      }
    }

    // Link [label](url) — supports nested badge images [![alt](img)](url)
    if (text[i] === "[") {
      const closeLabel = findClosingBracket(text, i);
      if (closeLabel !== -1 && text[closeLabel + 1] === "(") {
        const closeUrl = findMatchingParen(text, closeLabel + 1);
        if (closeUrl !== -1) {
          flushBuffer();
          const label = text.slice(i + 1, closeLabel);
          const rawHref = text.slice(closeLabel + 2, closeUrl).split(/\s+"/)[0];
          tokens.push({
            type: "link",
            href: sanitizeUrl(rawHref),
            children: parseInlineTokens(label, depth + 1),
          });
          i = closeUrl + 1;
          continue;
        }
      }
    }

    // Bold **...** or __...__
    if (
      (text[i] === "*" && text[i + 1] === "*") ||
      (text[i] === "_" && text[i + 1] === "_")
    ) {
      const marker = text.slice(i, i + 2);
      const closeIdx = text.indexOf(marker, i + 2);
      if (closeIdx !== -1 && closeIdx > i + 2) {
        flushBuffer();
        tokens.push({
          type: "strong",
          children: parseInlineTokens(text.slice(i + 2, closeIdx), depth + 1),
        });
        i = closeIdx + 2;
        continue;
      }
    }

    // Strikethrough ~~...~~
    if (text[i] === "~" && text[i + 1] === "~") {
      const closeIdx = text.indexOf("~~", i + 2);
      if (closeIdx !== -1 && closeIdx > i + 2) {
        flushBuffer();
        tokens.push({
          type: "del",
          children: parseInlineTokens(text.slice(i + 2, closeIdx), depth + 1),
        });
        i = closeIdx + 2;
        continue;
      }
    }

    // Italic *...* or _..._ (respecting snake_case word boundaries for _)
    if (text[i] === "*" && text[i + 1] !== "*" && text[i + 1] !== " ") {
      const closeIdx = text.indexOf("*", i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1 && text[closeIdx - 1] !== " ") {
        flushBuffer();
        tokens.push({
          type: "em",
          children: parseInlineTokens(text.slice(i + 1, closeIdx), depth + 1),
        });
        i = closeIdx + 1;
        continue;
      }
    }

    if (
      text[i] === "_" &&
      text[i + 1] !== "_" &&
      text[i + 1] !== " " &&
      (i === 0 || !/[a-zA-Z0-9]/.test(text[i - 1]))
    ) {
      const closeIdx = text.indexOf("_", i + 1);
      if (
        closeIdx !== -1 &&
        closeIdx > i + 1 &&
        text[closeIdx - 1] !== " " &&
        (closeIdx + 1 >= text.length || !/[a-zA-Z0-9]/.test(text[closeIdx + 1]))
      ) {
        flushBuffer();
        tokens.push({
          type: "em",
          children: parseInlineTokens(text.slice(i + 1, closeIdx), depth + 1),
        });
        i = closeIdx + 1;
        continue;
      }
    }

    buffer += text[i];
    i += 1;
  }

  flushBuffer();
  return tokens;
}

const VARIANT_STYLES = {
  material3: {
    root: "space-y-4 text-sm sm:text-[15px] leading-relaxed text-[var(--md-sys-color-on-surface)]",
    h1: "font-(family-name:--md-sys-typescale-brand) text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--md-sys-color-on-surface)] pt-1",
    h2: "font-(family-name:--md-sys-typescale-brand) text-lg sm:text-xl font-bold tracking-tight text-[var(--md-sys-color-on-surface)] pb-1.5 border-b border-[var(--md-sys-color-outline-variant)] pt-2",
    h3: "text-base sm:text-lg font-bold text-[var(--md-sys-color-on-surface)] pt-1",
    h4: "text-sm sm:text-base font-semibold uppercase tracking-wider text-[var(--md-sys-color-primary)] pt-1",
    p: "text-[var(--md-sys-color-on-surface-variant)] leading-relaxed",
    strong: "font-bold text-[var(--md-sys-color-on-surface)]",
    link: "font-medium text-[var(--md-sys-color-primary)] underline decoration-[var(--md-sys-color-primary)]/45 underline-offset-2 hover:decoration-[var(--md-sys-color-primary)] break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded-md font-mono text-[0.85em] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-4 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface-variant)] border-b border-[var(--md-sys-color-outline-variant)]",
    codeBody: "text-[var(--md-sys-color-on-surface)]",
    blockquote:
      "min-w-0 max-w-full border-l-4 border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-surface-container-low)] rounded-r-[16px] px-4 py-2.5 text-[var(--md-sys-color-on-surface-variant)] space-y-2",
    list: "space-y-1.5 text-[var(--md-sys-color-on-surface-variant)]",
    bullet: "bg-[var(--md-sys-color-primary)]",
    checkDone:
      "bg-[var(--md-sys-color-primary)] border-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
    checkIdle:
      "border-[var(--md-sys-color-outline)] bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-[18px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] custom-scrollbar",
    tableHead:
      "bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] text-xs font-bold uppercase tracking-wider",
    tableRow:
      "border-t border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)]",
    hr: "border-0 border-t border-[var(--md-sys-color-outline-variant)] my-3",
    badgeFallback:
      "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]",
  },
  minimal: {
    root: "space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-neutral-300",
    h1: "text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white pt-1",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white pb-1.5 border-b border-slate-200 dark:border-neutral-800 pt-2",
    h3: "text-base sm:text-lg font-bold text-slate-900 dark:text-neutral-100 pt-1",
    h4: "text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-neutral-400 pt-1",
    p: "text-slate-700 dark:text-neutral-300 leading-relaxed",
    strong: "font-semibold text-slate-950 dark:text-white",
    link: "font-medium text-emerald-700 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-900 dark:hover:text-emerald-300 break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded font-mono text-[0.85em] bg-slate-100 dark:bg-neutral-900 text-slate-900 dark:text-neutral-200 border border-slate-200 dark:border-neutral-800 break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-3.5 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider bg-slate-100/80 dark:bg-neutral-900/80 text-slate-500 dark:text-neutral-400 border-b border-slate-200 dark:border-neutral-800",
    codeBody: "text-slate-800 dark:text-neutral-200",
    blockquote:
      "min-w-0 max-w-full border-l-2 border-slate-400 dark:border-neutral-600 pl-4 py-1 text-slate-600 dark:text-neutral-400 space-y-2",
    list: "space-y-1.5 text-slate-700 dark:text-neutral-300",
    bullet: "bg-slate-900 dark:bg-neutral-300",
    checkDone:
      "bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-black",
    checkIdle:
      "border-slate-400 dark:border-neutral-600 bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a] custom-scrollbar",
    tableHead:
      "bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-neutral-100 text-xs font-mono font-semibold uppercase tracking-wider",
    tableRow:
      "border-t border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300",
    hr: "border-0 border-t border-slate-200 dark:border-neutral-800 my-3",
    badgeFallback:
      "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800",
  },
  bento: {
    root: "space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-neutral-300",
    h1: "text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white pt-1",
    h2: "text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 dark:text-white pb-1.5 border-b border-slate-200 dark:border-neutral-800 pt-2",
    h3: "text-base sm:text-lg font-extrabold text-slate-900 dark:text-white pt-1",
    h4: "text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 pt-1",
    p: "text-slate-700 dark:text-neutral-300 leading-relaxed",
    strong: "font-bold text-slate-950 dark:text-white",
    link: "font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700 dark:hover:text-indigo-300 break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded-lg font-mono text-[0.85em] bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/50 break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-2xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0d0d] overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#161616] text-slate-500 dark:text-neutral-400 border-b border-slate-200 dark:border-neutral-800",
    codeBody: "text-slate-800 dark:text-neutral-200",
    blockquote:
      "min-w-0 max-w-full border-l-4 border-indigo-500 bg-indigo-50/55 dark:bg-indigo-950/25 rounded-r-xl px-4 py-2.5 text-slate-700 dark:text-neutral-300 space-y-2",
    list: "space-y-1.5 text-slate-700 dark:text-neutral-300",
    bullet: "bg-indigo-500",
    checkDone:
      "bg-indigo-600 border-indigo-600 text-white",
    checkIdle:
      "border-slate-400 dark:border-neutral-600 bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#121212] custom-scrollbar",
    tableHead:
      "bg-slate-100 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-xs font-extrabold uppercase tracking-wider",
    tableRow:
      "border-t border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300",
    hr: "border-0 border-t border-slate-200 dark:border-neutral-800 my-3",
    badgeFallback:
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60",
  },
  glass: {
    root: "space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200",
    h1: "text-xl sm:text-2xl font-black tracking-tight text-slate-950 dark:text-white pt-1",
    h2: "text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white pb-1.5 border-b border-slate-200/70 dark:border-white/15 pt-2",
    h3: "text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-1",
    h4: "text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 pt-1",
    p: "text-slate-700 dark:text-slate-300 leading-relaxed",
    strong: "font-bold text-slate-950 dark:text-white",
    link: "font-medium text-blue-600 dark:text-sky-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-sky-300 break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded-md font-mono text-[0.85em] bg-white/80 dark:bg-white/10 text-slate-900 dark:text-sky-200 border border-white/90 dark:border-white/15 break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-2xl border border-white/80 dark:border-white/15 bg-white/65 dark:bg-black/35 backdrop-blur-md overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-4 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider bg-white/60 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-b border-white/75 dark:border-white/10",
    codeBody: "text-slate-800 dark:text-slate-200",
    blockquote:
      "min-w-0 max-w-full border-l-4 border-sky-500 bg-white/55 dark:bg-white/5 backdrop-blur-sm rounded-r-xl px-4 py-2.5 text-slate-700 dark:text-slate-300 space-y-2",
    list: "space-y-1.5 text-slate-700 dark:text-slate-300",
    bullet: "bg-sky-500",
    checkDone:
      "bg-blue-600 dark:bg-sky-500 border-blue-600 dark:border-sky-500 text-white",
    checkIdle:
      "border-slate-400 dark:border-slate-500 bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-2xl border border-white/80 dark:border-white/15 bg-white/55 dark:bg-white/5 backdrop-blur-md custom-scrollbar",
    tableHead:
      "bg-white/70 dark:bg-white/10 text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider",
    tableRow:
      "border-t border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300",
    hr: "border-0 border-t border-slate-200/70 dark:border-white/15 my-3",
    badgeFallback:
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/80 dark:bg-white/10 text-slate-800 dark:text-sky-200 border border-white/85 dark:border-white/15",
  },
  cyber: {
    root: "space-y-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-cyan-100/85",
    h1: "font-mono text-lg sm:text-xl font-bold uppercase tracking-wider text-cyan-950 dark:text-[#00f0ff] pt-1",
    h2: "font-mono text-base sm:text-lg font-bold uppercase tracking-wider text-cyan-900 dark:text-[#00f0ff] pb-1.5 border-b border-cyan-300 dark:border-[#00f0ff]/30 pt-2",
    h3: "font-mono text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 dark:text-cyan-200 pt-1",
    h4: "font-mono text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00f0ff]/80 pt-1",
    p: "text-slate-700 dark:text-cyan-100/85 leading-relaxed",
    strong: "font-bold text-slate-950 dark:text-white",
    link: "font-mono text-cyan-700 dark:text-[#00f0ff] underline underline-offset-2 hover:text-cyan-950 dark:hover:text-white break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded-none font-mono text-[0.88em] bg-cyan-50 dark:bg-cyan-950/60 text-cyan-900 dark:text-[#00f0ff] border border-cyan-300 dark:border-[#00f0ff]/30 break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-none border border-cyan-300 dark:border-[#00f0ff]/35 bg-slate-50 dark:bg-[#040914] overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-100/75 dark:bg-cyan-950/50 text-cyan-900 dark:text-[#00f0ff] border-b border-cyan-300 dark:border-[#00f0ff]/30",
    codeBody: "text-slate-800 dark:text-cyan-100",
    blockquote:
      "min-w-0 max-w-full border-l-2 border-cyan-600 dark:border-[#00f0ff] bg-cyan-50/70 dark:bg-cyan-950/25 px-4 py-2.5 text-slate-700 dark:text-cyan-100/80 space-y-2",
    list: "space-y-1.5 text-slate-700 dark:text-cyan-100/85",
    bullet: "bg-cyan-600 dark:bg-[#00f0ff]",
    checkDone:
      "bg-cyan-700 dark:bg-[#00f0ff] border-cyan-700 dark:border-[#00f0ff] text-white dark:text-[#030712]",
    checkIdle:
      "border-cyan-500 dark:border-[#00f0ff]/50 bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-none border border-cyan-300 dark:border-[#00f0ff]/30 bg-white dark:bg-[#040914] custom-scrollbar",
    tableHead:
      "bg-cyan-50 dark:bg-cyan-950/50 text-cyan-950 dark:text-[#00f0ff] text-[11px] font-mono font-bold uppercase tracking-wider",
    tableRow:
      "border-t border-cyan-200 dark:border-[#00f0ff]/20 text-slate-700 dark:text-cyan-100/85",
    hr: "border-0 border-t border-cyan-300 dark:border-[#00f0ff]/30 my-3",
    badgeFallback:
      "inline-flex items-center px-2 py-0.5 rounded-none text-[11px] font-mono font-bold uppercase bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-[#00f0ff] border border-cyan-300 dark:border-[#00f0ff]/35",
  },
  terminal: {
    root: "space-y-4 font-mono text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-[#c7ded0]",
    h1: "font-mono text-lg sm:text-xl font-bold text-emerald-900 dark:text-[#4ade80] pt-1",
    h2: "font-mono text-base sm:text-lg font-bold text-emerald-900 dark:text-[#4ade80] pb-1 border-b border-emerald-300 dark:border-emerald-800/70 pt-2",
    h3: "font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-[#86efac] pt-1",
    h4: "font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-[#4ade80]/80 pt-1",
    p: "text-slate-800 dark:text-[#c7ded0] leading-relaxed",
    strong: "font-bold text-slate-950 dark:text-[#e5f5eb]",
    link: "text-emerald-700 dark:text-[#4ade80] underline underline-offset-2 hover:text-emerald-950 dark:hover:text-[#86efac] break-words",
    inlineCode:
      "px-1.5 py-0.5 rounded-none font-mono text-[0.9em] bg-emerald-50 dark:bg-[#101c15] text-emerald-900 dark:text-[#86efac] border border-emerald-200 dark:border-emerald-800/60 break-words",
    codeWrap:
      "min-w-0 max-w-full rounded-none border border-emerald-300 dark:border-emerald-800/70 bg-slate-50 dark:bg-[#050806] overflow-hidden",
    codeHeader:
      "flex items-center justify-between px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-100/70 dark:bg-[#0c1410] text-emerald-900 dark:text-[#4ade80] border-b border-emerald-300 dark:border-emerald-800/70",
    codeBody: "text-slate-800 dark:text-[#d8e8d8]",
    blockquote:
      "min-w-0 max-w-full border-l-2 border-emerald-600 dark:border-[#4ade80] bg-emerald-50/55 dark:bg-[#0c1410] px-4 py-2 text-slate-700 dark:text-[#9fc3ad] space-y-2",
    list: "space-y-1.5 text-slate-800 dark:text-[#c7ded0]",
    bullet: "bg-emerald-700 dark:bg-[#4ade80]",
    checkDone:
      "bg-emerald-700 dark:bg-[#4ade80] border-emerald-700 dark:border-[#4ade80] text-white dark:text-[#050806]",
    checkIdle:
      "border-emerald-500 dark:border-emerald-700 bg-transparent text-transparent",
    tableWrap:
      "w-full max-w-full overflow-x-auto rounded-none border border-emerald-300 dark:border-emerald-800/70 bg-white dark:bg-[#050806] custom-scrollbar",
    tableHead:
      "bg-emerald-50 dark:bg-[#0c1410] text-emerald-950 dark:text-[#4ade80] text-[11px] font-mono font-bold uppercase tracking-wider",
    tableRow:
      "border-t border-emerald-200 dark:border-emerald-900/60 text-slate-800 dark:text-[#c7ded0]",
    hr: "border-0 border-t border-emerald-300 dark:border-emerald-800/70 my-3",
    badgeFallback:
      "inline-flex items-center px-2 py-0.5 rounded-none text-[11px] font-mono font-semibold bg-emerald-50 dark:bg-[#101c15] text-emerald-900 dark:text-[#86efac] border border-emerald-300 dark:border-emerald-800/60",
  },
};

function SafeBadgeImage({ src, alt, fallbackClass }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (!alt) return null;
    return <span className={fallbackClass}>{alt}</span>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- Arbitrary external README badge/image URLs
    <img
      src={src}
      alt={alt || "Markdown image"}
      loading="lazy"
      onError={() => setFailed(true)}
      className="inline-block max-w-full h-auto rounded align-middle my-0.5"
    />
  );
}

function renderInlineNodes(tokens, styles, keyPrefix) {
  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (token.type) {
      case "text":
        return <React.Fragment key={key}>{token.value}</React.Fragment>;
      case "br":
        return <br key={key} />;
      case "code":
        return (
          <code key={key} className={styles.inlineCode}>
            {token.value}
          </code>
        );
      case "strong":
        return (
          <strong key={key} className={styles.strong}>
            {renderInlineNodes(token.children, styles, `${key}-b`)}
          </strong>
        );
      case "em":
        return (
          <em key={key} className="italic">
            {renderInlineNodes(token.children, styles, `${key}-i`)}
          </em>
        );
      case "del":
        return (
          <del key={key} className="line-through opacity-75">
            {renderInlineNodes(token.children, styles, `${key}-d`)}
          </del>
        );
      case "image":
        return (
          <SafeBadgeImage
            key={key}
            src={token.src}
            alt={token.alt}
            fallbackClass={styles.badgeFallback}
          />
        );
      case "link": {
        const inner = renderInlineNodes(token.children, styles, `${key}-a`);
        if (!token.href) {
          return (
            <span key={key} className="underline decoration-dotted opacity-80">
              {inner}
            </span>
          );
        }
        const isExternal =
          token.href.startsWith("http://") || token.href.startsWith("https://");
        return (
          <a
            key={key}
            href={token.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={styles.link}
          >
            {inner}
          </a>
        );
      }
      default:
        return null;
    }
  });
}

function renderInline(text, styles, keyPrefix) {
  return renderInlineNodes(parseInlineTokens(text), styles, keyPrefix);
}

function renderBlocks(blocks, styles, keyPrefix = "md") {
  return blocks.map((block, index) => {
    const key = `${keyPrefix}-${index}`;

    switch (block.type) {
      case "heading": {
        const content = renderInline(block.text, styles, key);
        if (block.level === 1) {
          return (
            <h1 key={key} className={styles.h1}>
              {content}
            </h1>
          );
        }
        if (block.level === 2) {
          return (
            <h2 key={key} className={styles.h2}>
              {content}
            </h2>
          );
        }
        if (block.level === 3) {
          return (
            <h3 key={key} className={styles.h3}>
              {content}
            </h3>
          );
        }
        return (
          <h4 key={key} className={styles.h4}>
            {content}
          </h4>
        );
      }

      case "paragraph":
        return (
          <p key={key} className={styles.p}>
            {renderInline(block.text, styles, key)}
          </p>
        );

      case "code":
        return (
          <div key={key} className={styles.codeWrap}>
            <div className={styles.codeHeader}>
              <span>{block.lang || "text"}</span>
            </div>
            <pre className="w-full max-w-full overflow-x-auto p-3.5 text-xs sm:text-[13px] leading-relaxed font-mono custom-scrollbar">
              <code className={`block w-max min-w-full whitespace-pre ${styles.codeBody}`}>
                {block.code}
              </code>
            </pre>
          </div>
        );

      case "blockquote":
        return (
          <blockquote key={key} className={styles.blockquote}>
            {renderBlocks(block.blocks, styles, `${key}-bq`)}
          </blockquote>
        );

      case "hr":
        return <hr key={key} className={styles.hr} />;

      case "list": {
        const ListTag = block.ordered ? "ol" : "ul";
        return (
          <ListTag
            key={key}
            start={block.ordered && block.start !== 1 ? block.start : undefined}
            className={styles.list}
          >
            {block.items.map((item, itemIdx) => {
              const itemKey = `${key}-li-${itemIdx}`;
              return (
                <li key={itemKey} className="min-w-0">
                  <div className="flex items-start gap-2.5 min-w-0">
                    {item.task ? (
                      <span
                        aria-hidden="true"
                        className={`mt-1 w-4 h-4 shrink-0 rounded-[4px] border inline-flex items-center justify-center ${
                          item.checked ? styles.checkDone : styles.checkIdle
                        }`}
                      >
                        {item.checked && (
                          <svg
                            className="w-3 h-3"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
                          </svg>
                        )}
                      </span>
                    ) : block.ordered ? (
                      <span className="mt-0.5 text-xs font-mono font-semibold opacity-75 shrink-0 min-w-[1.25rem]">
                        {(block.start || 1) + itemIdx}.
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${styles.bullet}`}
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div>{renderInline(item.text, styles, itemKey)}</div>
                      {item.children && item.children.length > 0 && (
                        <div className="pl-2 pt-1">
                          {renderBlocks(item.children, styles, `${itemKey}-sub`)}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ListTag>
        );
      }

      case "table": {
        const alignClass = (idx) => {
          const align = block.alignments[idx];
          if (align === "center") return "text-center";
          if (align === "right") return "text-right";
          return "text-left";
        };

        return (
          <div key={key} className={styles.tableWrap}>
            <table className="w-full border-collapse text-xs sm:text-sm">
              <thead className={styles.tableHead}>
                <tr>
                  {block.headers.map((header, hIdx) => (
                    <th
                      key={`${key}-th-${hIdx}`}
                      className={`px-3.5 py-2.5 whitespace-nowrap ${alignClass(hIdx)}`}
                    >
                      {renderInline(header, styles, `${key}-th-${hIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr key={`${key}-tr-${rIdx}`} className={styles.tableRow}>
                    {block.headers.map((_, cIdx) => (
                      <td
                        key={`${key}-td-${rIdx}-${cIdx}`}
                        className={`px-3.5 py-2.5 align-top ${alignClass(cIdx)}`}
                      >
                        {renderInline(row[cIdx] || "", styles, `${key}-td-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      default:
        return null;
    }
  });
}

export default function MarkdownRenderer({
  content = "",
  variant = "minimal",
  className = "",
}) {
  const safeVariant = normalizeVariant(variant);
  const styles = VARIANT_STYLES[safeVariant];

  const blocks = useMemo(() => parseMarkdownBlocks(content || ""), [content]);

  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className={`min-w-0 max-w-full break-words ${styles.root} ${className}`.trim()}>
      {renderBlocks(blocks, styles, safeVariant)}
    </div>
  );
}
