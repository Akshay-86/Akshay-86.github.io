---
name: Portfolio OS
description: Adaptive multi-paradigm developer operating system for native Android & low-level systems engineering.
colors:
  primary-cyan: "#00f0ff"
  primary-emerald: "#10b981"
  secondary-blue: "#3b82f6"
  tertiary-violet: "#8b5cf6"
  terminal-green: "#00ff00"
  neutral-canvas-dark: "#050510"
  neutral-canvas-light: "#f8fafc"
  neutral-surface-dark: "#0d1117"
  neutral-surface-light: "#ffffff"
  neutral-border-dark: "#1e293b"
  neutral-border-light: "#e2e8f0"
typography:
  display:
    fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "var(--font-geist-mono), monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary-emerald}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "8px 18px"
  button-primary-hover:
    backgroundColor: "#059669"
  button-cyber:
    backgroundColor: "{colors.primary-cyan}"
    textColor: "#000000"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  button-cyber-hover:
    backgroundColor: "#ffffff"
  chip-tag:
    backgroundColor: "{colors.neutral-surface-dark}"
    textColor: "{colors.primary-emerald}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

# Design System: Portfolio OS

## Overview

**Creative North Star: "The Polyglot Kernel"**

Portfolio OS is an adaptive developer operating system built to reflect Akshay's engineering trajectory: rooted in native Android application development today, aggressively pursuing low-level Linux systems and OS kernel engineering for tomorrow. The interface rejects generic template aesthetics, synthetic marketing copy, and decorative illustration in favor of dense, tactile, instrument-grade computing surfaces.

The visual system spans five coherent paradigms configured across a unified data kernel:
1. **Minimal:** Typographic restraint, clean editorial white space, and hairline borders.
2. **Bento:** Modular engineering dashboards, high-density telemetry, and nested container hierarchy.
3. **Glass:** Atmospheric translucency, backdrop diffusion, and ambient depth.
4. **Cyber:** Monospace HUD telemetry, electric cyan diagnostics, and scanline grids.
5. **Terminal:** Authentic CRT phosphor-on-black shell with interactive command parsing and execution.

**Key Characteristics:**
- **Tactile and Mission-Critical:** Interactive elements (buttons, cards, terminal prompts) feel like physical machine controls with instant feedback and zero layout shift.
- **Data Veracity:** Live commit SHAs, genuine GitHub contribution activity, and verified binary downloads replace placeholder claims.
- **Polymorphic Consistency:** While visual textures shift between themes, underlying information hierarchy, navigation anchors, and data contracts remain rock solid.

## Colors

The palette is rooted in the "Telemetry Spectrum" — pairing deep low-reflectance neutral canvases with precision signal accents that highlight system state, release status, and technical domains.

### Primary
- **Electric Cyan** (`#00f0ff`): The primary telemetry signal in CyberUI and interactive diagnostic badges. Signifies active system execution and live network nodes.
- **Emerald Engine** (`#10b981`): The primary binary delivery and success action color. Reserved strictly for active APK download actions, release tags, and successful build telemetry.

### Secondary
- **System Blue** (`#3b82f6`): Represents Android and core runtime architecture. Applied to language chips, primary brand accent marks, and repository links.

### Tertiary
- **Glass Violet** (`#8b5cf6`): Atmospheric gradient accent in GlassUI. Adds subtle visual depth behind translucent panels without competing with telemetry readouts.
- **Phosphor Green** (`#00ff00`): Authentic monochrome terminal text and CRT blinking cursors in TerminalUI.

### Neutral
- **Abyssal Void** (`#050510`): Canonical dark mode canvas background across all modern themes.
- **Panel Surface Dark** (`#0d1117`): Elevated container background for GitHub heatmaps, code blocks, and bento cards.
- **Clean Slate** (`#f8fafc`): Canonical light mode canvas background providing high contrast and zero eye fatigue.
- **Pure White** (`#ffffff`): Light mode card surface and high-contrast text foreground in dark mode.
- **Ghost Border Dark** (`#1e293b`): Hairline 1px border stroke framing dark surfaces.
- **Ghost Border Light** (`#e2e8f0`): Hairline 1px border stroke framing light surfaces.

