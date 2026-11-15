# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Tech recruiters, engineering hiring managers, and senior systems / native Android team leads.
- **Situation:** Evaluating Akshay's engineering depth, architectural maturity, and low-level competencies for high-impact software engineering roles and internships.
- **Core Job:** Quickly evaluate verified proof of work, architecture decisions, code quality, release hygiene, and live working software (e.g. testing APKs directly or inspecting repository commit logs).
- **Secondary:** Open-source collaborators, systems developers, and peer engineers exploring projects, contributing, or testing builds.

## Product Purpose

Portfolio OS exists as a living, interactive demonstration of engineering craft and technical versatility. Rather than functioning as a static résumé site, it operates as an interactive virtual environment that proves capability through working software, real-time GitHub telemetry, multi-theme UI architecture, and frictionless binary downloads. Success means visitors leave with zero doubt regarding Akshay's technical capability in native Android, systems engineering, and frontend craft.

## Positioning

Unlike typical template portfolios or static developer sites, Portfolio OS embodies an interactive operating system with 5 live paradigms (Minimal, Bento, Glass, Cyber, Terminal CLI). It integrates live commit streams, dynamic GitHub release ingestion with architecture-aware APK downloads (Universal, ARM64, x86_64), and an interactive shell terminal with executable commands, autocomplete, and administrative tooling.

## Operating Context

- **Screen Sizes:** Evaluated on diverse viewports, from mobile devices (320px–420px screens during quick recruiter scans) to 4K desktop displays.
- **Network & API Context:** Evaluated in both live authenticated environments and rate-limited offline or sandboxed scenarios; must remain completely operational with robust offline data fallbacks.
- **Action Context:** One-click direct installation of Android APKs (`.apk`) and direct navigation to commit SHAs and repository source code.

## Capabilities and Constraints

- **Theme Engine:** Instant, zero-reload switching across 5 distinct visual worlds: Minimal (editorial/typography), Bento (modular dashboard), Glass (fluid neo-morphism), Cyber (telemetry/terminal-inspired), and Terminal (authentic interactive shell).
- **Direct Binary Delivery:** Dynamic retrieval and fallback matching of release binaries across CPU architectures (Universal, ARM64-v8a, ARMv7, x86_64, x86) with human-formatted file sizes and download URLs.
- **Deep-Dive Modals:** Comprehensive architecture breakdowns, technology tags, recent commit history, and application screenshot galleries with zero empty placeholders for projects lacking assets.
- **Interactive Terminal:** Functional command parsing (`help`, `ls`, `cat`, `projects`, `releases`, `download`, `apk`, `theme`, `style`, `whoami`, `date`, `resume`), keyboard autocomplete (`Tab`), virtual touch navigation for mobile, and sudo command workflows.
- **Live Activity Telemetry:** Full year GitHub contribution calendar heatmap with exact week-aligned month labels, tap inspection, and commit stream feeds.
- **Technical Stack:** Next.js App Router (Turbopack), Tailwind CSS, React Server and Client Components, Firebase Firestore integration for local projects, and Web Crypto API for secure browser hashing.

## Brand Commitments

- **Identity:** Nalli Akshay Kumar (@Akshay-86).
- **Tagline:** "Building robust native Android applications today, exploring low-level systems & OS internals for tomorrow."
- **Tone:** Technical, authentic, craft-focused, ambitious yet grounded in working code and verified facts.
- **Visual Integrity:** Zero overflow across viewports, high contrast standards, smooth transitions, and zero artificial or fabricated claims.

## Evidence on Hand

- **Production Android Applications:**
  - *Mueso Music Player*: Offline-first Android music player (Kotlin, ExoPlayer, Room, Material 3, SponsorBlock, 8 screenshots, Pre-Build APK releases).
  - *LazyVault*: Offline-first biometric vault & password manager (Java, AES-256 GCM encryption, Room DB, direct APK releases).
  - *Termux (Secondary User Fork)*: Android terminal emulator fork with secondary user profile support (Java, C, Android NDK, POSIX).
  - *Sign Translator*: Real-time sign language interpreter using on-device ML (Kotlin, CameraX, MediaPipe).
- **Live Telemetry:** Real GitHub contribution activity (~380+ commits/year), verified commit SHAs, and live repository links.
- **Assets:** Official resume PDF (`/resume.pdf`), screenshot galleries in `/previews/`, and verified GitHub repository metadata.

## Product Principles

1. **Proof Over Projection:** Let working code, real commit histories, and downloadable binaries do the talking. Never invent features, testimonials, or metrics.
2. **Zero Empty Placeholders:** Components must adapt dynamically to available data. If a project lacks screenshots or release binaries, the UI gracefully collapses rather than rendering empty states or placeholder boxes.
3. **Flawless Multi-Device Craft:** No horizontal scroll leaks, no truncated borders, no overlapping text, and intuitive touch targets across mobile and desktop.
4. **Authentic System Depth:** The terminal and systems paradigms must feel authentic to low-level engineering culture while maintaining accessible web usability.

## Accessibility & Inclusion

- WCAG AA contrast compliance across both dark and light modes across all themes.
- Full keyboard navigability for the terminal shell, search filters, and modals (Escape key dismissals, focus trapping).
- Semantic HTML tags and explicit `aria-label` attributes on icon buttons, theme toggles, and modal dismiss actions.
