/**
 * Centralized Data Layer for Portfolio OS
 * Single source of truth for Akshay's biographical data, skills, experience,
 * achievements, and project enrichments across all 5 themes.
 */

export const PERSONAL_INFO = {
  name: "Akshay",
  fullName: "Nalli Akshay Kumar",
  handle: "@Akshay-86",
  tagline: "Building robust native Android applications today, exploring low-level systems & OS internals for tomorrow.",
  roles: [
    "Native Android Developer",
    "Aspiring Systems Engineer",
    "Open Source Contributor"
  ],
  statusText: "Crafting High-Performance Systems & Native Android Apps",
  location: "Andhra Pradesh, India",
  college: "SRKR Engineering College, Bhimavaram",
  diplomaCollege: "Andhra Polytechnic, Kakinada",

  aboutParagraphs: [
    "I am a Computer Science & Engineering undergraduate at SRKR Engineering College (Lateral Entry), with a Diploma in Computer Engineering (CME) from Andhra Polytechnic, Kakinada (2023–2026).",
    "My current craft is native Android application development using Kotlin and Java, architecting offline-first, battery-efficient, and secure mobile systems. Long term, I am driven by systems-level engineering just above the hardware layer — striving toward open-source contributions to the Linux kernel."
  ],

  contact: {
    email: "nalliakshaykumar@gmail.com",
    github: "https://github.com/Akshay-86",
    githubUsername: "Akshay-86",
    linkedin: "https://www.linkedin.com/in/nalliakshaykumar/",
    instagram: "https://www.instagram.com/mr_mirk_rex",
    resumeUrl: "/resume.pdf",
    resumeFilename: "Akshay_Resume.pdf"
  }
};

export const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const SKILLS_DATA = [
  {
    category: "Mobile & Native Android",
    icon: "mobile",
    color: "emerald",
    tools: [
      "Kotlin",
      "Java",
      "Android Studio & SDK",
      "Jetpack Compose",
      "Android NDK / JNI",
      "Coroutines & Flow",
      "Room DB / Offline-First",
      "ExoPlayer / Media3"
    ]
  },
  {
    category: "Core & Systems Engineering",
    icon: "systems",
    color: "blue",
    tools: [
      "C & Modern C++",
      "Python",
      "Linux Kernel Concepts",
      "POSIX & Userspace APIs",
      "Memory Safety & Pointers",
      "Reverse Engineering",
      "Multithreading & Concurrency"
    ]
  },
  {
    category: "Cloud, DBs & Security",
    icon: "cloud",
    color: "purple",
    tools: [
      "Firebase Firestore & Auth",
      "MariaDB & MySQL",
      "Zero-Trust Edge Protocols",
      "Hardware-Backed Keystore",
      "Google Drive API",
      "REST & WebSockets"
    ]
  },
  {
    category: "DevOps, Tools & Web",
    icon: "tools",
    color: "amber",
    tools: [
      "Git & GitHub Workflows",
      "GitHub Actions (CI/CD)",
      "CMake & Gradle Pipelines",
      "Termux / Android Shell",
      "Next.js & Tailwind CSS",
      "Linux CLI & Bash Scripting"
    ]
  }
];

export const EXPERIENCE_DATA = [
  {
    role: "B.Tech in CSE (Lateral Entry)",
    company: "SRKR Engineering College, Bhimavaram",
    period: "2026 — Present",
    type: "Degree",
    desc: "Undergraduate study focusing on algorithms, operating system internals, computer architecture, and distributed systems."
  },
  {
    role: "Industrial Internship Trainee",
    company: "Bhairav Robotics, Kakinada",
    period: "2026",
    type: "Internship",
    desc: "Hands-on software development training, engineering workflows, hardware/software interfacing, and applied programming practice."
  },
  {
    role: "Diploma in Computer Engineering (CME)",
    company: "Andhra Polytechnic, Kakinada",
    period: "2023 — 2026",
    type: "Diploma",
    desc: "Graduated with strong foundations in procedural & object-oriented programming, relational databases, data structures, and computer networks."
  }
];