### Named Rules
**The Signal Rarity Rule.** High-saturation accents (Electric Cyan and Emerald Engine) are strictly reserved for functional status and actions (downloads, live status, active branch). They never exceed 10% of any viewport's surface area.

**The True Binary Rule.** Emerald Engine (`#10b981`) is exclusively rendered when a verifiable downloadable binary or active release artifact is present. If no release exists, the element gracefully vanishes rather than adopting a muted variant.

## Typography

**Display Font:** Geist Sans (with `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` fallback)
**Body Font:** Geist Sans (with `-apple-system, BlinkMacSystemFont, sans-serif` fallback)
**Label/Mono Font:** Geist Mono (with `ui-monospace, "SF Mono", Menlo, Consolas, monospace` fallback)

**Character:** Technical, crisp, and geometrically balanced. High-density letterforms pair tight display weights with expansive, highly legible monospace telemetry.

### Hierarchy
- **Display** (Font-weight 900, `text-5xl md:text-8xl`, line-height `1`, letter-spacing `-0.05em`): Hero names and massive thematic section numerals (`01`, `02`).
- **Headline** (Font-weight 800, `text-2xl md:text-3xl`, line-height `1.2`, letter-spacing `-0.025em`): Project titles and primary modal section headers.
- **Title** (Font-weight 700, `text-lg md:text-xl`, line-height `1.3`, letter-spacing `-0.015em`): Card titles, module headers, and feature groupings.
- **Body** (Font-weight 400, `text-sm sm:text-base`, line-height `1.6`, letter-spacing `0em`, max line length `65–75ch`): Project architecture narratives, biographical descriptions, and changelogs.
- **Label / Telemetry** (Font-weight 600, `text-xs sm:text-[11px]`, line-height `1.2`, letter-spacing `0.05em`, uppercase font-mono): Commit hashes, version tags, architecture labels (`arm64-v8a`), and terminal inputs.

### Named Rules
**The Monospace Attribution Rule.** All technical metadata — including commit SHAs, timestamps, file sizes, CPU architectures, and command arguments — must render in `font-mono` (`Geist Mono`). Prose commentary and titles remain in `font-sans`.

## Layout

Portfolio OS enforces a dense, modular container grid that adapts from compact 320px mobile displays to ultra-wide desktop monitors without layout shifts.

- **Grid Model:** 12-column responsive grid on desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3/4`), collapsing to a single unified column on mobile devices.
- **Container Max-Widths:** Standard pages center inside `max-w-6xl` (`1152px`) or `max-w-4xl` (`896px`) for focused editorial reading.
- **Spacing Rhythm:** Built on an 8px modular baseline (`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `2xl: 48px`, `3xl: 64px`).
- **Navigation Pinned Layer:** Sticky top-0 navigation bar (`h-10` to `h-14`) with `backdrop-blur-xl` and `z-50`. Section anchors use `scroll-mt-16` to prevent headers from hiding under the sticky bar.

### Named Rules
**The Zero Horizontal Leak Rule.** All root containers and body viewports enforce `overflow-x: clip; max-width: 100vw;`. Flex children with dynamic content must declare `min-w-0` to prevent horizontal text blowouts.

## Elevation & Depth

Surfaces are predominantly flat at rest, utilizing **Tonal Layering & Ghost Borders** rather than exaggerated drop shadows. Depth is established through subtle 1px border lines, dark canvas stepping (`#050510` canvas to `#0d1117` card), and backdrop blur filtration (`backdrop-blur-xl`).

### Shadow Vocabulary
- **Resting Flat** (`box-shadow: none`): Default state for cards, lists, and sections.
- **Ambient Focus Glow** (`box-shadow: 0 0 15px rgba(0, 240, 255, 0.4)`): CyberUI interactive button hover and active prompt focus.
- **Elevated Modal Sheet** (`box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5)`): Full modal backdrops and active sheets in `ProjectDetailModal` and `ScreenshotModal`.
- **Subtle Card Lift** (`box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)`): Bento and Minimal card hover states paired with `transform: translateY(-2px)`.

### Named Rules
**The Flat-By-Default Rule.** All containers and surfaces are flat at rest. Drop shadows exist exclusively as a dynamic reaction to user interaction (hover, focus, or modal presentation).

