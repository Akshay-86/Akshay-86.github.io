import { getProjectSlug } from "@/lib/projectHelpers";

export const STYLES = [
  "material3",
  "minimal",
  "bento",
  "glass",
  "cyber",
  "terminal",
];

export const ALL_COMMANDS = [
  "help",
  "clear",
  "whoami",
  "uname",
  "neofetch",
  "fastfetch",
  "date",
  "ls",
  "cd",
  "cat",
  "readme",
  "open",
  "inspect",
  "about",
  "skills",
  "experience",
  "achievements",
  "contact",
  "heatmap",
  "activity",
  "projects",
  "releases",
  "download",
  "apk",
  "resume",
  "fetch",
  "theme",
  "style",
  "enable",
  "disable",
  "refresh",
  "sudo",
  "exit",
];

export const ADMIN_COMMANDS = [
  "add",
  "edit",
  "delete",
  "passwd",
  "list-local",
];

export const COMMANDS_WITH_ARGS = [
  "cd",
  "cat",
  "readme",
  "open",
  "inspect",
  "theme",
  "style",
  "enable",
  "disable",
  "add",
  "edit",
  "delete",
  "download",
  "apk",
  "projects",
  "uname",
];

export const CAT_FILES = [
  "README.md",
  "about.txt",
  "skills.json",
  "experience.log",
  "achievements.dat",
  "contact.cfg",
];

export const CD_DIRS = ["~", "projects", "..", "~/projects", "/about"];

export const ROOT_FS_ENTRIES = [
  { name: "README.md", kind: "file", size: "1.4K" },
  { name: "about.txt", kind: "file", size: "892B" },
  { name: "skills.json", kind: "file", size: "1.1K" },
  { name: "projects/", kind: "dir", size: "4.0K" },
  { name: "experience.log", kind: "file", size: "960B" },
  { name: "achievements.dat", kind: "file", size: "1.2K" },
  { name: "contact.cfg", kind: "file", size: "420B" },
];

export const INITIAL_TERMINAL_HISTORY = [
  { type: "banner", content: "Arch Linux 6.12.9-arch1-1 (tty1)" },
  { type: "banner", content: "portfolio-os login: akshay (automatic login)" },
  { type: "banner", content: "Last login: on tty1" },
  {
    type: "banner-hint",
    content:
      "Type 'help' for commands, 'style <theme>' to switch UI, or 'open <project>' to view case study.",
  },
];

export const HELP_SECTIONS = [
  {
    title: null,
    items: [
      { cmd: "help", desc: "Show available commands" },
      { cmd: "ls", desc: "[dir|-la] - List directory contents (ls, ls projects, ls -la)" },
      { cmd: "cd", desc: "[dir] - Change directory (~, projects, /projects/<slug>, /about)" },
      {
        cmd: "cat",
        desc: "[file|project] - Print file (about.txt, skills.json, README.md, <project>/README.md)",
      },
      { cmd: "readme", desc: "<project> - Print plain-text project README.md" },
      { cmd: "open", desc: "<project|about> - Navigate to /projects/<slug> or /about (alias: inspect)" },
      { cmd: "clear", desc: "[cache] - Clear TTY screen or reset local storage" },
      { cmd: "whoami", desc: "Print effective user id and privileges" },
      { cmd: "uname", desc: "[-a|-r|-m] - Print kernel & system information" },
      { cmd: "neofetch", desc: "Display Arch Linux / portfolio system info (alias: fastfetch)" },
      { cmd: "date", desc: "Print current system date and time" },
      { cmd: "sudo", desc: "Authenticate as root admin" },
    ],
  },
  {
    title: "Projects & Releases:",
    items: [
      { cmd: "projects", desc: "[filter] - List repositories (e.g. projects apk, projects android)" },
      { cmd: "releases", desc: "List projects with downloadable APK / binary assets" },
      { cmd: "download", desc: "[name|resume] - Download release asset or resume PDF" },
      { cmd: "apk", desc: "[name] - Shortcut to download project APK" },
      { cmd: "resume", desc: "Download Akshay's Resume (PDF)" },
    ],
  },
  {
    title: "Bio & Telemetry:",
    items: [
      { cmd: "about", desc: "Print biography summary ('open about' opens /about)" },
      { cmd: "skills", desc: "Print technical stack across Android & Systems" },
      { cmd: "experience", desc: "Print education & engineering experience" },
      { cmd: "achievements", desc: "Print milestones & key projects" },
      { cmd: "contact", desc: "Print email, GitHub, LinkedIn & resume links" },
      { cmd: "heatmap", desc: "Show GitHub contribution graph (alias: activity)" },
    ],
  },
  {
    title: "System & UI Switching:",
    items: [
      {
        cmd: "style",
        desc: `[${STYLES.join("|")}] - Switch UI style back to GUI or another theme`,
      },
      { cmd: "theme", desc: "[dark|light|toggle] - Switch TTY color scheme" },
      { cmd: "enable boot", desc: "Configure boot sequence frequency" },
      { cmd: "disable boot", desc: "Disable boot sequence on visit" },
      { cmd: "refresh", desc: "Reload application" },
    ],
  },
];