export const ACHIEVEMENTS_DATA = [
  {
    icon: "linux",
    title: "The Linux Quest (Ultimate Mission)",
    tag: "Aspiration & Mission",
    desc: "Dedicated to contributing to the global open-source community, with the north-star goal of landing an accepted patch in the mainline Linux kernel."
  },
  {
    icon: "media",
    title: "Mueso — Native Android Music Engine",
    tag: "Open Source Product",
    desc: "Architected a full-featured Android music player bridging offline storage, background audio streaming, SponsorBlock skipping, and automated multi-architecture APK releases."
  },
  {
    icon: "security",
    title: "LazyVault — Zero-Trust Edge Storage",
    tag: "Security & Systems",
    desc: "Engineered an asynchronous, hardware-backed encrypted storage protocol turning dormant Android devices into secure, human-authorized edge nodes without battery drain."
  },
  {
    icon: "ai",
    title: "VoxIgnota — Real-Time ASL Edge AI",
    tag: "On-Device ML",
    desc: "Built an on-device American Sign Language translator performing computer vision inference locally on Android camera frames in real time."
  }
];

/**
 * Per-theme structured biographical viewpoints grounded in verified education,
 * internship, Android engineering, systems focus, and Linux kernel mission.
 */
export const ABOUT_THEMED_CONTENT = {
  material3: {
    headline: "From Diploma Foundations to Kernel-Layer Ambition",
    subhead:
      "Three years of hands-on Computer Engineering at Andhra Polytechnic, advancing into CSE at SRKR Engineering College while shipping native Android software and studying OS internals.",
    pillars: [
      {
        id: "origins",
        tag: "01 / Origins",
        title: "Andhra Polytechnic & Bhairav Robotics",
        detail:
          "Completed a Diploma in Computer Engineering (CME, 2023–2026) in Kakinada alongside an industrial internship at Bhairav Robotics, building fluency in C/C++, databases, and hardware/software workflows before lateral-entry B.Tech CSE at SRKR Engineering College.",
        shape: "arch",
      },
      {
        id: "craft",
        tag: "02 / Mobile Craft",
        title: "Native Android Without Cloud Bloat",
        detail:
          "Architecting offline-first Kotlin and Java applications — from ExoPlayer media engines in Mueso to hardware-backed Zero-Trust transfers in LazyVault and on-device TensorFlow Lite inference in VoxIgnota.",
        shape: "clover",
      },
      {
        id: "horizon",
        tag: "03 / Kernel Horizon",
        title: "The Linux Quest",
        detail:
          "Working steadily down the stack through Android NDK/JNI, POSIX userspace tooling, and C/C++ memory safety with one north-star milestone: landing an accepted patch in the mainline Linux kernel.",
        shape: "softburst",
      },
    ],
    quote:
      "Software earns trust when it respects battery, memory, and user ownership — whether in an Android APK or an OS kernel subsystem.",
  },

  minimal: {
    essayLead:
      "I build native Android systems today because mobile devices are constrained Linux computers in your pocket — and studying their limits leads straight down to C, POSIX, and kernel internals.",
    paragraphs: [
      "My technical path started with a Diploma in Computer Engineering (CME) at Andhra Polytechnic, Kakinada (2023–2026), where procedural C, object-oriented Java, relational databases, and computer networks formed my daily toolkit. An industrial internship at Bhairav Robotics in Kakinada reinforced how software interfaces directly with hardware constraints.",
      "Now pursuing a B.Tech in Computer Science & Engineering via lateral entry at SRKR Engineering College, Bhimavaram, I divide my time between shipping production Android tools (Mueso, LazyVault, VoxIgnota, and a secondary-user Termux fork) and deepening my grasp of operating system internals, multithreading, and memory safety.",
      "The long-term objective is straightforward: contribute meaningful, upstream-quality patches to open-source systems software and eventually land a commit in the mainline Linux kernel.",
    ],
    footnotes: [
      {
        num: "1",
        text: "Education track: Diploma CME at Andhra Polytechnic, Kakinada (2023–2026) -> B.Tech CSE Lateral Entry at SRKR Engineering College, Bhimavaram (2026–Present).",
      },
      {
        num: "2",
        text: "Industrial training: Bhairav Robotics, Kakinada (2026) — software development workflows and hardware/software interfacing.",
      },
      {
        num: "3",
        text: "Primary release targets: multi-architecture Android APKs (universal, arm64-v8a, armeabi-v7a, x86_64) distributed via automated GitHub releases.",
      },
    ],
    facts: [
      { label: "Location", value: "Andhra Pradesh, India" },
      { label: "Undergraduate", value: "B.Tech CSE — SRKR Engineering College" },
      { label: "Diploma", value: "CME — Andhra Polytechnic (2023–2026)" },
      { label: "Internship", value: "Bhairav Robotics, Kakinada (2026)" },
      { label: "Core Stack", value: "Kotlin, Java, C, C++, Android NDK" },
      { label: "North Star", value: "Mainline Linux Kernel Patch" },
    ],
  },

  bento: {
    tiles: {
      education: {
        label: "Academic Path",
        title: "Andhra Polytechnic -> SRKR CSE",
        summary:
          "Diploma in Computer Engineering (CME, 2023–2026) in Kakinada, followed by Lateral Entry B.Tech in CSE at SRKR Engineering College, Bhimavaram.",
        meta: "2023–Present",
      },
      stackFocus: {
        label: "Active Stack",
        title: "Kotlin + NDK + C/C++",
        summary:
          "Bridging high-craft native Android UI (Material 3, Jetpack Compose, CameraX, ExoPlayer) with JNI, POSIX userspace, and systems programming.",
        tags: ["Kotlin", "Java", "C / C++", "Android NDK", "POSIX"],
      },
      engineeringRule: {
        label: "Engineering Rule",
        title: "Offline-First & Deterministic",
        summary:
          "Minimize background wakeups, keep inference and storage local whenever possible, and ship reproducible multi-ABI release binaries.",
        meta: "Zero Cloud Dependency by Default",
      },
      northStar: {
        label: "Long-Term Mission",
        title: "Mainline Linux Kernel",
        summary:
          "Translating hands-on experience from Android runtime boundaries and Termux userspace forks into upstream C systems contributions.",
        meta: "The Linux Quest",
      },
    },
  },

  glass: {
    lenses: [
      {
        id: "story",
        label: "Story",
        title: "Roots in Kakinada & Bhimavaram",
        body:
          "Starting from a three-year Computer Engineering diploma at Andhra Polytechnic (2023–2026) and an industrial internship at Bhairav Robotics, I entered SRKR Engineering College for B.Tech CSE with a bias toward building real, installable tools.",
        highlights: [
          "Diploma in CME — Andhra Polytechnic, Kakinada (2023–2026)",
          "Industrial Internship Trainee — Bhairav Robotics, Kakinada (2026)",
          "B.Tech CSE (Lateral Entry) — SRKR Engineering College (2026–Present)",
        ],
      },
      {
        id: "craft",
        label: "Craft",
        title: "Native Android & Edge Architecture",
        body:
          "Every app I build focuses on direct hardware capability: background ExoPlayer pipelines in Mueso, hardware-backed Zero-Trust transfers in LazyVault, local TensorFlow Lite vision in VoxIgnota, and secondary-user process isolation in Termux.",
        highlights: [
          "Kotlin, Java, Jetpack Compose, Room DB, ExoPlayer / Media3",
          "CameraX + TensorFlow Lite real-time on-device ASL inference",
          "Multi-architecture APK pipelines (universal, arm64-v8a, armeabi-v7a, x86_64)",
        ],
      },
      {
        id: "horizon",
        label: "Horizon",
        title: "Descending Toward the Kernel",
        body:
          "Native mobile development is my proving ground for understanding memory layout, concurrency, and OS abstractions. My long-term trajectory points directly toward Linux kernel development and upstream open-source patches.",
        highlights: [
          "C, Modern C++, POSIX & Linux userspace APIs",
          "Android NDK / JNI native bridges & CMake toolchains",
          "North-star objective: accepted patch in the mainline Linux kernel",
        ],
      },
    ],
  },

  cyber: {
    uname:
      "AKSHAY-86 // Nalli Akshay Kumar — Native Android & Systems Engineering Profile (Andhra Pradesh, IN)",
    kernelSpecs: [
      { key: "NODE_HANDLE", val: "@Akshay-86" },
      { key: "CURRENT_DEGREE", val: "B.Tech CSE (Lateral Entry) @ SRKR Engineering College" },
      { key: "PRIOR_DIPLOMA", val: "Diploma CME @ Andhra Polytechnic, Kakinada (2023–2026)" },
      { key: "FIELD_TRAINING", val: "Bhairav Robotics, Kakinada — Industrial Internship (2026)" },
      { key: "PRIMARY_RUNTIMES", val: "Android SDK (Kotlin/Java) + NDK/JNI + Linux Userspace" },
      { key: "SYSTEMS_LANGS", val: "C, Modern C++, Python, POSIX Shell" },
      { key: "TARGET_OBJECTIVE", val: "Accepted upstream patch in mainline Linux kernel" },
    ],
    directives: [
      "Build offline-first, battery-respecting Android architectures without mandatory cloud round-trips.",
      "Keep cryptographic authorization and ML inference at the device edge (Hardware Keystore, TFLite).",
      "Ship reproducible multi-ABI release binaries (universal, arm64-v8a, armeabi-v7a, x86_64).",
      "Bridge Android userspace tooling (Termux, NDK, POSIX) toward mainline Linux kernel internals.",
    ],
  },
};

