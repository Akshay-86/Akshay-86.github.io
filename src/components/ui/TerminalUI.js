"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import GitHubHeatmap from "./GitHubHeatmap";
import {
  PERSONAL_INFO,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

// SHA-256 hash function using Web Crypto API
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

const STYLES = ["minimal", "bento", "glass", "cyber", "terminal"];
const ALL_COMMANDS = [
  "help", "clear", "whoami", "date", "ls", "cd", "cat",
  "about", "skills", "experience", "achievements", "contact",
  "heatmap", "activity",
  "projects", "releases", "download", "apk", "resume", "fetch",
  "theme", "style", "enable", "refresh", "sudo", "exit"
];
const ADMIN_COMMANDS = ["add project", "edit project", "delete project", "passwd", "list-local"];
const CAT_FILES = ["about.txt", "skills.json", "experience.log", "achievements.dat", "contact.cfg"];
const CD_DIRS = ["~", "projects", "..", "~/projects"];

export default function TerminalUI({ publicProjects, privateProjects, controls }) {
  const {
    themeMode,
    setThemeMode,
    currentStyle,
    setCurrentStyle,
    addLocalProject,
    editLocalProject,
    deleteLocalProject,
    getAdminHash,
    setAdminHash,
    setBootPref,
    firebaseProjects,
  } = controls || {};

  const allProjects = [...(publicProjects || []), ...(privateProjects || [])];

  const [history, setHistory] = useState([
    { type: "system", content: "Welcome to Portfolio OS v0.0.1 [Systems Terminal]" },
    { type: "system", content: "Type 'help' to view available commands. Tab to autocomplete, ↑/↓ for history." },
  ]);
  const [inputDir, setInputDir] = useState("~");
  const [inputValue, setInputValue] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [shouldScroll, setShouldScroll] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Interactive mode state machine
  const [mode, setMode] = useState("normal");
  const [sudoProject, setSudoProject] = useState({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [passwdTemp, setPasswdTemp] = useState({});

  // Auto-scroll on new command or output
  useEffect(() => {
    if (shouldScroll) {
      if (bottomRef.current) {
        bottomRef.current.scrollIntoView({ behavior: "smooth" });
      }
      setShouldScroll(false);
    }
  }, [shouldScroll]);

  // Levenshtein distance for fuzzy suggestions
  const levenshtein = (a, b) => {
    const matrix = Array.from({ length: a.length + 1 }, (_, i) =>
      Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        matrix[i][j] =
          a[i - 1] === b[j - 1]
            ? matrix[i - 1][j - 1]
            : 1 + Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]);
      }
    }
    return matrix[a.length][b.length];
  };

  const findSuggestion = useCallback(
    (input) => {
      const cmd = input.toLowerCase();
      if (cmd.length < 2) return null;
      const allCmds = isAdmin
        ? [...ALL_COMMANDS, "add", "edit", "delete", "passwd", "list-local"]
        : ALL_COMMANDS;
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
    },
    [isAdmin]
  );

  // Tab autocomplete handler
  const handleTabComplete = (currentInput) => {
    const parts = currentInput.split(" ").filter((p, i, arr) => p !== "" || i === arr.length - 1);
    if (parts.length === 0) return currentInput;

    // 1st part completion (command names)
    if (parts.length === 1) {
      const partial = parts[0].toLowerCase();
      if (!partial) return currentInput;

      const adminCmds = ["add", "edit", "delete", "passwd", "list-local"];
      const allCmds = isAdmin ? [...ALL_COMMANDS, ...adminCmds] : ALL_COMMANDS;
      const matches = allCmds.filter((c) => c.startsWith(partial));

      if (matches.length === 1) {
        const cmd = matches[0];
        const needsArgs = [
          "cd", "cat", "theme", "style", "enable",
          "add", "edit", "delete", "download", "apk", "projects"
        ].includes(cmd);
        return needsArgs ? `${cmd} ` : cmd;
      }

      if (matches.length > 1) {
        setHistory((prev) => [
          ...prev,
          {
            type: "output",
            content: (
              <div className="flex flex-wrap gap-2 pt-1 pb-1">
                {matches.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setInputValue(m + (["cd", "cat", "theme", "style", "enable", "download", "apk", "projects"].includes(m) ? " " : ""));
                      inputRef.current?.focus();
                    }}
                    className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                  >
                    {m}
                  </button>
                ))}
              </div>
            ),
          },
        ]);
        setShouldScroll(true);
      }
      return currentInput;
    }

    // 2nd part completion (arguments)
    if (parts.length === 2) {
      const cmd = parts[0].toLowerCase();
      const partial = parts[1].toLowerCase();

      if (cmd === "download" || cmd === "apk") {
        const releaseProjNames = allProjects.filter((p) => p.latestRelease).map((p) => p.name);
        const candidates = ["resume", ...releaseProjNames];
        const matches = candidates.filter((o) => o.toLowerCase().startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              content: (
                <div className="flex flex-wrap gap-2 pt-1 pb-1">
                  {matches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setInputValue(`${cmd} ${m}`);
                        inputRef.current?.focus();
                      }}
                      className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ),
            },
          ]);
          setShouldScroll(true);
        }
        return currentInput;
      }

      if (cmd === "cat") {
        const fileCandidates = inputDir === "~/projects"
          ? allProjects.map((p) => p.name)
          : [...CAT_FILES, ...allProjects.map((p) => p.name)];
        const matches = fileCandidates.filter((f) => f.toLowerCase().startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              content: (
                <div className="flex flex-wrap gap-2 pt-1 pb-1">
                  {matches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setInputValue(`${cmd} ${m}`);
                        inputRef.current?.focus();
                      }}
                      className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ),
            },
          ]);
          setShouldScroll(true);
        }
        return currentInput;
      }

      if (cmd === "cd") {
        const matches = CD_DIRS.filter((d) => d.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              content: (
                <div className="flex flex-wrap gap-2 pt-1 pb-1">
                  {matches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setInputValue(`${cmd} ${m}`);
                        inputRef.current?.focus();
                      }}
                      className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ),
            },
          ]);
          setShouldScroll(true);
        }
        return currentInput;
      }

      if (cmd === "theme") {
        const opts = ["dark", "light", "toggle"];
        const matches = opts.filter((o) => o.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        return currentInput;
      }

      if (cmd === "style") {
        const matches = STYLES.filter((s) => s.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              content: (
                <div className="flex flex-wrap gap-2 pt-1 pb-1">
                  {matches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setInputValue(`${cmd} ${m}`);
                        inputRef.current?.focus();
                      }}
                      className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ),
            },
          ]);
          setShouldScroll(true);
        }
        return currentInput;
      }

      if (cmd === "enable") {
        const matches = ["boot"].filter((o) => o.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        return currentInput;
      }

      if (cmd === "projects") {
        const opts = ["apk", "android", "systems", "web"];
        const matches = opts.filter((o) => o.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]}`;
        return currentInput;
      }

      if (["add", "edit", "delete"].includes(cmd) && isAdmin) {
        const matches = ["project"].filter((o) => o.startsWith(partial));
        if (matches.length === 1) return `${cmd} ${matches[0]} `;
        return currentInput;
      }
    }

    // 3rd part completion (project names for edit/delete)
    if (parts.length === 3) {
      const cmd = parts[0].toLowerCase();
      const sub = parts[1].toLowerCase();
      const partial = parts[2].toLowerCase();

      if ((cmd === "edit" || cmd === "delete") && sub === "project" && isAdmin) {
        const matches = (firebaseProjects || [])
          .filter((p) => p.name.toLowerCase().startsWith(partial))
          .map((p) => p.name);
        if (matches.length === 1) return `${cmd} ${sub} ${matches[0]}`;
        if (matches.length > 1) {
          setHistory((prev) => [
            ...prev,
            {
              type: "output",
              content: (
                <div className="flex flex-wrap gap-2 pt-1 pb-1">
                  {matches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setInputValue(`${cmd} ${sub} ${m}`);
                        inputRef.current?.focus();
                      }}
                      className="text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded text-xs cursor-pointer hover:underline"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ),
            },
          ]);
          setShouldScroll(true);
        }
      }
    }

    return currentInput;
  };

  // History navigation helper (used by both Arrow keys and Mobile buttons)
  const handleHistoryNav = (direction) => {
    if (mode !== "normal" || commandHistory.length === 0) return;
    if (direction === "up") {
      const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
      setHistoryIndex(newIndex);
      setInputValue(commandHistory[commandHistory.length - 1 - newIndex] || "");
    } else if (direction === "down") {
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue("");
      } else {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInputValue(commandHistory[commandHistory.length - 1 - newIndex] || "");
      }
    }
  };

  // Cancel any ongoing interactive mode
  const handleCancelInteractive = () => {
    setHistory((prev) => [...prev, { type: "system", content: "^C — Operation cancelled." }]);
    setMode("normal");
    setSudoProject({});
    setPasswdTemp({});
    setInputValue("");
    setShouldScroll(true);
  };

  const handleKeyDown = (e) => {
    // Ctrl+C cancels interactive mode
    if (e.ctrlKey && e.key === "c") {
      e.preventDefault();
      if (mode !== "normal") {
        handleCancelInteractive();
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      if (mode === "normal") {
        const completed = handleTabComplete(inputValue);
        setInputValue(completed);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      handleHistoryNav("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      handleHistoryNav("down");
    }
  };

  // Get prompt based on mode
  const getPrompt = () => {
    switch (mode) {
      case "password": return "Password: ";
      case "sudo-name": return "Project name (*): ";
      case "sudo-desc": return "Description: ";
      case "sudo-lang": return "Language (*): ";
      case "sudo-stars": return "Stars: ";
      case "sudo-url": return "Repository URL: ";
      case "sudo-start": return "Start date (*) (e.g. Jan 2024): ";
      case "sudo-end": return "End date (Enter for ongoing): ";
      case "sudo-tag": return "Tag (*) [local/private]: ";
      case "sudo-confirm": return "Save and update? (type 'yes'): ";
      case "boot-choose": return "Select option (1 or 2): ";
      case "passwd-old": return "Current password: ";
      case "passwd-new": return "New password: ";
      case "passwd-confirm": return "Confirm new password: ";
      case "edit-choose": return "Field to edit (name/desc/lang/stars/url/start/end/tag) or 'done': ";
      case "edit-value": return `New value for ${sudoProject.editField}: `;
      case "delete-confirm": return "Type 'yes' to confirm deletion: ";
      default: return `${isAdmin ? "root" : "akshay"}@${inputDir} ~$ `;
    }
  };

  const handleCommand = async (e) => {
    e.preventDefault();
    const raw = inputValue;
    const cmd = raw.trim();
    setInputValue("");

    // Universal cancellation command in interactive modes
    if (mode !== "normal") {
      const lower = cmd.toLowerCase();
      if (lower === "cancel" || lower === "quit" || (mode !== "password" && lower === "exit")) {
        const newHist = [...history, { type: "system", content: "Operation cancelled." }];
        setMode("normal");
        setSudoProject({});
        setPasswdTemp({});
        setHistory(newHist);
        setShouldScroll(true);
        return;
      }
    }

    // --- INTERACTIVE MODE HANDLERS ---

    if (mode === "password") {
      const newHist = [...history, { type: "input-masked", content: "Password: ********" }];
      if (!cmd) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Authentication cancelled.</span>) });
        setMode("normal");
      } else {
        try {
          const hash = await sha256(cmd);
          const storedHash = await getAdminHash?.();
          if (storedHash && hash === storedHash) {
            setIsAdmin(true);
            newHist.push({
              type: "output",
              content: (
                <div>
                  <div className="text-green-600 dark:text-green-400">✓ Authentication successful. Admin access granted.</div>
                  <div className="text-slate-500 dark:text-gray-500 mt-1">
                    Type <span className="font-bold text-blue-600 dark:text-blue-400">help</span> to see unlocked admin commands.
                  </div>
                </div>
              ),
            });
            setMode("normal");
          } else if (!storedHash) {
            newHist.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">No admin password set yet. Setting this as the admin password...</span>) });
            await setAdminHash?.(hash);
            setIsAdmin(true);
            newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Admin password set. Access granted. Type <span className="font-bold">help</span> for commands.</span>) });
            setMode("normal");
          } else {
            newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Authentication failed. Incorrect password.</span>) });
            setMode("normal");
          }
        } catch (err) {
          newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Network error: {err.message || "Failed to reach database."}</span>) });
          setMode("normal");
        }
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    // Password change modes
    if (mode === "passwd-old") {
      const newHist = [...history, { type: "input-masked", content: "Current password: ********" }];
      try {
        const hash = await sha256(cmd);
        const storedHash = await getAdminHash?.();
        if (hash !== storedHash) {
          newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Current password is incorrect.</span>) });
          setMode("normal");
        } else {
          setPasswdTemp({ oldHash: hash });
          setMode("passwd-new");
        }
      } catch (err) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Network error: {err.message || "Failed to reach database."}</span>) });
        setMode("normal");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "passwd-new") {
      const newHist = [...history, { type: "input-masked", content: "New password: ********" }];
      if (!cmd || cmd.length < 4) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Password must be at least 4 characters.</span>) });
      } else {
        const newHash = await sha256(cmd);
        setPasswdTemp((prev) => ({ ...prev, newHash }));
        setMode("passwd-confirm");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "passwd-confirm") {
      const newHist = [...history, { type: "input-masked", content: "Confirm password: ********" }];
      const confirmHash = await sha256(cmd);
      if (confirmHash !== passwdTemp.newHash) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Passwords do not match. Try again.</span>) });
        setMode("normal");
      } else {
        await setAdminHash?.(confirmHash);
        newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Password changed successfully.</span>) });
        setMode("normal");
      }
      setPasswdTemp({});
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-name") {
      const newHist = [...history, { type: "input-prompt", prompt: "Project name (*): ", content: cmd }];
      if (!cmd) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Project name is required.</span>) });
      } else {
        setSudoProject((prev) => ({ ...prev, name: cmd }));
        setMode("sudo-desc");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-desc") {
      const newHist = [...history, { type: "input-prompt", prompt: "Description: ", content: cmd || "(skipped)" }];
      setSudoProject((prev) => ({ ...prev, description: cmd || "" }));
      setMode("sudo-lang");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-lang") {
      const newHist = [...history, { type: "input-prompt", prompt: "Language (*): ", content: cmd }];
      if (!cmd) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Language is required.</span>) });
      } else {
        setSudoProject((prev) => ({ ...prev, language: cmd }));
        setMode("sudo-stars");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-stars") {
      const newHist = [...history, { type: "input-prompt", prompt: "Stars: ", content: cmd || "0" }];
      setSudoProject((prev) => ({ ...prev, stars: cmd || "0" }));
      setMode("sudo-url");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-url") {
      const newHist = [...history, { type: "input-prompt", prompt: "Repository URL: ", content: cmd || "(none)" }];
      setSudoProject((prev) => ({ ...prev, url: cmd || "" }));
      setMode("sudo-start");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-start") {
      const newHist = [...history, { type: "input-prompt", prompt: "Start date (*): ", content: cmd }];
      if (!cmd) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Start date is required.</span>) });
      } else {
        setSudoProject((prev) => ({ ...prev, startTime: cmd }));
        setMode("sudo-end");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-end") {
      const newHist = [...history, { type: "input-prompt", prompt: "End date: ", content: cmd || "Ongoing" }];
      setSudoProject((prev) => ({ ...prev, endTime: cmd || "Ongoing" }));
      setMode("sudo-tag");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-tag") {
      const newHist = [...history, { type: "input-prompt", prompt: "Tag (*) [local/private]: ", content: cmd }];
      const tag = cmd.toLowerCase();
      if (tag !== "local" && tag !== "private") {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Tag must be either &quot;local&quot; or &quot;private&quot;.</span>) });
      } else {
        setSudoProject((prev) => ({ ...prev, tag }));
        const proj = { ...sudoProject, tag };
        newHist.push({
          type: "output",
          content: (
            <div className="whitespace-pre-wrap break-words">
              <div className="text-yellow-600 dark:text-yellow-400 font-bold mb-1">── Project Summary ──</div>
              <div>Name:        <span className="text-green-600 dark:text-green-400 font-bold">{proj.name}</span></div>
              <div>Description: {proj.description || "(none)"}</div>
              <div>Language:    <span className="text-cyan-600 dark:text-cyan-400">{proj.language}</span></div>
              <div>Stars:       {proj.stars || "0"}</div>
              <div>URL:         {proj.url || "(none)"}</div>
              <div>Started:     {proj.startTime}</div>
              <div>Ended:       {proj.endTime || "Ongoing"}</div>
              <div>Tag:         <span className="text-purple-500 dark:text-purple-400 font-bold">[{tag.toUpperCase()}]</span></div>
            </div>
          ),
        });
        setMode("sudo-confirm");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-confirm") {
      const newHist = [...history, { type: "input-prompt", prompt: "Save and update? (type 'yes'): ", content: cmd }];
      if (cmd.toLowerCase() === "yes") {
        try {
          await addLocalProject?.(sudoProject);
          newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Project &quot;{sudoProject.name}&quot; saved to cloud!</span>) });
        } catch (err) {
          newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Failed to save: {err.message}</span>) });
        }
      } else {
        newHist.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">Operation cancelled. Project not saved.</span>) });
      }
      setSudoProject({});
      setMode("normal");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    // Edit project mode
    if (mode === "edit-choose") {
      const newHist = [...history, { type: "input-prompt", prompt: getPrompt(), content: cmd }];
      const field = cmd.toLowerCase();
      if (field === "done") {
        setMode("normal");
        setSudoProject({});
        newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Editing complete.</span>) });
      } else {
        const fieldMap = {
          name: "name", desc: "description", lang: "language",
          stars: "stargazers_count", url: "html_url", start: "startTime",
          end: "endTime", tag: "localTag"
        };
        if (!fieldMap[field]) {
          newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Unknown field. Use: name, desc, lang, stars, url, start, end, tag</span>) });
        } else {
          setSudoProject((prev) => ({ ...prev, editField: field, editKey: fieldMap[field] }));
          setMode("edit-value");
        }
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "edit-value") {
      const newHist = [...history, { type: "input-prompt", prompt: getPrompt(), content: cmd }];
      try {
        const update = { [sudoProject.editKey]: sudoProject.editKey === "stargazers_count" ? (parseInt(cmd) || 0) : cmd };
        await editLocalProject?.(sudoProject.editId, update);
        newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Updated {sudoProject.editField} → {cmd}</span>) });
      } catch (err) {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Failed: {err.message}</span>) });
      }
      setMode("edit-choose");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    // Delete confirm mode
    if (mode === "delete-confirm") {
      const newHist = [...history, { type: "input-prompt", prompt: getPrompt(), content: cmd }];
      if (cmd.toLowerCase() === "yes") {
        try {
          await deleteLocalProject?.(sudoProject.deleteId);
          newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Project &quot;{sudoProject.deleteName}&quot; deleted from cloud.</span>) });
        } catch (err) {
          newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">✗ Failed: {err.message}</span>) });
        }
      } else {
        newHist.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">Deletion cancelled.</span>) });
      }
      setSudoProject({});
      setMode("normal");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    // Boot choice mode
    if (mode === "boot-choose") {
      const newHist = [...history, { type: "input-prompt", prompt: "Select option (1 or 2): ", content: cmd }];
      if (cmd === "1") {
        setBootPref?.("always");
        newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Boot sequence will play every time you visit the site.</span>) });
      } else if (cmd === "2") {
        setBootPref?.("once");
        try { localStorage.removeItem("hasVisited"); } catch (_) {}
        newHist.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">✓ Boot sequence will play only on first visit (default behavior restored).</span>) });
      } else {
        newHist.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Invalid option. Please type 1 or 2 (or 'cancel' to exit).</span>) });
        setHistory(newHist);
        setShouldScroll(true);
        return;
      }
      setMode("normal");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    // --- NORMAL COMMAND MODE ---
    if (!cmd) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const promptPrefix = isAdmin ? "root" : "akshay";
    const newHistory = [...history, { type: "input", dir: inputDir, content: cmd, prompt: promptPrefix }];
    const args = cmd.split(" ").filter(Boolean);
    const command = (args[0] || "").toLowerCase();

    // Multi-word admin commands
    const twoWord = `${command} ${(args[1] || "").toLowerCase()}`;
    if (twoWord === "add project") {
      if (!isAdmin) {
        newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>) });
      } else {
        newHistory.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">Starting project entry. Fields marked (*) are mandatory. Press Enter to skip optional fields. Ctrl+C or type &apos;cancel&apos; to abort.</span>) });
        newHistory.push({ type: "system", content: "────────────────────────────────────" });
        setSudoProject({});
        setMode("sudo-name");
      }
      setHistory(newHistory);
      setShouldScroll(true);
      return;
    }

    if (twoWord === "edit project") {
      if (!isAdmin) {
        newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>) });
      } else {
        const projectName = args.slice(2).join(" ");
        const found = (firebaseProjects || []).find((p) => p.name.toLowerCase() === projectName.toLowerCase());
        if (!projectName) {
          newHistory.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">Usage: edit project &lt;name&gt;</span>) });
          if (firebaseProjects?.length) {
            newHistory.push({ type: "output", content: (<div className="text-slate-500 dark:text-gray-500 mt-1">Cloud projects: {firebaseProjects.map((p) => p.name).join(", ")}</div>) });
          }
        } else if (!found) {
          newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Project &quot;{projectName}&quot; not found in cloud projects.</span>) });
          if (firebaseProjects?.length) {
            newHistory.push({ type: "output", content: (<div className="text-slate-500 dark:text-gray-500 mt-1">Available: {firebaseProjects.map((p) => p.name).join(", ")}</div>) });
          }
        } else {
          setSudoProject({ editId: found.id, editField: null, editKey: null });
          newHistory.push({ type: "output", content: (<span className="text-green-600 dark:text-green-400">Editing &quot;{found.name}&quot;. Enter field to edit, or &apos;done&apos; to finish.</span>) });
          setMode("edit-choose");
        }
      }
      setHistory(newHistory);
      setShouldScroll(true);
      return;
    }

    if (twoWord === "delete project") {
      if (!isAdmin) {
        newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>) });
      } else {
        const projectName = args.slice(2).join(" ");
        const found = (firebaseProjects || []).find((p) => p.name.toLowerCase() === projectName.toLowerCase());
        if (!projectName) {
          newHistory.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">Usage: delete project &lt;name&gt;</span>) });
          if (firebaseProjects?.length) {
            newHistory.push({ type: "output", content: (<div className="text-slate-500 dark:text-gray-500 mt-1">Cloud projects: {firebaseProjects.map((p) => p.name).join(", ")}</div>) });
          }
        } else if (!found) {
          newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">Project &quot;{projectName}&quot; not found in cloud projects.</span>) });
        } else {
          setSudoProject({ deleteId: found.id, deleteName: found.name });
          newHistory.push({ type: "output", content: (<span className="text-red-500 dark:text-red-400">⚠ Delete &quot;{found.name}&quot; permanently? This cannot be undone.</span>) });
          setMode("delete-confirm");
        }
      }
      setHistory(newHistory);
      setShouldScroll(true);
      return;
    }

    let output = null;

    switch (command) {
      case "help":
        output = (
          <div className="text-slate-600 dark:text-gray-300 whitespace-pre-wrap">
            <div className="text-green-600 dark:text-green-400 font-bold mb-2">Portfolio OS — Available Commands:</div>
            <table className="border-collapse">
              <tbody className="text-left">
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">help</td><td>Show this comprehensive help menu</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">ls</td><td>[dir] - List directory contents (e.g. ls projects, ls ~)</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">cd</td><td>[dir] - Change directory (~ or projects)</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">cat</td><td>[file|project] - Read file contents or inspect project details</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">clear</td><td>[cache] - Clear terminal screen or local storage</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">whoami</td><td>Display active user and privileges</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">date</td><td>Display current system date &amp; time</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">sudo</td><td>Authenticate as root admin</td></tr>
                {isAdmin && <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">exit</td><td>Drop admin root privileges back to guest</td></tr>}

                <tr><td colSpan="2" className="pt-2 text-yellow-600 dark:text-yellow-400 font-bold">Projects &amp; Releases:</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">projects</td><td>[filter] - List GitHub repos (e.g. projects apk, projects android)</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">releases</td><td>List all projects with downloadable APK / binary assets</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">download</td><td>[name] - Download APK / release asset (or download resume)</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">apk</td><td>[name] - Direct shortcut to download project APK</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">resume</td><td>Direct download for {PERSONAL_INFO.name}&apos;s Resume (PDF)</td></tr>

                <tr><td colSpan="2" className="pt-2 text-yellow-600 dark:text-yellow-400 font-bold">Bio &amp; Navigation:</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">about</td><td>View biography and background</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">skills</td><td>View technical capabilities across Android &amp; Systems</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">experience</td><td>View professional experience and roles</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">achievements</td><td>View awards, milestones &amp; hackathons</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">contact</td><td>View contact coordinates and social nodes</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">heatmap</td><td>Show live GitHub contribution telemetry (alias: activity)</td></tr>

                <tr><td colSpan="2" className="pt-2 text-yellow-600 dark:text-yellow-400 font-bold">System Configuration:</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">theme</td><td>[dark|light|toggle] - Switch theme appearance</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">style</td><td>[minimal|bento|glass|cyber|terminal] - Switch UI theme</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">enable boot</td><td>Configure boot sequence animation frequency</td></tr>
                <tr><td className="text-blue-600 dark:text-blue-400 pr-4 font-bold align-top">refresh</td><td>Reload portfolio application</td></tr>

                {isAdmin && (
                  <>
                    <tr><td colSpan="2" className="pt-2 text-red-500 dark:text-red-400 font-bold">🔓 Admin Privileges:</td></tr>
                    <tr><td className="text-red-500 dark:text-red-400 pr-4 font-bold align-top">add project</td><td>Add a project to cloud Firestore</td></tr>
                    <tr><td className="text-red-500 dark:text-red-400 pr-4 font-bold align-top">edit project</td><td>&lt;name&gt; — Edit a cloud project</td></tr>
                    <tr><td className="text-red-500 dark:text-red-400 pr-4 font-bold align-top">delete project</td><td>&lt;name&gt; — Delete a cloud project</td></tr>
                    <tr><td className="text-red-500 dark:text-red-400 pr-4 font-bold align-top">list-local</td><td>Display all cloud-persisted projects</td></tr>
                    <tr><td className="text-red-500 dark:text-red-400 pr-4 font-bold align-top">passwd</td><td>Change admin password</td></tr>
                  </>
                )}
              </tbody>
            </table>
            <div className="mt-2 text-slate-400 dark:text-gray-500">
              ↑/↓ or Quick buttons for history · Tab for autocomplete · Type &apos;cancel&apos; to abort prompts
            </div>
          </div>
        );
        break;

      case "clear": {
        const clearTarget = args[1]?.toLowerCase();
        if (["cookies", "storage", "cache", "data"].includes(clearTarget)) {
          try { localStorage.clear(); } catch (_) {}
          output = <span className="text-green-600 dark:text-green-400">✓ All stored preferences and session data cleared. Reloading...</span>;
          newHistory.push({ type: "output", content: output });
          setHistory(newHistory);
          setTimeout(() => window.location.reload(), 600);
          return;
        }
        setHistory([]);
        setShouldScroll(false);
        return;
      }

      case "whoami":
        if (isAdmin) {
          output = (
            <div className="whitespace-pre-wrap break-words">
              <div className="text-red-500 dark:text-red-400 font-bold">root (authenticated administrator)</div>
              <div className="text-slate-500 dark:text-gray-400 mt-1">uid=0(root) gid=0(root) groups=0(root)</div>
              <div className="text-slate-500 dark:text-gray-400">Privileges: cloud project management, credentials update</div>
            </div>
          );
        } else {
          output = "akshay-guest (guest user, read-only permissions. Use 'sudo' to elevate)";
        }
        break;

      case "exit":
        if (isAdmin) {
          setIsAdmin(false);
          output = <span className="text-yellow-600 dark:text-yellow-400">Exited admin root session. Privileges dropped back to guest.</span>;
        } else {
          output = "Already in guest mode.";
        }
        break;

      case "passwd":
        if (!isAdmin) {
          output = <span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>;
        } else {
          newHistory.push({ type: "system", content: "🔑 Change admin password. Type 'cancel' to abort." });
          setMode("passwd-old");
          setHistory(newHistory);
          setShouldScroll(true);
          return;
        }
        break;

      case "date":
        output = new Date().toString();
        break;

      case "sudo":
        if (isAdmin) {
          newHistory.push({ type: "output", content: (<span className="text-yellow-600 dark:text-yellow-400">Already authenticated as root.</span>) });
          setHistory(newHistory);
          setShouldScroll(true);
          return;
        }
        newHistory.push({ type: "system", content: "🔒 Admin authentication required. Type 'cancel' to abort." });
        setMode("password");
        setHistory(newHistory);
        setShouldScroll(true);
        return;

      case "enable": {
        const target = args[1]?.toLowerCase();
        if (!target) {
          output = "Usage: enable boot [1|2|always|once]";
        } else if (target === "boot") {
          const opt = args[2]?.toLowerCase();
          if (opt === "1" || opt === "always") {
            setBootPref?.("always");
            output = <span className="text-green-600 dark:text-green-400">✓ Boot sequence configured to play every time you visit the site.</span>;
          } else if (opt === "2" || opt === "once") {
            setBootPref?.("once");
            try { localStorage.removeItem("hasVisited"); } catch (_) {}
            output = <span className="text-green-600 dark:text-green-400">✓ Boot sequence configured to play only on first visit (default restored).</span>;
          } else {
            newHistory.push({
              type: "output",
              content: (
                <div className="whitespace-pre-wrap break-words">
                  <div className="text-yellow-600 dark:text-yellow-400 font-bold mb-1">Boot Sequence Configuration:</div>
                  <div className="ml-2"><span className="text-green-600 dark:text-green-400 font-bold">1.</span> Show boot sequence every time I visit</div>
                  <div className="ml-2"><span className="text-green-600 dark:text-green-400 font-bold">2.</span> Show boot sequence only on first visit</div>
                  <div className="text-slate-400 dark:text-gray-500 text-xs mt-1">Select 1 or 2 (or type &apos;cancel&apos; to exit)</div>
                </div>
              ),
            });
            setMode("boot-choose");
            setHistory(newHistory);
            setShouldScroll(true);
            return;
          }
        } else {
          output = `enable: unknown target "${args[1]}". Use: enable boot`;
        }
        break;
      }

      case "clearcookies":
      case "cleardata":
        try { localStorage.clear(); } catch (_) {}
        output = <span className="text-green-600 dark:text-green-400">✓ All stored preferences and session data cleared. Reloading...</span>;
        newHistory.push({ type: "output", content: output });
        setHistory(newHistory);
        setTimeout(() => window.location.reload(), 600);
        return;

      case "refresh":
        output = <span className="text-green-600 dark:text-green-400">Refreshing page...</span>;
        newHistory.push({ type: "output", content: output });
        setHistory(newHistory);
        setTimeout(() => window.location.reload(), 400);
        return;

      case "theme": {
        const themeArg = args[1]?.toLowerCase();
        if (!themeArg) {
          output = (
            <span>
              Current theme: <span className="text-yellow-600 dark:text-yellow-400 font-bold">{themeMode}</span>. Usage: <span className="font-mono font-bold">theme [dark|light|toggle]</span>
            </span>
          );
        } else if (themeArg === "dark" || themeArg === "light") {
          setThemeMode?.(themeArg);
          output = <span className="text-green-600 dark:text-green-400">✓ Theme switched to <span className="font-bold">{themeArg}</span></span>;
        } else if (themeArg === "toggle") {
          const nextTheme = themeMode === "dark" ? "light" : "dark";
          setThemeMode?.(nextTheme);
          output = <span className="text-green-600 dark:text-green-400">✓ Theme toggled to <span className="font-bold">{nextTheme}</span></span>;
        } else {
          output = "Invalid theme. Use: theme dark | theme light | theme toggle";
        }
        break;
      }

      case "style": {
        const styleArg = args[1]?.toLowerCase();
        if (!styleArg) {
          output = (
            <span>
              Current style: <span className="text-yellow-600 dark:text-yellow-400 font-bold">{currentStyle}</span>. Available: {STYLES.join(", ")}
            </span>
          );
        } else if (STYLES.includes(styleArg)) {
          setCurrentStyle?.(styleArg);
          output = <span className="text-green-600 dark:text-green-400">✓ Switching to <span className="font-bold">{styleArg}</span> style...</span>;
        } else {
          output = `Invalid style "${styleArg}". Available: ${STYLES.join(", ")}`;
        }
        break;
      }

      case "ls": {
        const target = args[1]?.toLowerCase();
        const showProjects =
          target === "projects" ||
          target === "projects/" ||
          target === "~/projects" ||
          (inputDir === "~/projects" && (!target || target === "." || target.startsWith("-")));
        const showRoot =
          target === "~" ||
          target === ".." ||
          target === "../" ||
          (inputDir === "~" && (!target || target === "." || target.startsWith("-")));

        if (showProjects) {
          if (allProjects.length === 0) {
            output = <div className="text-yellow-600 dark:text-yellow-400 italic">No repositories found in projects catalog.</div>;
          } else {
            output = (
              <div className="flex flex-col gap-1.5">
                {allProjects.map((repo, idx) => (
                  <div key={repo.id || repo.name || idx} className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 items-baseline min-w-0">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold w-40 shrink-0 truncate">
                      {repo.name}/
                    </span>
                    <span className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm truncate flex-1 min-w-0">
                      {repo.description || "No description"}
                    </span>
                    {repo.isLocal && (
                      <span className="text-purple-500 dark:text-purple-400 text-xs shrink-0 font-mono">
                        [{(repo.localTag || "LOCAL").toUpperCase()}]
                      </span>
                    )}
                    {repo.latestRelease?.hasApk && (
                      <span className="text-cyan-600 dark:text-cyan-400 text-xs shrink-0 font-bold">
                        [APK]
                      </span>
                    )}
                  </div>
                ))}
              </div>
            );
          }
        } else if (showRoot) {
          output = (
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="text-blue-500 dark:text-blue-300 font-bold">about.txt</span>
              <span className="text-blue-500 dark:text-blue-300 font-bold">skills.json</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-bold">projects/</span>
              <span className="text-blue-500 dark:text-blue-300 font-bold">experience.log</span>
              <span className="text-blue-500 dark:text-blue-300 font-bold">achievements.dat</span>
              <span className="text-blue-500 dark:text-blue-300 font-bold">contact.cfg</span>
            </div>
          );
        } else {
          output = `ls: cannot access '${args[1]}': No such file or directory`;
        }
        break;
      }

      case "cd": {
        const dir = args[1]?.toLowerCase();
        if (!dir || dir === "~" || dir === "/" || dir === ".." || dir === "../") {
          setInputDir("~");
          output = null;
        } else if (dir === "projects" || dir === "projects/" || dir === "~/projects") {
          setInputDir("~/projects");
          output = null;
        } else if (dir === ".") {
          output = null;
        } else {
          output = `cd: no such directory: ${args[1]}`;
        }
        break;
      }

      case "cat": {
        const file = (args[1] || "").replace(/^\.\//, "").toLowerCase();
        if (!file) {
          output = "cat: missing file operand. Try 'cat about.txt' or 'cat skills.json'";
        } else if (file === "projects" || file === "projects/") {
          output = "cat: projects: Is a directory. Use 'cd projects' or 'ls projects'";
        } else if (file === "about.txt" || file === "about") {
          output = (
            <div className="text-green-600 dark:text-green-300 whitespace-pre-wrap break-words leading-relaxed">
              {`Hello, I am ${PERSONAL_INFO.fullName} (${PERSONAL_INFO.name}).\n\n${(PERSONAL_INFO.aboutParagraphs || []).join("\n\n")}`}
            </div>
          );
        } else if (file === "skills.json" || file === "skills") {
          output = (
            <div className="text-yellow-600 dark:text-yellow-300 whitespace-pre-wrap break-words font-mono text-xs sm:text-sm">
              {JSON.stringify(
                Object.fromEntries(
                  (SKILLS_DATA || []).map((s) => [s.category.toLowerCase().replace(/[^a-z0-9]/g, "_"), s.tools])
                ),
                null,
                2
              )}
            </div>
          );
        } else if (file === "experience.log" || file === "experience") {
          output = (
            <div className="text-cyan-600 dark:text-cyan-300 whitespace-pre-wrap break-words text-xs sm:text-sm space-y-3">
              {(EXPERIENCE_DATA || []).map((e, idx) => (
                <div key={idx}>
                  <div className="font-bold text-slate-900 dark:text-white">[{e.period}] {e.role} @ {e.company}</div>
                  <div className="pl-4 text-cyan-700 dark:text-cyan-300">→ {e.desc}</div>
                </div>
              ))}
            </div>
          );
        } else if (file === "achievements.dat" || file === "achievements") {
          output = (
            <div className="text-yellow-600 dark:text-yellow-300 whitespace-pre-wrap break-words text-xs sm:text-sm space-y-3">
              {(ACHIEVEMENTS_DATA || []).map((a, idx) => (
                <div key={idx}>
                  <div className="font-bold text-slate-900 dark:text-white">[*] {a.title} [{a.tag}]</div>
                  <div className="pl-4 text-yellow-700 dark:text-yellow-400">→ {a.desc}</div>
                </div>
              ))}
            </div>
          );
        } else if (file === "contact.cfg" || file === "contact") {
          output = (
            <div className="text-green-600 dark:text-green-300 whitespace-pre-wrap break-words text-xs sm:text-sm font-mono">
              {`[contact]
email      = ${PERSONAL_INFO.contact?.email || ""}
github     = ${PERSONAL_INFO.contact?.github || ""}
linkedin   = ${PERSONAL_INFO.contact?.linkedin || ""}
instagram  = ${PERSONAL_INFO.contact?.instagram || ""}
resume     = ${PERSONAL_INFO.contact?.resumeUrl || ""}

STATUS: Open to high-impact systems & Android engineering opportunities`}
            </div>
          );
        } else {
          // Check if file matches a project name
          const projectMatch = allProjects.find(
            (p) =>
              p.name.toLowerCase() === file ||
              (p.customTitle && p.customTitle.toLowerCase() === file)
          );
          if (projectMatch) {
            output = (
              <div className="border border-cyan-500/40 p-3 rounded bg-cyan-950/20 text-xs space-y-1.5">
                <div className="font-bold text-sm text-cyan-400">{projectMatch.customTitle || projectMatch.name}</div>
                <div className="text-slate-300">{projectMatch.description || "No description provided."}</div>
                <div className="text-yellow-400 font-mono">
                  Language: {projectMatch.language || "N/A"} | Stars: {projectMatch.stargazers_count ?? 0} | Version: {projectMatch.version || projectMatch.latestRelease?.tagName || "N/A"}
                </div>
                {projectMatch.html_url && (
                  <div>
                    Repo:{" "}
                    <a href={projectMatch.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
                      {projectMatch.html_url}
                    </a>
                  </div>
                )}
                {projectMatch.latestRelease?.hasApk && (
                  <div className="text-green-400 font-bold">
                    ⚡ APK Release Available — type &apos;download {projectMatch.name}&apos; to download directly.
                  </div>
                )}
              </div>
            );
          } else {
            output = `cat: ${args[1]}: No such file or directory`;
          }
        }
        break;
      }

      case "about":
        output = (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {`> Loading user_profile.sys...\n> ${PERSONAL_INFO.tagline}\n> ${(PERSONAL_INFO.aboutParagraphs || []).join("\n> ")}`}
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {`> Scanning system capabilities...\n` +
              (SKILLS_DATA || []).map((s) => `> ${s.category.toUpperCase()}: ${s.tools.join(", ")}`).join("\n")}
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {`> Fetching career_logs.dat...\n` +
              (EXPERIENCE_DATA || []).map((e) => `> [${e.period}] ${e.role} @ ${e.company} — ${e.desc}`).join("\n")}
          </div>
        );
        break;

      case "achievements":
        output = (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {`> Loading milestones and achievements log...\n` +
              (ACHIEVEMENTS_DATA || []).map((a) => `> [*] ${a.title} [${a.tag}]: ${a.desc}`).join("\n")}
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {`> Loading contact.cfg...\n> Email: ${PERSONAL_INFO.contact?.email}\n> GitHub: ${PERSONAL_INFO.contact?.github}\n> LinkedIn: ${PERSONAL_INFO.contact?.linkedin}\n> Instagram: ${PERSONAL_INFO.contact?.instagram}\n> Resume: ${PERSONAL_INFO.contact?.resumeUrl}`}
          </div>
        );
        break;

      case "heatmap":
      case "activity":
        output = (
          <div className="my-3 max-w-4xl">
            <div className="text-green-600 dark:text-green-400 font-bold mb-2">
              📊 Live GitHub Contribution Telemetry:
            </div>
            <GitHubHeatmap username={PERSONAL_INFO.contact?.githubUsername || "Akshay-86"} variant="terminal" />
          </div>
        );
        break;

      case "fetch":
      case "projects": {
        const query = args.slice(1).join(" ").toLowerCase();
        let displayProjects = allProjects;
        if (query) {
          if (query === "apk") {
            displayProjects = allProjects.filter((p) => p.latestRelease?.hasApk || p.latestRelease?.primaryAsset);
          } else {
            displayProjects = allProjects.filter(
              (p) =>
                (p.name || "").toLowerCase().includes(query) ||
                (p.customTitle || "").toLowerCase().includes(query) ||
                (p.language || "").toLowerCase().includes(query) ||
                (p.description || "").toLowerCase().includes(query)
            );
          }
        }
        if (displayProjects.length === 0) {
          output = (
            <div className="text-yellow-600 dark:text-yellow-400">
              No repositories matched query &quot;{query}&quot;. Type <span className="font-bold">projects</span> to view all.
            </div>
          );
        } else {
          output = (
            <div className="flex flex-col gap-2">
              <div className="text-slate-500 dark:text-gray-400 text-xs">
                Displaying {displayProjects.length} repositor{displayProjects.length === 1 ? "y" : "ies"} {query ? `matching "${query}"` : "from system index"}:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                {displayProjects.map((repo, idx) => (
                  <div key={repo.id || repo.name || idx} className="border border-green-700 dark:border-green-800 p-2.5 rounded bg-green-50 dark:bg-black/50">
                    <div className="font-bold text-green-700 dark:text-green-400 flex items-center gap-2 flex-wrap">
                      <a
                        href={repo.html_url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-green-700 dark:text-green-400"
                      >
                        {repo.customTitle || repo.name}
                      </a>
                      {repo.private && <span className="text-red-500 dark:text-red-400 text-xs font-mono">[PRIVATE]</span>}
                      {repo.isLocal && <span className="text-purple-500 dark:text-purple-400 text-xs font-mono">[{(repo.localTag || "LOCAL").toUpperCase()}]</span>}
                      {repo.version && <span className="text-emerald-600 dark:text-emerald-400 text-xs font-mono">[{repo.version}]</span>}
                      {repo.latestRelease?.hasApk && <span className="text-cyan-600 dark:text-cyan-400 text-xs font-bold">[APK AVAILABLE]</span>}
                    </div>
                    <div className="text-slate-600 dark:text-gray-300 text-sm mt-1">{repo.description || "No description provided."}</div>
                    <div className="text-yellow-600 dark:text-yellow-500 text-xs mt-2 flex flex-wrap gap-x-3 gap-y-1">
                      <span>Lang: {repo.language || "N/A"}</span>
                      <span>Stars: {repo.stargazers_count ?? 0}</span>
                      {repo.startTime && <span>{repo.startTime} — {repo.endTime || "Ongoing"}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        break;
      }

      case "releases": {
        const reposWithReleases = allProjects.filter((p) => p.latestRelease);
        if (reposWithReleases.length === 0) {
          output = <div className="text-yellow-600 dark:text-yellow-400">No projects currently have published releases.</div>;
        } else {
          output = (
            <div className="flex flex-col gap-3">
              <div className="text-green-600 dark:text-green-400 font-bold font-mono">[RELEASES] Published Packages &amp; Direct Downloads:</div>
              <div className="flex flex-col gap-2">
                {reposWithReleases.map((p, idx) => {
                  const asset = p.latestRelease?.primaryAsset || (p.latestRelease?.assets && p.latestRelease.assets[0]);
                  return (
                    <div key={p.id || p.name || idx} className="border border-green-700 dark:border-green-800/60 p-2.5 rounded bg-green-50/50 dark:bg-green-950/20">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-green-700 dark:text-green-400 text-base">{p.customTitle || p.name}</span>
                        {(p.version || p.latestRelease?.tagName) && (
                          <span className="font-mono text-xs bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-2 py-0.5 rounded font-bold">
                            {p.version || p.latestRelease.tagName}
                          </span>
                        )}
                        {p.latestRelease?.hasApk && (
                          <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-300 dark:border-cyan-800/40">
                            APK AVAILABLE
                          </span>
                        )}
                      </div>
                      {asset && (
                        <div className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                          Primary Asset: <span className="font-mono text-yellow-600 dark:text-yellow-400 font-bold">{asset.name}</span> {asset.sizeFormatted && `(${asset.sizeFormatted})`} {asset.arch && `[${asset.arch}]`}
                        </div>
                      )}
                      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Type <span className="text-cyan-600 dark:text-cyan-400 font-bold font-mono">download {p.name}</span> or <span className="text-cyan-600 dark:text-cyan-400 font-bold font-mono">apk {p.name}</span> to download directly.
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }
        break;
      }

      case "apk":
      case "download": {
        const targetProj = args.slice(1).join(" ").replace(/^["']|["']$/g, "").trim().toLowerCase();
        if (!targetProj) {
          const availableNames = allProjects
            .filter((p) => p.latestRelease)
            .map((p) => p.name)
            .join(", ");
          output = (
            <div className="space-y-1">
              <div className="text-yellow-600 dark:text-yellow-400 font-bold">
                Usage: {command} &lt;project-name&gt; | {command} resume
              </div>
              <div className="text-slate-600 dark:text-gray-400 text-xs">
                Available release targets:{" "}
                <span className="text-cyan-600 dark:text-cyan-400">{availableNames || "none"}</span>
              </div>
            </div>
          );
        } else if (targetProj === "resume" || targetProj === "resume.pdf") {
          const link = document.createElement("a");
          link.href = PERSONAL_INFO.contact?.resumeUrl || "/resume.pdf";
          link.download = PERSONAL_INFO.contact?.resumeFilename || "Akshay_Resume.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          output = (
            <span className="text-green-600 dark:text-green-400">
              ✓ Initiating download for {PERSONAL_INFO.name}&apos;s Resume (PDF)...
            </span>
          );
        } else {
          const match = allProjects.find(
            (p) =>
              p.name.toLowerCase() === targetProj ||
              (p.customTitle && p.customTitle.toLowerCase() === targetProj) ||
              p.name.toLowerCase().includes(targetProj)
          );
          if (!match) {
            output = (
              <div>
                <span className="text-red-500 dark:text-red-400">
                  Project &quot;{args.slice(1).join(" ")}&quot; not found.
                </span>
                <div className="text-slate-500 dark:text-gray-400 text-xs mt-1">
                  Type <span className="font-bold text-cyan-600 dark:text-cyan-400">releases</span> to view downloadable projects, or <span className="font-bold text-cyan-600 dark:text-cyan-400">projects</span> to view all repositories.
                </div>
              </div>
            );
          } else {
            const asset = match.latestRelease?.primaryAsset || (match.latestRelease?.assets && match.latestRelease.assets[0]);
            if (!match.latestRelease || !asset || !asset.downloadUrl) {
              output = (
                <div>
                  <span className="text-yellow-600 dark:text-yellow-400">
                    Project &quot;{match.customTitle || match.name}&quot; does not have downloadable release assets attached.
                  </span>
                  {match.html_url && (
                    <div className="text-slate-500 dark:text-gray-400 text-xs mt-1">
                      Explore repository:{" "}
                      <a href={match.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                        {match.html_url}
                      </a>
                    </div>
                  )}
                </div>
              );
            } else {
              const link = document.createElement("a");
              link.href = asset.downloadUrl;
              link.download = asset.name || `${match.name}.apk`;
              link.target = "_blank";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              output = (
                <div className="text-green-600 dark:text-green-400">
                  <div>
                    ✓ Initiating download for <span className="font-bold text-slate-900 dark:text-white">{match.customTitle || match.name} {match.version || match.latestRelease?.tagName || ""}</span>...
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-mono mt-1">
                    Asset: {asset.name} {asset.sizeFormatted ? `(${asset.sizeFormatted})` : ""} {asset.arch ? `[${asset.arch}]` : ""}
                  </div>
                </div>
              );
            }
          }
        }
        break;
      }

      case "resume": {
        const rLink = document.createElement("a");
        rLink.href = PERSONAL_INFO.contact?.resumeUrl || "/resume.pdf";
        rLink.download = PERSONAL_INFO.contact?.resumeFilename || "Akshay_Resume.pdf";
        document.body.appendChild(rLink);
        rLink.click();
        document.body.removeChild(rLink);
        output = <span className="text-green-600 dark:text-green-400">✓ Initiating download for {PERSONAL_INFO.name}&apos;s Resume (PDF)...</span>;
        break;
      }

      case "list-local":
        if (!isAdmin) {
          output = <span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>;
        } else if (!firebaseProjects || firebaseProjects.length === 0) {
          output = <div className="text-yellow-600 dark:text-yellow-400 italic">No cloud projects added yet. Use &apos;add project&apos; to create one.</div>;
        } else {
          output = (
            <div className="flex flex-col gap-2">
              <div className="text-purple-600 dark:text-purple-400 font-bold underline">Cloud-Stored Projects:</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                {firebaseProjects.map((repo, idx) => (
                  <div key={repo.id || idx} className="border border-purple-600 dark:border-purple-800 p-2 rounded bg-purple-50/30 dark:bg-purple-900/10">
                    <div className="font-bold text-purple-700 dark:text-purple-400">
                      {repo.name} <span className="text-xs ml-1 font-normal opacity-70">[{(repo.localTag || "LOCAL").toUpperCase()}]</span>
                    </div>
                    <div className="text-slate-600 dark:text-gray-300 text-sm">{repo.description || "No description."}</div>
                    <div className="text-purple-600/70 dark:text-purple-400/50 text-xs mt-1 font-mono">
                      {repo.startTime} — {repo.endTime || "Ongoing"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        break;

      case "add":
        if (!isAdmin) {
          output = <span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>;
        } else {
          output = "Usage: add project";
        }
        break;

      case "edit":
        if (!isAdmin) {
          output = <span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>;
        } else {
          output = "Usage: edit project <name>";
        }
        break;

      case "delete":
        if (!isAdmin) {
          output = <span className="text-red-500 dark:text-red-400">Permission denied. Use <span className="font-bold">sudo</span> to authenticate first.</span>;
        } else {
          output = "Usage: delete project <name>";
        }
        break;

      default: {
        const suggestion = findSuggestion(command);
        if (suggestion) {
          output = (
            <div>
              <div className="text-red-500 dark:text-red-400">Command not found: {command}</div>
              <div className="text-yellow-600 dark:text-yellow-400 mt-1">
                Did you mean: <span className="font-bold text-green-600 dark:text-green-400 cursor-pointer underline" onClick={() => setInputValue(suggestion)}>{suggestion}</span>? If not, type <span className="font-bold">help</span> for available commands.
              </div>
            </div>
          );
        } else {
          output = (
            <div className="text-red-500 dark:text-red-400">
              Command not found: {command}. Type <span className="font-bold">help</span> to see available commands.
            </div>
          );
        }
        break;
      }
    }

    if (output) {
      newHistory.push({ type: "output", content: output });
    }

    setHistory(newHistory);
    setShouldScroll(true);
  };

  return (
    <div
      ref={containerRef}
      className="bg-white dark:bg-black text-green-800 dark:text-[#00ff00] font-mono min-h-screen p-4 sm:p-6 w-full max-w-full overflow-x-hidden h-full overflow-y-auto transition-colors duration-300"
      onClick={(e) => {
        const selection = window.getSelection();
        if (!selection || selection.toString().length === 0) {
          inputRef.current?.focus();
        }
      }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-1 pb-16 min-w-0">

        {/* Render History */}
        {history.map((line, i) => (
          <div key={i} className="mb-1 leading-relaxed min-w-0">
            {line.type === "input" && (
              <div className="flex gap-2 flex-wrap items-baseline">
                <span className={`font-bold shrink-0 ${line.prompt === "root" ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-[#00ff00]"}`}>
                  {line.prompt || "akshay"}@{line.dir} ~$
                </span>
                <span className="text-slate-900 dark:text-white break-all">{line.content}</span>
              </div>
            )}
            {line.type === "input-masked" && (
              <div className="text-slate-500 dark:text-gray-500">{line.content}</div>
            )}
            {line.type === "input-prompt" && (
              <div className="flex gap-2 flex-wrap items-baseline">
                <span className="text-yellow-600 dark:text-yellow-400 font-bold shrink-0">{line.prompt}</span>
                <span className="text-slate-900 dark:text-white break-all">{line.content}</span>
              </div>
            )}
            {line.type === "output" && (
              <div className="text-slate-700 dark:text-gray-200 break-words">{line.content}</div>
            )}
            {line.type === "system" && (
              <div className="text-slate-400 dark:text-gray-400 italic">{line.content}</div>
            )}
          </div>
        ))}

        {/* Current Command Input Form */}
        <form onSubmit={handleCommand} className="flex gap-2 items-center mt-2 flex-wrap sm:flex-nowrap" data-form-type="other" autoComplete="off">
          <span className={`font-bold shrink-0 ${mode !== "normal" ? "" : isAdmin ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-[#00ff00]"}`}>
            {mode === "normal" ? (
              `${isAdmin ? "root" : "akshay"}@${inputDir} ~$ `
            ) : (
              <span className="text-yellow-600 dark:text-yellow-400">{getPrompt()}</span>
            )}
          </span>
          <input
            ref={inputRef}
            id="terminal-input"
            name="terminal-cmd"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white font-mono shadow-none flex-grow min-w-[120px]"
            style={["password", "passwd-old", "passwd-new", "passwd-confirm"].includes(mode) ? { WebkitTextSecurity: "disc", textSecurity: "disc" } : {}}
            autoComplete="off"
            spellCheck="false"
            autoFocus
          />
        </form>

        {/* Mobile & Desktop Quick Virtual Toolbar */}
        <div className="flex items-center gap-1.5 flex-wrap pt-3 pb-1 text-xs select-none">
          <span className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-wider mr-1">Quick:</span>
          {mode !== "normal" ? (
            <button
              type="button"
              onClick={handleCancelInteractive}
              className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-300 dark:border-red-800 text-[11px] font-bold cursor-pointer hover:bg-red-200"
            >
              ✕ Cancel
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleHistoryNav("up")}
                aria-label="Previous command in history"
                title="History previous"
                className="px-2.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-gray-300 border border-slate-300 dark:border-zinc-700 text-[11px] font-bold cursor-pointer hover:bg-slate-200 dark:hover:bg-zinc-700"
              >
                ▲
              </button>
              <button
                type="button"
                onClick={() => handleHistoryNav("down")}
                aria-label="Next command in history"
                title="History next"
                className="px-2.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-gray-300 border border-slate-300 dark:border-zinc-700 text-[11px] font-bold cursor-pointer hover:bg-slate-200 dark:hover:bg-zinc-700"
              >
                ▼
              </button>
              <button
                type="button"
                onClick={() => {
                  const completed = handleTabComplete(inputValue);
                  setInputValue(completed);
                  inputRef.current?.focus();
                }}
                aria-label="Autocomplete"
                title="Tab autocomplete"
                className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-800 text-[11px] font-bold cursor-pointer hover:bg-blue-200"
              >
                Tab ⇥
              </button>
              {["help", "projects", "releases", "clear", "theme toggle"].map((cmdChip) => (
                <button
                  key={cmdChip}
                  type="button"
                  onClick={() => {
                    setInputValue(cmdChip);
                    inputRef.current?.focus();
                  }}
                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800/80 text-green-700 dark:text-[#00ff00] border border-slate-300 dark:border-zinc-700/80 text-[11px] font-mono cursor-pointer hover:bg-slate-200 dark:hover:bg-zinc-700"
                >
                  {cmdChip}
                </button>
              ))}
            </>
          )}
        </div>

        <div ref={bottomRef} className="h-4" />
      </div>
    </div>
  );
}