export const ADMIN_HELP_ITEMS = [
  { cmd: "add project", desc: "Add a project to cloud Firestore" },
  { cmd: "edit project", desc: "<name> - Edit a cloud project" },
  { cmd: "delete project", desc: "<name> - Delete a cloud project" },
  { cmd: "list-local", desc: "List all cloud-persisted projects" },
  { cmd: "passwd", desc: "Change admin password" },
];

/**
 * SHA-256 hash helper using the Web Crypto API.
 */
export async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Computes Levenshtein edit distance between two strings.
 */
export function levenshtein(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0
    )
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      matrix[i][j] =
        a[i - 1] === b[j - 1]
          ? matrix[i - 1][j - 1]
          : 1 +
            Math.min(
              matrix[i - 1][j],
              matrix[i][j - 1],
              matrix[i - 1][j - 1]
            );
    }
  }
  return matrix[a.length][b.length];
}

/**
 * Suggests the closest valid command for typos.
 */
export function findCommandSuggestion(input, isAdmin = false) {
  const cmd = String(input || "").toLowerCase();
  if (cmd.length < 2) return null;
  const allCmds = isAdmin ? [...ALL_COMMANDS, ...ADMIN_COMMANDS] : ALL_COMMANDS;
  const prefixMatches = allCmds.filter((c) => c.startsWith(cmd));
  if (prefixMatches.length === 1) return prefixMatches[0];
  let bestMatch = null;
  let bestScore = Infinity;
  for (const command of allCmds) {
    const dist = levenshtein(cmd, command);
    if (dist <= 2 && dist < bestScore) {
      bestScore = dist;
      bestMatch = command;
    }
  }
  return bestMatch;
}

/**
 * Resolves a project by slug, exact name/title, prefix, or partial substring.
 */