## Shapes

- **Minimal Paradigm:** Fully rounded pills (`rounded-full`) for badges and download actions; zero-radius or subtle `rounded-xl` for cards.
- **Bento Paradigm:** Generous geometric rounding (`rounded-2xl` to `rounded-3xl` / `16px–24px`) creating distinct, tactile dashboard pods.
- **Glass Paradigm:** Soft, pillowy boundaries (`rounded-2xl` / `16px`) with translucent 1px borders (`border-white/20`).
- **Cyber Paradigm:** Sharp, technical chamfer aesthetic (`rounded-none` to `rounded-sm` / `0px–4px`) with high-contrast perimeter strokes (`border-2 border-cyan-400`).
- **Terminal Paradigm:** Strictly unrounded (`rounded-none` / `0px`), mirroring authentic CRT terminal frames.

## Components

### Buttons
- **Shape:** Pill (`rounded-full` / `9999px`) in Minimal/Bento; Sharp (`rounded-sm` / `4px`) in Cyber; Monospace prompt in Terminal.
- **Primary Download:** Emerald Engine background (`#10b981`), white bold text, label typography, padding `10px 20px` (or full width on mobile), hover lift `scale-[1.02]`.
- **Secondary / Repo Link:** Ghost button with 1px border (`border-slate-300 dark:border-neutral-700`), hover background `bg-slate-100 dark:bg-neutral-800`.

### Chips & Badges
- **Style:** Compact pill tags (`px-2.5 py-0.5 text-xs font-mono font-semibold`), 1px translucent border, subtle background tint (`bg-emerald-500/10` or `bg-blue-500/10`).
- **Safety:** Always constrained by `max-w-[180px] sm:max-w-[260px] truncate` so long version strings or tag names never rupture their containers.

### Cards & Containers
- **Corner Style:** `rounded-2xl` or `rounded-3xl` (`16px–24px`).
- **Background:** Canvas-elevated `#ffffff` in light mode, `#0d1117` or `#111625` in dark mode.
- **Border:** 1px hairline border (`border-slate-200 dark:border-neutral-800`).
- **Internal Padding:** `p-4 sm:p-6 md:p-8`.

### Inputs & Filters
- **Filter Pills:** Horizontal touch-scrolling container (`-webkit-overflow-scrolling: touch`) with active white/dark pill indicator.
- **Search Bar:** Pill-shaped input with inset leading icon, `min-w-0`, and trailing clear button offset (`pr-7`).

### Navigation
- **Style:** Sticky `top-0` frosted header with `backdrop-blur-xl`, hairline bottom border, theme switcher, style selector dropdown, and mobile hamburger drawer.

### Signature Component: The Architecture Release Engine
A specialized interactive binary delivery banner:
- Automatically detects CPU architecture (`Universal`, `ARM64-v8a`, `ARMv7`, `x86_64`, `x86`).
- Directly exposes the primary download button with formatted file size (`7.2 MB`).
- Offers an expandable secondary drawer (`All Archs (N) ▼`) to reveal targeted device builds.
- Renders only when real assets exist; completely omitted when no release binary is attached.

## Do's and Don'ts

### Do:
- **Do** wrap all root layouts with `overflow-x: clip; max-width: 100vw;` to ensure zero mobile horizontal blowout.
- **Do** declare `min-w-0` on flex children that render dynamic strings, commit messages, or filenames.
- **Do** enforce `font-mono` on all technical telemetry (commit SHAs, file sizes, architectures, version tags).
- **Do** collapse empty preview and release sections completely when repositories lack assets.
- **Do** provide accessible `aria-label` attributes on all icon-only buttons, theme toggles, and modal close triggers.

### Don't:
- **Don't** ever leak release titles (e.g. `Termux (Secondary User Support) - Latest Release`) into compact version tags; always normalize to clean tags (`v1.4.0`, `Pre-Build (hash)`).
- **Don't** use decorative shadows on resting surfaces; reserve drop shadows and glow effects for hover and modal states.
- **Don't** allow download buttons or modal headers to wrap into awkward multi-line broken strings on small viewports.
- **Don't** use generic stock illustrations or fabricated metrics; only display real repository commits and working code.