/**
 * Metadata overrides to enrich GitHub repository cards with curated descriptions,
 * categories, architecture highlights, and custom tags.
 */
export const PROJECT_METADATA_OVERRIDES = {
  "Mueso": {
    customTitle: "Mueso Music Player",
    badge: "Featured Android App",
    category: "android",
    featured: true,
    accent: "emerald",
    summary: "State-of-the-art Android music player combining offline audio, curated streaming, SponsorBlock filtering, and batch downloads.",
    techStack: ["Kotlin", "Android SDK", "ExoPlayer", "Room", "Material 3"],
    defaultReadme: `# Mueso Music Player

> Native Android music engine combining offline local library playback, curated audio streaming, SponsorBlock segment filtering, and batch downloads inside a Material 3 UI.

## Overview

Mueso is built in **Kotlin** on top of **ExoPlayer / Media3** and **Room DB** with an offline-first architecture so local tracks and cached playlists stay responsive without network stalls.

## Key Capabilities

- **Unified Playback Engine**: Seamless switching between local device audio and streamed sources via ExoPlayer.
- **SponsorBlock Filtering**: Automatically skips non-music or sponsored segments during playback.
- **Offline Caching & Batch Downloads**: Background download queue persisted locally with Room.
- **Material 3 Design**: Adaptive tonal surfaces and expressive media controls.

## Release Targets

| ABI / Package | Target Devices | Artifact |
| :--- | :--- | :--- |
| Universal | All Android ABIs | \`app-universal-release.apk\` |
| ARM64 (\`arm64-v8a\`) | Modern 64-bit Android devices | \`app-arm64-v8a-release.apk\` |
| ARMv7 (\`armeabi-v7a\`) | Legacy 32-bit ARM devices | \`app-armeabi-v7a-release.apk\` |
| \`x86_64\` | Emulators & x86_64 tablets | \`app-x86_64-release.apk\` |

## Quick Clone

\`\`\`bash
git clone https://github.com/Akshay-86/Mueso.git
cd Mueso
./gradlew assembleRelease
\`\`\`

- Repository: [github.com/Akshay-86/Mueso](https://github.com/Akshay-86/Mueso)
- Pre-Build Releases: [Pre_Builds](https://github.com/Akshay-86/Mueso/releases/tag/Pre_Builds)`,
    defaultRelease: {
      tagName: "Pre_Builds",
      version: "v1.4.0",
      rawName: "Pre_Builds (263bf8b)",
      publishedAt: "2026-03-01T00:00:00Z",
      body: "Automated pre-build release with optimized multi-architecture APK binaries.",
      htmlUrl: "https://github.com/Akshay-86/Mueso/releases/tag/Pre_Builds",
      isPrerelease: true,
      hasApk: true,
      primaryAsset: {
        name: "app-universal-release.apk",
        downloadUrl: "https://github.com/Akshay-86/Mueso/releases/download/Pre_Builds/app-universal-release.apk",
        sizeBytes: 7549747,
        sizeFormatted: "7.2 MB",
        arch: "Universal",
        isApk: true,
      },
      allAssets: [
        { name: "app-universal-release.apk", downloadUrl: "https://github.com/Akshay-86/Mueso/releases/download/Pre_Builds/app-universal-release.apk", sizeBytes: 7549747, sizeFormatted: "7.2 MB", arch: "Universal", isApk: true },
        { name: "app-arm64-v8a-release.apk", downloadUrl: "https://github.com/Akshay-86/Mueso/releases/download/Pre_Builds/app-arm64-v8a-release.apk", sizeBytes: 7444889, sizeFormatted: "7.1 MB", arch: "ARM64 (v8a)", isApk: true },
        { name: "app-armeabi-v7a-release.apk", downloadUrl: "https://github.com/Akshay-86/Mueso/releases/download/Pre_Builds/app-armeabi-v7a-release.apk", sizeBytes: 7444889, sizeFormatted: "7.1 MB", arch: "ARMv7 (armeabi)", isApk: true },
        { name: "app-x86_64-release.apk", downloadUrl: "https://github.com/Akshay-86/Mueso/releases/download/Pre_Builds/app-x86_64-release.apk", sizeBytes: 7444889, sizeFormatted: "7.1 MB", arch: "x86_64", isApk: true },
      ],
    },
  },
  "LazyVault": {
    customTitle: "LazyVault",
    badge: "Zero-Trust Edge Storage",
    category: "android",
    featured: true,
    accent: "purple",
    summary: "Zero-Trust, Hardware-Backed Asynchronous Edge Storage. Your phone stays dormant and only wakes to fulfill encrypted, human-authorized transfers.",
    techStack: ["Kotlin", "Android NDK", "Cryptography", "Firebase", "TypeScript"],
    defaultReadme: `# LazyVault

> Zero-Trust, Hardware-Backed Asynchronous Edge Storage. Your Android device remains dormant and wakes only to fulfill encrypted, human-authorized transfers.

## Architecture Principles

- **Dormant-by-Default Edge Node**: Avoids persistent background polling to preserve device battery.
- **Hardware-Backed Keystore**: Cryptographic key material stays bound to Android hardware security modules.
- **Human-Authorized Transfers**: Every encrypted payload transfer requires explicit user authorization before fulfillment.
- **Cross-Layer Stack**: Combines Kotlin and Android NDK on the mobile node with Firebase signaling and TypeScript client tooling.

## Multi-Architecture Builds

| ABI | Package Name | Notes |
| :--- | :--- | :--- |
| Universal | \`app-universal-release.apk\` | Single-binary multi-ABI bundle |
| \`arm64-v8a\` | \`app-arm64-v8a-release.apk\` | Optimized 64-bit ARM build |
| \`armeabi-v7a\` | \`app-armeabi-v7a-release.apk\` | 32-bit ARM compatibility |
| \`x86_64\` | \`app-x86_64-release.apk\` | x86_64 emulator/desktop runtime |

## Build & Inspect

\`\`\`bash
git clone https://github.com/Akshay-86/LazyVault.git
cd LazyVault
./gradlew assembleRelease
\`\`\`

- Repository: [github.com/Akshay-86/LazyVault](https://github.com/Akshay-86/LazyVault)
- Pre-Build Releases: [Pre_Builds](https://github.com/Akshay-86/LazyVault/releases/tag/Pre_Builds)`,
    defaultRelease: {
      tagName: "Pre_Builds",
      version: "Pre-Build",
      rawName: "Pre_Builds (17c8897)",
      publishedAt: "2026-03-01T00:00:00Z",
      body: "Zero-Trust edge storage protocol pre-build release binaries.",
      htmlUrl: "https://github.com/Akshay-86/LazyVault/releases/tag/Pre_Builds",
      isPrerelease: true,
      hasApk: true,
      primaryAsset: {
        name: "app-universal-release.apk",
        downloadUrl: "https://github.com/Akshay-86/LazyVault/releases/download/Pre_Builds/app-universal-release.apk",
        sizeBytes: 52219084,
        sizeFormatted: "49.8 MB",
        arch: "Universal",
        isApk: true,
      },
      allAssets: [
        { name: "app-universal-release.apk", downloadUrl: "https://github.com/Akshay-86/LazyVault/releases/download/Pre_Builds/app-universal-release.apk", sizeBytes: 52219084, sizeFormatted: "49.8 MB", arch: "Universal", isApk: true },
        { name: "app-arm64-v8a-release.apk", downloadUrl: "https://github.com/Akshay-86/LazyVault/releases/download/Pre_Builds/app-arm64-v8a-release.apk", sizeBytes: 20447232, sizeFormatted: "19.5 MB", arch: "ARM64 (v8a)", isApk: true },
        { name: "app-armeabi-v7a-release.apk", downloadUrl: "https://github.com/Akshay-86/LazyVault/releases/download/Pre_Builds/app-armeabi-v7a-release.apk", sizeBytes: 16986931, sizeFormatted: "16.2 MB", arch: "ARMv7 (armeabi)", isApk: true },
        { name: "app-x86_64-release.apk", downloadUrl: "https://github.com/Akshay-86/LazyVault/releases/download/Pre_Builds/app-x86_64-release.apk", sizeBytes: 23383244, sizeFormatted: "22.3 MB", arch: "x86_64", isApk: true },
      ],
    },
  },
  "termux-app": {
    customTitle: "Termux (Secondary User Fork)",
    badge: "Terminal & Systems",
    category: "systems",
    featured: true,
    accent: "blue",
    summary: "Enhanced Termux terminal emulator fork for Android featuring secondary user profile support, process stability, and custom packages.",
    techStack: ["Java", "C", "Android NDK", "Linux Userspace", "POSIX"],
    defaultReadme: `# Termux (Secondary User Profile Fork)

> Enhanced Termux terminal emulator fork for Android adding reliable **secondary user profile support**, improved process stability, and custom Linux userspace packaging.

## What Changed in This Fork

- **Secondary User Support**: Resolves multi-user Android UID/path constraints so Termux environments initialize cleanly outside the primary user \`0\` profile.
- **Native JNI & POSIX Layer**: Built with Java, C, and Android NDK bridging terminal PTY sessions cleanly to the Linux userspace shell.
- **Multi-ABI Distribution**: Packaged for Universal, \`arm64-v8a\`, \`armeabi-v7a\`, \`x86_64\`, and \`x86\` targets.

## Supported APK Targets

| Architecture | Filename |
| :--- | :--- |
| Universal | \`termux-app_apt-android-7-release_universal.apk\` |
| ARM64 (\`arm64-v8a\`) | \`termux-app_apt-android-7-release_arm64-v8a.apk\` |
| ARMv7 (\`armeabi-v7a\`) | \`termux-app_apt-android-7-release_armeabi-v7a.apk\` |
| \`x86_64\` | \`termux-app_apt-android-7-release_x86_64.apk\` |
| \`x86\` (32-bit) | \`termux-app_apt-android-7-release_x86.apk\` |

## Source & Releases

\`\`\`bash
git clone https://github.com/Akshay-86/termux-app.git
cd termux-app
./gradlew assembleRelease
\`\`\`

- Repository: [github.com/Akshay-86/termux-app](https://github.com/Akshay-86/termux-app)
- Latest Release: [Latest Release](https://github.com/Akshay-86/termux-app/releases/tag/latest)`,
    defaultRelease: {
      tagName: "latest",
      version: "Latest Release",
      rawName: "Termux (Secondary User Support) - Latest Release",
      publishedAt: "2026-02-15T00:00:00Z",
      body: "Enhanced Termux release packages with secondary user profile stability.",
      htmlUrl: "https://github.com/Akshay-86/termux-app/releases/tag/latest",
      isPrerelease: false,
      hasApk: true,
      primaryAsset: {
        name: "termux-app_apt-android-7-release_universal.apk",
        downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_universal.apk",
        sizeBytes: 120376524,
        sizeFormatted: "114.8 MB",
        arch: "Universal",
        isApk: true,
      },
      allAssets: [
        { name: "termux-app_apt-android-7-release_universal.apk", downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_universal.apk", sizeBytes: 120376524, sizeFormatted: "114.8 MB", arch: "Universal", isApk: true },
        { name: "termux-app_apt-android-7-release_arm64-v8a.apk", downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_arm64-v8a.apk", sizeBytes: 33554432, sizeFormatted: "32.0 MB", arch: "ARM64 (v8a)", isApk: true },
        { name: "termux-app_apt-android-7-release_armeabi-v7a.apk", downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_armeabi-v7a.apk", sizeBytes: 30513561, sizeFormatted: "29.1 MB", arch: "ARMv7 (armeabi)", isApk: true },
        { name: "termux-app_apt-android-7-release_x86_64.apk", downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_x86_64.apk", sizeBytes: 33449574, sizeFormatted: "31.9 MB", arch: "x86_64", isApk: true },
        { name: "termux-app_apt-android-7-release_x86.apk", downloadUrl: "https://github.com/Akshay-86/termux-app/releases/download/latest/termux-app_apt-android-7-release_x86.apk", sizeBytes: 32715571, sizeFormatted: "31.2 MB", arch: "x86 (32-bit)", isApk: true },
      ],
    },
  },
  "Sign_Translator": {
    customTitle: "VoxIgnota (ASL Translator)",
    badge: "Edge AI / ASL",
    category: "android",
    featured: true,
    accent: "cyan",
    summary: "On-device real-time American Sign Language (ASL) gesture recognition translating camera video into natural text with zero cloud latency.",
    techStack: ["Kotlin", "Computer Vision", "TensorFlow Lite", "CameraX"],
    defaultReadme: `# VoxIgnota — Real-Time ASL Translator

> On-device American Sign Language (ASL) gesture recognition translating live CameraX video frames into natural text with zero cloud latency.

## Pipeline Overview

1. **Camera Capture**: Low-latency frame stream via Android **CameraX**.
2. **Local Inference**: On-device **TensorFlow Lite** model evaluates hand landmarks and sign gestures completely offline.
3. **Text Output**: Real-time gesture classification renders directly in the Kotlin Android UI without sending video frames over the network.

## Stack

| Layer | Technology |
| :--- | :--- |
| App Runtime | Kotlin / Android SDK |
| Video Pipeline | CameraX |
| Edge ML | TensorFlow Lite + Computer Vision |
| Release Binary | \`VoxIgnota.apk\` (\`v2.5.6\`) |

## Build

\`\`\`bash
git clone https://github.com/Akshay-86/Sign_Translator.git
cd Sign_Translator
./gradlew assembleRelease
\`\`\`

- Repository: [github.com/Akshay-86/Sign_Translator](https://github.com/Akshay-86/Sign_Translator)
- Release \`v2.5.6\`: [VoxIgnota.apk](https://github.com/Akshay-86/Sign_Translator/releases/tag/v2.5.6)`,
    defaultRelease: {
      tagName: "v2.5.6",
      version: "v2.5.6",
      rawName: "v2.5.6",
      publishedAt: "2026-01-20T00:00:00Z",
      body: "VoxIgnota on-device real-time ASL sign translator APK release.",
      htmlUrl: "https://github.com/Akshay-86/Sign_Translator/releases/tag/v2.5.6",
      isPrerelease: false,
      hasApk: true,
      primaryAsset: {
        name: "VoxIgnota.apk",
        downloadUrl: "https://github.com/Akshay-86/Sign_Translator/releases/download/v2.5.6/VoxIgnota.apk",
        sizeBytes: 35546726,
        sizeFormatted: "33.9 MB",
        arch: "Android APK",
        isApk: true,
      },
      allAssets: [
        { name: "VoxIgnota.apk", downloadUrl: "https://github.com/Akshay-86/Sign_Translator/releases/download/v2.5.6/VoxIgnota.apk", sizeBytes: 35546726, sizeFormatted: "33.9 MB", arch: "Android APK", isApk: true },
      ],
    },
  },
  "Akshay-86.github.io": {
    customTitle: "Portfolio OS",
    badge: "Multi-Theme Developer OS",
    category: "web",
    featured: true,
    accent: "amber",
    summary: "Personal developer operating system featuring 6 distinct UI architectures (Material 3 Expressive, Minimal, Bento, Glass, Cyber, Terminal) with dynamic release tracking.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Firebase", "GitHub API"],
    defaultReadme: `# Portfolio OS (\`Akshay-86.github.io\`)

> Multi-architecture developer portfolio built with **Next.js App Router**, **React**, and **Tailwind CSS**, featuring 6 switchable spatial UIs, dedicated case-study routes, and live GitHub release tracking.

## UI Architectures

| Theme ID | Visual Grammar |
| :--- | :--- |
| \`material3\` | Material 3 Expressive tonal surfaces, organic SVG masks, and dynamic seed palettes |
| \`minimal\` | Sticky editorial rail and hairline-divided systems archive |
| \`bento\` | 12-column mixed-span modular dashboard grid |
| \`glass\` | Spatial desktop canvas with floating bottom dock |
| \`cyber\` | Sharp 0px tactical HUD split-pane workstation |
| \`terminal\` | Pure Arch Linux TTY shell supporting keyboard commands |

## Local Development

\`\`\`bash
git clone https://github.com/Akshay-86/Akshay-86.github.io.git
cd Akshay-86.github.io
npm install
npm run dev
\`\`\`

- Live Repository: [github.com/Akshay-86/Akshay-86.github.io](https://github.com/Akshay-86/Akshay-86.github.io)`,
  },
  "WindowsDotFiles": {
    customTitle: "Windows Dotfiles & Setup",
    badge: "Systems & Workflow",
    category: "systems",
    featured: false,
    accent: "slate",
    summary: "Personal Windows workstation dotfiles, terminal configurations, automated shell scripts, and curated setup with video demo.",
    techStack: ["PowerShell", "Batch", "Windows Terminal", "Dotfiles"],
    defaultReadme: `# Windows Dotfiles & Workstation Setup

> Personal Windows environment configurations, PowerShell and Batch automation scripts, and Windows Terminal profiles.

## Included Components

- **Windows Terminal Profiles**: Custom keybindings, color schemes, and shell launch configurations.
- **PowerShell & Batch Scripts**: Reproducible setup helpers for bootstrapping development tools.
- **Setup Demo**: Recorded walkthrough demonstrating the configured terminal workflow.

## Usage

\`\`\`powershell
git clone https://github.com/Akshay-86/WindowsDotFiles.git
cd WindowsDotFiles
\`\`\`

- Repository: [github.com/Akshay-86/WindowsDotFiles](https://github.com/Akshay-86/WindowsDotFiles)`,
  },
  "MyWorld": {
    customTitle: "MyWorld 3D",
    badge: "3D Graphics & Models",
    category: "systems",
    featured: false,
    accent: "pink",
    summary: "3D scene and modeling project featuring packaged 3D asset archives and experimental graphics rendering.",
    techStack: ["C++", "3D Modeling", "Assets"],
    defaultReadme: `# MyWorld 3D

> Experimental 3D scene composition, packaged model asset archives, and C++ graphics rendering exploration.

## Highlights

- **C++ Rendering Experiments**: Exploring scene structure, geometry loading, and asset packaging.
- **Packaged 3D Assets**: Bundled model archives included alongside source code.

\`\`\`bash
git clone https://github.com/Akshay-86/MyWorld.git
cd MyWorld
\`\`\`

- Repository: [github.com/Akshay-86/MyWorld](https://github.com/Akshay-86/MyWorld)`,
  },
};

/**
 * Filter tags for project filtering
 */
export const PROJECT_FILTER_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "apk", label: "APKs & Releases" },
  { id: "android", label: "Android & Kotlin" },
  { id: "systems", label: "C++ & Systems" },
  { id: "web", label: "Web & Fullstack" },
];