export function resolveProjectMatch(query, projects = []) {
  const normalized = String(query || "")
    .replace(/^["']|["']$/g, "")
    .trim()
    .toLowerCase();
  if (!normalized || !Array.isArray(projects)) return null;

  return (
    projects.find((p) => getProjectSlug(p) === normalized) ||
    projects.find((p) => (p.name || "").toLowerCase() === normalized) ||
    projects.find(
      (p) => p.customTitle && p.customTitle.toLowerCase() === normalized
    ) ||
    projects.find((p) => getProjectSlug(p).startsWith(normalized)) ||
    projects.find((p) => (p.name || "").toLowerCase().startsWith(normalized)) ||
    projects.find(
      (p) =>
        (p.name || "").toLowerCase().includes(normalized) ||
        (p.customTitle && p.customTitle.toLowerCase().includes(normalized)) ||
        getProjectSlug(p).includes(normalized)
    ) ||
    null
  );
}

/**
 * Resolves an `open` / `inspect` / `cd /projects/<slug>` target into an app route.
 */
export function resolveOpenRoute(rawTarget, projects = []) {
  const cleaned = String(rawTarget || "")
    .replace(/^["']|["']$/g, "")
    .trim();
  if (!cleaned) return null;

  const lower = cleaned.toLowerCase().replace(/\/+$/, "");

  if (lower === "about" || lower === "/about" || lower === "about.txt") {
    return { kind: "about", route: "/about", label: "About" };
  }

  // Strip optional /projects/ or ~/projects/ prefix when resolving a project target
  const stripped = lower
    .replace(/^~\/projects\//, "")
    .replace(/^\/?projects\//, "");

  if (!stripped) return null;

  const match = resolveProjectMatch(stripped, projects);
  if (!match) return null;

  const slug = getProjectSlug(match);
  return {
    kind: "project",
    route: `/projects/${slug}`,
    slug,
    label: match.customTitle || match.name,
    project: match,
  };
}

/**
 * Canonical internal route path for a project.
 */
export function getProjectRoute(project) {
  return `/projects/${getProjectSlug(project)}`;
}

/**
 * Computes Tab autocomplete result without performing React side effects.
 * Returns `{ nextInput, matches, completionPrefix }`.
 */
export function computeTabCompletion(
  currentInput,
  { isAdmin = false, inputDir = "~", allProjects = [], firebaseProjects = [] } = {}
) {
  const parts = String(currentInput || "")
    .split(" ")
    .filter((p, i, arr) => p !== "" || i === arr.length - 1);

  if (parts.length === 0) {
    return { nextInput: currentInput, matches: [], completionPrefix: "" };
  }

  // 1st token: command name
  if (parts.length === 1) {
    const partial = parts[0].toLowerCase();
    if (!partial) {
      return { nextInput: currentInput, matches: [], completionPrefix: "" };
    }
    const allCmds = isAdmin ? [...ALL_COMMANDS, ...ADMIN_COMMANDS] : ALL_COMMANDS;
    const matches = allCmds.filter((c) => c.startsWith(partial));
    if (matches.length === 1) {
      const cmd = matches[0];
      return {
        nextInput: COMMANDS_WITH_ARGS.includes(cmd) ? `${cmd} ` : cmd,
        matches: [],
        completionPrefix: "",
      };
    }
    return { nextInput: currentInput, matches, completionPrefix: "" };
  }

  // 2nd token: command argument
  if (parts.length === 2) {
    const cmd = parts[0].toLowerCase();
    const partial = parts[1].toLowerCase();

    if (cmd === "open" || cmd === "inspect") {
      const slugCandidates = Array.from(
        new Set(["about", ...allProjects.map((p) => getProjectSlug(p))])
      );
      const matches = slugCandidates.filter((s) =>
        s.toLowerCase().startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "readme") {
      const slugCandidates = Array.from(
        new Set(allProjects.map((p) => p.name))
      );
      const matches = slugCandidates.filter((s) =>
        s.toLowerCase().startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "download" || cmd === "apk") {
      const releaseProjNames = allProjects
        .filter((p) => p.latestRelease)
        .map((p) => p.name);
      const candidates = ["resume", ...releaseProjNames];
      const matches = candidates.filter((o) =>
        o.toLowerCase().startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "cat") {
      if (partial.includes("/")) {
        const [projPart, filePart = ""] = partial.split("/");
        const projectMatch = resolveProjectMatch(projPart, allProjects);
        if (projectMatch && "readme.md".startsWith(filePart)) {
          return {
            nextInput: `${cmd} ${projectMatch.name}/README.md`,
            matches: [],
            completionPrefix: "",
          };
        }
      }
      const fileCandidates =
        inputDir === "~/projects"
          ? [
              ...allProjects.map((p) => p.name),
              ...allProjects.map((p) => `${p.name}/README.md`),
            ]
          : [...CAT_FILES, ...allProjects.map((p) => p.name)];
      const matches = fileCandidates.filter((f) =>
        f.toLowerCase().startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "cd") {
      const projectRoutes = allProjects.map(
        (p) => `/projects/${getProjectSlug(p)}`
      );
      const candidates = [...CD_DIRS, ...projectRoutes];
      const matches = candidates.filter((d) =>
        d.toLowerCase().startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "theme") {
      const matches = ["dark", "light", "toggle"].filter((o) =>
        o.startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "style") {
      const matches = STYLES.filter((s) => s.startsWith(partial));
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "uname") {
      const matches = ["-a", "-r", "-m", "-n", "-s"].filter((f) =>
        f.startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (cmd === "enable" || cmd === "disable") {
      const matches = ["boot"].filter((o) => o.startsWith(partial));
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: "" };
    }

    if (cmd === "projects") {
      const matches = ["apk", "android", "systems", "web"].filter((o) =>
        o.startsWith(partial)
      );
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: `${cmd} ` };
    }

    if (["add", "edit", "delete"].includes(cmd) && isAdmin) {
      const matches = ["project"].filter((o) => o.startsWith(partial));
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${matches[0]} `,
          matches: [],
          completionPrefix: "",
        };
      }
      return { nextInput: currentInput, matches, completionPrefix: "" };
    }

    return { nextInput: currentInput, matches: [], completionPrefix: "" };
  }

  // 3rd token: cloud project names for edit/delete
  if (parts.length === 3) {
    const cmd = parts[0].toLowerCase();
    const sub = parts[1].toLowerCase();
    const partial = parts[2].toLowerCase();

    if ((cmd === "edit" || cmd === "delete") && sub === "project" && isAdmin) {
      const matches = (firebaseProjects || [])
        .filter((p) => p.name.toLowerCase().startsWith(partial))
        .map((p) => p.name);
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${sub} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return {
        nextInput: currentInput,
        matches,
        completionPrefix: `${cmd} ${sub} `,
      };
    }

    if (cmd === "enable" && sub === "boot") {
      const matches = ["always", "once"].filter((o) => o.startsWith(partial));
      if (matches.length === 1) {
        return {
          nextInput: `${cmd} ${sub} ${matches[0]}`,
          matches: [],
          completionPrefix: "",
        };
      }
      return {
        nextInput: currentInput,
        matches,
        completionPrefix: `${cmd} ${sub} `,
      };
    }
  }

  return { nextInput: currentInput, matches: [], completionPrefix: "" };
}

/**
 * Pure text formatters for biographical and portfolio data files/commands.
 */
export function formatAboutOutput(personalInfo) {
  return `${personalInfo.fullName} (${personalInfo.handle})\n${personalInfo.tagline}\n\n${(
    personalInfo.aboutParagraphs || []
  ).join("\n\n")}`;
}

export function formatSkillsOutput(skillsData = []) {
  return skillsData
    .map((s) => `${s.category.toUpperCase()}: ${s.tools.join(", ")}`)
    .join("\n");
}

export function formatSkillsJson(skillsData = []) {
  return JSON.stringify(
    Object.fromEntries(
      skillsData.map((s) => [
        s.category.toLowerCase().replace(/[^a-z0-9]/g, "_"),
        s.tools,
      ])
    ),
    null,
    2
  );
}

export function formatExperienceOutput(experienceData = []) {
  return experienceData
    .map((e) => `[${e.period}] ${e.role} @ ${e.company}\n  -> ${e.desc}`)
    .join("\n\n");
}

export function formatAchievementsOutput(achievementsData = []) {
  return achievementsData
    .map((a) => `[*] ${a.title} [${a.tag}]\n  -> ${a.desc}`)
    .join("\n\n");
}

export function formatContactOutput(personalInfo) {
  return `email    : ${personalInfo.contact?.email || ""}\ngithub   : ${
    personalInfo.contact?.github || ""
  }\nlinkedin : ${personalInfo.contact?.linkedin || ""}\nresume   : ${
    personalInfo.contact?.resumeUrl || ""
  }`;
}

export function formatContactCfg(personalInfo) {
  return `[contact]
email      = ${personalInfo.contact?.email || ""}
github     = ${personalInfo.contact?.github || ""}
linkedin   = ${personalInfo.contact?.linkedin || ""}
instagram  = ${personalInfo.contact?.instagram || ""}
resume     = ${personalInfo.contact?.resumeUrl || ""}

status     = Open to high-impact systems & Android engineering opportunities`;
}

/**
 * Formats Arch Linux `uname` output for common flags.
 */
export function formatUnameOutput(flagArg = "") {
  const flag = String(flagArg || "").trim();
  if (!flag || flag === "-s") return "Linux";
  if (flag === "-n") return "archlinux";
  if (flag === "-r") return "6.12.9-arch1-1";
  if (flag === "-m") return "x86_64";
  if (flag === "-o") return "GNU/Linux";
  if (flag === "-a") {
    return "Linux archlinux 6.12.9-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux";
  }
  return `uname: invalid option -- '${flag.replace(/^-+/, "")}'`;
}

/**
 * Formats a clean plain-text README.md for the portfolio root.
 */
export function formatPortfolioReadme(personalInfo, projectCount = 0) {
  return `# ${personalInfo.fullName || "Akshay"} (${personalInfo.handle || "@Akshay-86"})

${personalInfo.tagline || ""}

## Environment
- Location : ${personalInfo.location || "India"}
- Education: ${personalInfo.college || ""} / ${personalInfo.diplomaCollege || ""}
- Projects : ${projectCount} indexed repositories
- UI Switch: Run \`style <material3|minimal|bento|glass|cyber|terminal>\`

## Quick Navigation
- \`ls projects\`           List indexed projects
- \`open <project>\`        Open project case study page
- \`cat <project>/README.md\` Read project README in TTY
- \`releases\`              Show downloadable APKs and binaries`;
}

/**
 * Formats a project's Markdown README (or synthesized fallback) for plain-text TTY display.
 */
export function formatProjectReadme(project) {
  if (!project) return "";
  const raw =
    typeof project.readme === "string" && project.readme.trim().length > 0
      ? project.readme
      : null;

  if (raw) {
    return raw
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  const title = project.customTitle || project.name || "Project";
  const summary = project.summary || project.description || "No description provided.";
  const stack =
    Array.isArray(project.techStack) && project.techStack.length > 0
      ? project.techStack.join(", ")
      : project.language || "N/A";
  const version = project.version || project.latestRelease?.tagName || "N/A";
  const repo = project.html_url || "N/A";

  return `# ${title}

${summary}

## Metadata
- Stack  : ${stack}
- Version: ${version}
- Stars  : ${project.stargazers_count ?? 0}
- Repo   : ${repo}`;
}

/**
 * Returns compact Arch Linux ASCII art and system info lines for `neofetch`/`fastfetch`.
 */
export function formatNeofetchData({
  projectCount = 0,
  themeMode = "dark",
  currentStyle = "terminal",
  isAdmin = false,
} = {}) {
  const asciiLines = [
    "       /\\       ",
    "      /  \\      ",
    "     /\\   \\     ",
    "    /      \\    ",
    "   /   ,,   \\   ",
    "  /   |  |  -\\  ",
    " /_-''    ''-_\\ ",
  ];

  const user = isAdmin ? "root" : "akshay";
  const infoLines = [
    { key: null, val: `${user}@archlinux` },
    { key: null, val: "----------------" },
    { key: "OS", val: "Arch Linux x86_64 (Portfolio OS)" },
    { key: "Kernel", val: "6.12.9-arch1-1" },
    { key: "Shell", val: "bash 5.2.37" },
    { key: "TTY", val: "tty1 (pure)" },
    { key: "Host", val: "SRKR Engineering College" },
    { key: "Focus", val: "Native Android (Kotlin/Java) & Systems (C/C++)" },
    { key: "Packages", val: `${projectCount} (github-repos)` },
    { key: "Theme", val: `${themeMode} / style=${currentStyle}` },
  ];

  return { asciiLines, infoLines };
}

/**
 * Triggers a browser file download via an ephemeral anchor element.
 */
export function triggerFileDownload(url, filename, openInNewTab = false) {
  if (typeof document === "undefined" || !url) return;
  const link = document.createElement("a");
  link.href = url;
  if (filename) link.download = filename;
  if (openInNewTab) link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
