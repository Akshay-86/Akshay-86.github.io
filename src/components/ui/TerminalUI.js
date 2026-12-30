"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GitHubHeatmap from "./GitHubHeatmap";
import { getProjectSlug } from "@/lib/projectHelpers";
import {
  PERSONAL_INFO,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";
import {
  STYLES,
  ROOT_FS_ENTRIES,
  INITIAL_TERMINAL_HISTORY,
  HELP_SECTIONS,
  ADMIN_HELP_ITEMS,
  sha256,
  findCommandSuggestion,
  resolveProjectMatch,
  resolveOpenRoute,
  getProjectRoute,
  computeTabCompletion,
  formatAboutOutput,
  formatSkillsOutput,
  formatSkillsJson,
  formatExperienceOutput,
  formatAchievementsOutput,
  formatContactOutput,
  formatContactCfg,
  formatUnameOutput,
  formatPortfolioReadme,
  formatProjectReadme,
  formatNeofetchData,
  triggerFileDownload,
} from "./terminal/terminalUtils";

export default function TerminalUI({
  publicProjects,
  privateProjects,
  controls,
}) {
  const router = useRouter();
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

  const allProjects = useMemo(
    () => [...(publicProjects || []), ...(privateProjects || [])],
    [publicProjects, privateProjects]
  );

  const [history, setHistory] = useState(INITIAL_TERMINAL_HISTORY);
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

  // Populate live local login timestamp after mount (hydration-safe)
  useEffect(() => {
    const now = new Date();
    const stamp = `${now.toDateString()} ${now.toTimeString().slice(0, 8)}`;
    setHistory((prev) =>
      prev.map((entry, idx) =>
        idx === 2 &&
        entry.type === "banner" &&
        entry.content === "Last login: on tty1"
          ? { ...entry, content: `Last login: ${stamp} on tty1` }
          : entry
      )
    );
  }, []);

  // Auto-scroll on new command or output
  useEffect(() => {
    if (shouldScroll) {
      if (bottomRef.current) {
        bottomRef.current.scrollIntoView({ behavior: "auto" });
      }
      setShouldScroll(false);
    }
  }, [shouldScroll]);

  const formatPromptLabel = (adminFlag = isAdmin, dir = inputDir) =>
    `${adminFlag ? "root" : "akshay"}@archlinux:${dir}${adminFlag ? "#" : "$"}`;

  // Tab autocomplete handler (prints plain monospace TTY columns)
  const handleTabComplete = (currentInput) => {
    const { nextInput, matches } = computeTabCompletion(currentInput, {
      isAdmin,
      inputDir,
      allProjects,
      firebaseProjects,
    });

    if (matches.length > 1) {
      setHistory((prev) => [
        ...prev,
        {
          type: "output",
          content: (
            <div className="flex flex-wrap gap-x-5 gap-y-1 py-0.5 text-[#156534] dark:text-[#7ce39c]">
              {matches.map((m) => (
                <span key={m} className="whitespace-nowrap">
                  {m}
                </span>
              ))}
            </div>
          ),
        },
      ]);
      setShouldScroll(true);
    }

    return nextInput;
  };

  // History navigation helper
  const handleHistoryNav = (direction) => {
    if (mode !== "normal" || commandHistory.length === 0) return;
    if (direction === "up") {
      const newIndex =
        historyIndex < commandHistory.length - 1
          ? historyIndex + 1
          : historyIndex;
      setHistoryIndex(newIndex);
      setInputValue(commandHistory[commandHistory.length - 1 - newIndex] || "");
    } else if (direction === "down") {
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue("");
      } else {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInputValue(
          commandHistory[commandHistory.length - 1 - newIndex] || ""
        );
      }
    }
  };

  // Cancel any ongoing interactive mode
  const handleCancelInteractive = () => {
    setHistory((prev) => [
      ...prev,
      { type: "system", content: "^C" },
    ]);
    setMode("normal");
    setSudoProject({});
    setPasswdTemp({});
    setInputValue("");
    setShouldScroll(true);
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
      e.preventDefault();
      if (mode !== "normal") {
        handleCancelInteractive();
      } else {
        setHistory((prev) => [
          ...prev,
          {
            type: "input",
            dir: inputDir,
            content: `${inputValue}^C`,
            isAdmin,
          },
        ]);
        setInputValue("");
        setHistoryIndex(-1);
        setShouldScroll(true);
      }
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setHistory([]);
      setShouldScroll(false);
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
      case "password":
        return "[sudo] password for akshay: ";
      case "sudo-name":
        return "Project name (*): ";
      case "sudo-desc":
        return "Description: ";
      case "sudo-lang":
        return "Language (*): ";
      case "sudo-stars":
        return "Stars: ";
      case "sudo-url":
        return "Repository URL: ";
      case "sudo-start":
        return "Start date (*) (e.g. Jan 2024): ";
      case "sudo-end":
        return "End date (Enter for ongoing): ";
      case "sudo-tag":
        return "Tag (*) [local/private]: ";
      case "sudo-confirm":
        return "Save and update? (type 'yes'): ";
      case "boot-choose":
        return "Select option (1 or 2): ";
      case "passwd-old":
        return "Current password: ";
      case "passwd-new":
        return "New password: ";
      case "passwd-confirm":
        return "Confirm new password: ";
      case "edit-choose":
        return "Field to edit (name/desc/lang/stars/url/start/end/tag) or 'done': ";
      case "edit-value":
        return `New value for ${sudoProject.editField}: `;
      case "delete-confirm":
        return "Type 'yes' to confirm deletion: ";
      default:
        return `${formatPromptLabel()} `;
    }
  };

  const navigateWithFeedback = (rawTarget) => {
    const resolved = resolveOpenRoute(rawTarget, allProjects);
    if (!resolved) {
      const slugList = ["about", ...allProjects.map((p) => getProjectSlug(p))];
      return (
        <div className="whitespace-pre-wrap break-words space-y-1">
          <div className="text-red-700 dark:text-red-400">
            [ERR] Target &quot;{rawTarget}&quot; not found.
          </div>
          <div className="opacity-75">
            Available targets: {slugList.join(", ")}
          </div>
        </div>
      );
    }

    router.push(resolved.route);
    return (
      <div className="text-[#156534] dark:text-[#7ce39c] whitespace-pre-wrap break-words">
        [NAV] Opening{" "}
        <Link href={resolved.route} className="underline">
          {resolved.route}
        </Link>{" "}
        ({resolved.label})...
      </div>
    );
  };

  const isPasswordInput = [
    "password",
    "passwd-old",
    "passwd-new",
    "passwd-confirm",
  ].includes(mode);

  const handleCommand = async (e) => {
    e.preventDefault();
    const raw = inputValue;
    const cmd = raw.trim();
    setInputValue("");

    // Universal cancellation command in interactive modes
    if (mode !== "normal") {
      const lower = cmd.toLowerCase();
      if (
        lower === "cancel" ||
        lower === "quit" ||
        (mode !== "password" && lower === "exit")
      ) {
        const newHist = [
          ...history,
          { type: "system", content: "Operation cancelled." },
        ];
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
      const newHist = [
        ...history,
        { type: "input-masked", content: "[sudo] password for akshay: " },
      ];
      if (!cmd) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              sudo: authentication cancelled.
            </span>
          ),
        });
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
                <div className="whitespace-pre-wrap break-words">
                  <div className="text-[#156534] dark:text-[#7ce39c]">
                    [OK] Authentication successful. Root shell active.
                  </div>
                  <div className="opacity-75">
                    Type &apos;help&apos; to see admin commands.
                  </div>
                </div>
              ),
            });
            setMode("normal");
          } else if (!storedHash) {
            newHist.push({
              type: "output",
              content: (
                <span className="text-amber-700 dark:text-amber-300">
                  No admin password configured. Initializing admin password...
                </span>
              ),
            });
            await setAdminHash?.(hash);
            setIsAdmin(true);
            newHist.push({
              type: "output",
              content: (
                <span className="text-[#156534] dark:text-[#7ce39c]">
                  [OK] Admin password set. Root shell active.
                </span>
              ),
            });
            setMode("normal");
          } else {
            newHist.push({
              type: "output",
              content: (
                <span className="text-red-700 dark:text-red-400">
                  [ERR] sudo: 1 incorrect password attempt
                </span>
              ),
            });
            setMode("normal");
          }
        } catch (err) {
          newHist.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                [ERR] Network error: {err.message || "Failed to reach database."}
              </span>
            ),
          });
          setMode("normal");
        }
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "passwd-old") {
      const newHist = [
        ...history,
        { type: "input-masked", content: "Current password: " },
      ];
      try {
        const hash = await sha256(cmd);
        const storedHash = await getAdminHash?.();
        if (hash !== storedHash) {
          newHist.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                [ERR] Current password is incorrect.
              </span>
            ),
          });
          setMode("normal");
        } else {
          setPasswdTemp({ oldHash: hash });
          setMode("passwd-new");
        }
      } catch (err) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              [ERR] Network error: {err.message || "Failed to reach database."}
            </span>
          ),
        });
        setMode("normal");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "passwd-new") {
      const newHist = [
        ...history,
        { type: "input-masked", content: "New password: " },
      ];
      if (!cmd || cmd.length < 4) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Password must be at least 4 characters.
            </span>
          ),
        });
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
      const newHist = [
        ...history,
        { type: "input-masked", content: "Confirm new password: " },
      ];
      const confirmHash = await sha256(cmd);
      if (confirmHash !== passwdTemp.newHash) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              [ERR] Passwords do not match.
            </span>
          ),
        });
        setMode("normal");
      } else {
        await setAdminHash?.(confirmHash);
        newHist.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] passwd: password updated successfully.
            </span>
          ),
        });
        setMode("normal");
      }
      setPasswdTemp({});
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-name") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: "Project name (*): ", content: cmd },
      ];
      if (!cmd) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Project name is required.
            </span>
          ),
        });
      } else {
        setSudoProject((prev) => ({ ...prev, name: cmd }));
        setMode("sudo-desc");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-desc") {
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "Description: ",
          content: cmd || "(skipped)",
        },
      ];
      setSudoProject((prev) => ({ ...prev, description: cmd || "" }));
      setMode("sudo-lang");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-lang") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: "Language (*): ", content: cmd },
      ];
      if (!cmd) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Language is required.
            </span>
          ),
        });
      } else {
        setSudoProject((prev) => ({ ...prev, language: cmd }));
        setMode("sudo-stars");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-stars") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: "Stars: ", content: cmd || "0" },
      ];
      setSudoProject((prev) => ({ ...prev, stars: cmd || "0" }));
      setMode("sudo-url");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-url") {
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "Repository URL: ",
          content: cmd || "(none)",
        },
      ];
      setSudoProject((prev) => ({ ...prev, url: cmd || "" }));
      setMode("sudo-start");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-start") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: "Start date (*): ", content: cmd },
      ];
      if (!cmd) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Start date is required.
            </span>
          ),
        });
      } else {
        setSudoProject((prev) => ({ ...prev, startTime: cmd }));
        setMode("sudo-end");
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-end") {
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "End date: ",
          content: cmd || "Ongoing",
        },
      ];
      setSudoProject((prev) => ({ ...prev, endTime: cmd || "Ongoing" }));
      setMode("sudo-tag");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "sudo-tag") {
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "Tag (*) [local/private]: ",
          content: cmd,
        },
      ];
      const tag = cmd.toLowerCase();
      if (tag !== "local" && tag !== "private") {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Tag must be either &quot;local&quot; or &quot;private&quot;.
            </span>
          ),
        });
      } else {
        setSudoProject((prev) => ({ ...prev, tag }));
        const proj = { ...sudoProject, tag };
        newHist.push({
          type: "output",
          content: (
            <div className="whitespace-pre-wrap break-words">
              <div className="text-amber-700 dark:text-amber-300 font-bold">
                -- Project Summary --
              </div>
              <div>Name       : {proj.name}</div>
              <div>Description: {proj.description || "(none)"}</div>
              <div>Language   : {proj.language}</div>
              <div>Stars      : {proj.stars || "0"}</div>
              <div>URL        : {proj.url || "(none)"}</div>
              <div>Started    : {proj.startTime}</div>
              <div>Ended      : {proj.endTime || "Ongoing"}</div>
              <div>Tag        : [{tag.toUpperCase()}]</div>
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
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "Save and update? (type 'yes'): ",
          content: cmd,
        },
      ];
      if (cmd.toLowerCase() === "yes") {
        try {
          await addLocalProject?.(sudoProject);
          newHist.push({
            type: "output",
            content: (
              <span className="text-[#156534] dark:text-[#7ce39c]">
                [OK] Project &quot;{sudoProject.name}&quot; saved to cloud.
              </span>
            ),
          });
        } catch (err) {
          newHist.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                [ERR] Failed to save: {err.message}
              </span>
            ),
          });
        }
      } else {
        newHist.push({
          type: "output",
          content: (
            <span className="text-amber-700 dark:text-amber-300">
              Operation cancelled. Project not saved.
            </span>
          ),
        });
      }
      setSudoProject({});
      setMode("normal");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "edit-choose") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: getPrompt(), content: cmd },
      ];
      const field = cmd.toLowerCase();
      if (field === "done") {
        setMode("normal");
        setSudoProject({});
        newHist.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Editing complete.
            </span>
          ),
        });
      } else {
        const fieldMap = {
          name: "name",
          desc: "description",
          lang: "language",
          stars: "stargazers_count",
          url: "html_url",
          start: "startTime",
          end: "endTime",
          tag: "localTag",
        };
        if (!fieldMap[field]) {
          newHist.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                Unknown field. Use: name, desc, lang, stars, url, start, end, tag
              </span>
            ),
          });
        } else {
          setSudoProject((prev) => ({
            ...prev,
            editField: field,
            editKey: fieldMap[field],
          }));
          setMode("edit-value");
        }
      }
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "edit-value") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: getPrompt(), content: cmd },
      ];
      try {
        const update = {
          [sudoProject.editKey]:
            sudoProject.editKey === "stargazers_count"
              ? parseInt(cmd, 10) || 0
              : cmd,
        };
        await editLocalProject?.(sudoProject.editId, update);
        newHist.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Updated {sudoProject.editField} -&gt; {cmd}
            </span>
          ),
        });
      } catch (err) {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              [ERR] Failed: {err.message}
            </span>
          ),
        });
      }
      setMode("edit-choose");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "delete-confirm") {
      const newHist = [
        ...history,
        { type: "input-prompt", prompt: getPrompt(), content: cmd },
      ];
      if (cmd.toLowerCase() === "yes") {
        try {
          await deleteLocalProject?.(sudoProject.deleteId);
          newHist.push({
            type: "output",
            content: (
              <span className="text-[#156534] dark:text-[#7ce39c]">
                [OK] Project &quot;{sudoProject.deleteName}&quot; deleted from
                cloud.
              </span>
            ),
          });
        } catch (err) {
          newHist.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                [ERR] Failed: {err.message}
              </span>
            ),
          });
        }
      } else {
        newHist.push({
          type: "output",
          content: (
            <span className="text-amber-700 dark:text-amber-300">
              Deletion cancelled.
            </span>
          ),
        });
      }
      setSudoProject({});
      setMode("normal");
      setHistory(newHist);
      setShouldScroll(true);
      return;
    }

    if (mode === "boot-choose") {
      const newHist = [
        ...history,
        {
          type: "input-prompt",
          prompt: "Select option (1 or 2): ",
          content: cmd,
        },
      ];
      if (cmd === "1") {
        setBootPref?.("always");
        newHist.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Boot sequence will play on every visit.
            </span>
          ),
        });
      } else if (cmd === "2") {
        setBootPref?.("once");
        try {
          localStorage.removeItem("hasVisited");
        } catch (_) {}
        newHist.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Boot sequence will play only on first visit.
            </span>
          ),
        });
      } else {
        newHist.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Invalid option. Type 1 or 2 (or &apos;cancel&apos; to exit).
            </span>
          ),
        });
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
    if (!cmd) {
      setHistory((prev) => [
        ...prev,
        { type: "input", dir: inputDir, content: "", isAdmin },
      ]);
      setShouldScroll(true);
      return;
    }

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const newHistory = [
      ...history,
      { type: "input", dir: inputDir, content: cmd, isAdmin },
    ];
    const args = cmd.split(" ").filter(Boolean);
    const command = (args[0] || "").toLowerCase();

    // Multi-word admin commands
    const twoWord = `${command} ${(args[1] || "").toLowerCase()}`;
    if (twoWord === "add project") {
      if (!isAdmin) {
        newHistory.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Permission denied. Run &apos;sudo&apos; to authenticate first.
            </span>
          ),
        });
      } else {
        newHistory.push({
          type: "output",
          content: (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              Starting project entry. Fields marked (*) are mandatory. Press
              Enter to skip optional fields. Ctrl+C or &apos;cancel&apos; to
              abort.
            </span>
          ),
        });
        setSudoProject({});
        setMode("sudo-name");
      }
      setHistory(newHistory);
      setShouldScroll(true);
      return;
    }

    if (twoWord === "edit project") {
      if (!isAdmin) {
        newHistory.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Permission denied. Run &apos;sudo&apos; to authenticate first.
            </span>
          ),
        });
      } else {
        const projectName = args.slice(2).join(" ");
        const found = (firebaseProjects || []).find(
          (p) => p.name.toLowerCase() === projectName.toLowerCase()
        );
        if (!projectName) {
          newHistory.push({
            type: "output",
            content: (
              <div className="whitespace-pre-wrap break-words">
                <div className="text-amber-700 dark:text-amber-300">
                  Usage: edit project &lt;name&gt;
                </div>
                {firebaseProjects?.length > 0 && (
                  <div className="opacity-75">
                    Cloud projects:{" "}
                    {firebaseProjects.map((p) => p.name).join(", ")}
                  </div>
                )}
              </div>
            ),
          });
        } else if (!found) {
          newHistory.push({
            type: "output",
            content: (
              <div className="whitespace-pre-wrap break-words">
                <div className="text-red-700 dark:text-red-400">
                  Project &quot;{projectName}&quot; not found in cloud projects.
                </div>
                {firebaseProjects?.length > 0 && (
                  <div className="opacity-75">
                    Available: {firebaseProjects.map((p) => p.name).join(", ")}
                  </div>
                )}
              </div>
            ),
          });
        } else {
          setSudoProject({ editId: found.id, editField: null, editKey: null });
          newHistory.push({
            type: "output",
            content: (
              <span className="text-[#156534] dark:text-[#7ce39c]">
                Editing &quot;{found.name}&quot;. Enter field to edit, or
                &apos;done&apos; to finish.
              </span>
            ),
          });
          setMode("edit-choose");
        }
      }
      setHistory(newHistory);
      setShouldScroll(true);
      return;
    }

    if (twoWord === "delete project") {
      if (!isAdmin) {
        newHistory.push({
          type: "output",
          content: (
            <span className="text-red-700 dark:text-red-400">
              Permission denied. Run &apos;sudo&apos; to authenticate first.
            </span>
          ),
        });
      } else {
        const projectName = args.slice(2).join(" ");
        const found = (firebaseProjects || []).find(
          (p) => p.name.toLowerCase() === projectName.toLowerCase()
        );
        if (!projectName) {
          newHistory.push({
            type: "output",
            content: (
              <div className="whitespace-pre-wrap break-words">
                <div className="text-amber-700 dark:text-amber-300">
                  Usage: delete project &lt;name&gt;
                </div>
                {firebaseProjects?.length > 0 && (
                  <div className="opacity-75">
                    Cloud projects:{" "}
                    {firebaseProjects.map((p) => p.name).join(", ")}
                  </div>
                )}
              </div>
            ),
          });
        } else if (!found) {
          newHistory.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                Project &quot;{projectName}&quot; not found in cloud projects.
              </span>
            ),
          });
        } else {
          setSudoProject({ deleteId: found.id, deleteName: found.name });
          newHistory.push({
            type: "output",
            content: (
              <span className="text-red-700 dark:text-red-400">
                [WARN] Delete &quot;{found.name}&quot; permanently? This cannot
                be undone.
              </span>
            ),
          });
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
          <div className="whitespace-pre-wrap break-words">
            <div className="text-[#156534] dark:text-[#7ce39c] font-bold mb-1">
              Arch Linux TTY / Portfolio OS — Command Reference
            </div>
            <div className="space-y-2">
              {HELP_SECTIONS.map((section, sectionIdx) => (
                <div key={section.title || `sec-${sectionIdx}`}>
                  {section.title && (
                    <div className="text-amber-700 dark:text-amber-300 font-bold mt-1">
                      {section.title}
                    </div>
                  )}
                  <div className="space-y-0.5">
                    {section.items.map((item) => (
                      <div
                        key={item.cmd}
                        className="flex flex-col sm:flex-row sm:gap-4"
                      >
                        <span className="text-[#0f5132] dark:text-[#6ee7b7] font-bold sm:w-32 shrink-0">
                          {item.cmd}
                        </span>
                        <span className="opacity-90">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {isAdmin && (
                <div>
                  <div className="text-red-700 dark:text-red-400 font-bold mt-1">
                    [ADMIN] Root Privileges:
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex flex-col sm:flex-row sm:gap-4">
                      <span className="text-red-700 dark:text-red-400 font-bold sm:w-32 shrink-0">
                        exit
                      </span>
                      <span>Drop admin root privileges back to akshay</span>
                    </div>
                    {ADMIN_HELP_ITEMS.map((item) => (
                      <div
                        key={item.cmd}
                        className="flex flex-col sm:flex-row sm:gap-4"
                      >
                        <span className="text-red-700 dark:text-red-400 font-bold sm:w-32 shrink-0">
                          {item.cmd}
                        </span>
                        <span>{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="mt-2 opacity-70">
              Keys: Up/Down history | Tab autocomplete | Ctrl+L clear | Ctrl+C
              cancel
            </div>
          </div>
        );
        break;

      case "clear": {
        const clearTarget = args[1]?.toLowerCase();
        if (["cookies", "storage", "cache", "data"].includes(clearTarget)) {
          try {
            localStorage.clear();
          } catch (_) {}
          output = (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Local preferences cleared. Reloading...
            </span>
          );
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
              <div className="text-red-700 dark:text-red-400 font-bold">
                root
              </div>
              <div className="opacity-75">
                uid=0(root) gid=0(root) groups=0(root),wheel
              </div>
            </div>
          );
        } else {
          output =
            "akshay (guest tty1 — read-only; run 'sudo' to elevate to root)";
        }
        break;

      case "uname":
        output = formatUnameOutput(args[1] || "");
        break;

      case "neofetch":
      case "fastfetch": {
        const { asciiLines, infoLines } = formatNeofetchData({
          projectCount: allProjects.length,
          themeMode: themeMode || "dark",
          currentStyle: currentStyle || "terminal",
          isAdmin,
        });
        output = (
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 py-1 whitespace-pre overflow-x-auto max-w-full">
            <pre className="text-[#0e7490] dark:text-[#1793d1] font-bold leading-snug shrink-0 m-0">
              {asciiLines.join("\n")}
            </pre>
            <div className="leading-snug whitespace-pre-wrap break-words min-w-0">
              {infoLines.map((row, idx) =>
                row.key ? (
                  <div key={idx}>
                    <span className="text-[#0e7490] dark:text-[#1793d1] font-bold">
                      {row.key}
                    </span>
                    <span>: {row.val}</span>
                  </div>
                ) : (
                  <div
                    key={idx}
                    className={
                      idx === 0
                        ? "text-[#0e7490] dark:text-[#1793d1] font-bold"
                        : "opacity-60"
                    }
                  >
                    {row.val}
                  </div>
                )
              )}
            </div>
          </div>
        );
        break;
      }

      case "exit":
        if (isAdmin) {
          setIsAdmin(false);
          output = (
            <span className="text-amber-700 dark:text-amber-300">
              logout: dropped root privileges back to akshay.
            </span>
          );
        } else {
          output =
            "tty1: active session. Run 'style <theme>' (e.g. 'style minimal') to switch UI.";
        }
        break;

      case "passwd":
        if (!isAdmin) {
          output = (
            <span className="text-red-700 dark:text-red-400">
              Permission denied. Run &apos;sudo&apos; to authenticate first.
            </span>
          );
        } else {
          newHistory.push({
            type: "system",
            content:
              "[PASSWD] Change admin password. Ctrl+C or 'cancel' to abort.",
          });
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
          newHistory.push({
            type: "output",
            content: (
              <span className="text-amber-700 dark:text-amber-300">
                Already authenticated as root.
              </span>
            ),
          });
          setHistory(newHistory);
          setShouldScroll(true);
          return;
        }
        newHistory.push({
          type: "system",
          content:
            "[AUTH] Admin authentication required. Ctrl+C or 'cancel' to abort.",
        });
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
            output = (
              <span className="text-[#156534] dark:text-[#7ce39c]">
                [OK] Boot sequence configured to play on every visit.
              </span>
            );
          } else if (opt === "2" || opt === "once") {
            setBootPref?.("once");
            try {
              localStorage.removeItem("hasVisited");
            } catch (_) {}
            output = (
              <span className="text-[#156534] dark:text-[#7ce39c]">
                [OK] Boot sequence configured to play only on first visit.
              </span>
            );
          } else {
            newHistory.push({
              type: "output",
              content: (
                <div className="whitespace-pre-wrap break-words">
                  <div className="text-amber-700 dark:text-amber-300 font-bold">
                    Boot Sequence Configuration:
                  </div>
                  <div>  1. Show boot sequence every time I visit</div>
                  <div>  2. Show boot sequence only on first visit</div>
                  <div className="opacity-70">
                    Select 1 or 2 (or type &apos;cancel&apos; to exit)
                  </div>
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

      case "disable": {
        const target = args[1]?.toLowerCase();
        if (!target) {
          output = "Usage: disable boot";
        } else if (target === "boot") {
          setBootPref?.("disabled");
          output = (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Boot sequence disabled. Run &apos;enable boot&apos; to
              restore.
            </span>
          );
        } else {
          output = `disable: unknown target "${args[1]}". Use: disable boot`;
        }
        break;
      }

      case "clearcookies":
      case "cleardata":
        try {
          localStorage.clear();
        } catch (_) {}
        output = (
          <span className="text-[#156534] dark:text-[#7ce39c]">
            [OK] Local storage cleared. Reloading...
          </span>
        );
        newHistory.push({ type: "output", content: output });
        setHistory(newHistory);
        setTimeout(() => window.location.reload(), 600);
        return;

      case "refresh":
        output = (
          <span className="text-[#156534] dark:text-[#7ce39c]">
            Reloading portfolio...
          </span>
        );
        newHistory.push({ type: "output", content: output });
        setHistory(newHistory);
        setTimeout(() => window.location.reload(), 400);
        return;

      case "theme": {
        const themeArg = args[1]?.toLowerCase();
        if (!themeArg) {
          output = `Current theme: ${themeMode}. Usage: theme [dark|light|toggle]`;
        } else if (themeArg === "dark" || themeArg === "light") {
          setThemeMode?.(themeArg);
          output = (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Theme set to {themeArg}.
            </span>
          );
        } else if (themeArg === "toggle") {
          const nextTheme = themeMode === "dark" ? "light" : "dark";
          setThemeMode?.(nextTheme);
          output = (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Theme toggled to {nextTheme}.
            </span>
          );
        } else {
          output = "Usage: theme [dark|light|toggle]";
        }
        break;
      }

      case "style": {
        const styleArg = args[1]?.toLowerCase();
        if (!styleArg) {
          output = `Current style: ${currentStyle}. Available: ${STYLES.join(", ")}`;
        } else if (STYLES.includes(styleArg)) {
          setCurrentStyle?.(styleArg);
          output = (
            <span className="text-[#156534] dark:text-[#7ce39c]">
              [OK] Switching UI style to {styleArg}...
            </span>
          );
        } else {
          output = `Invalid style "${styleArg}". Available: ${STYLES.join(", ")}`;
        }
        break;
      }

      case "open":
      case "inspect": {
        const target = args.slice(1).join(" ").trim();
        if (!target) {
          const slugList = [
            "about",
            ...allProjects.map((p) => getProjectSlug(p)),
          ];
          output = (
            <div className="whitespace-pre-wrap break-words space-y-1">
              <div className="text-amber-700 dark:text-amber-300">
                Usage: {command} &lt;project|about&gt;
              </div>
              <div className="opacity-75">Targets: {slugList.join(", ")}</div>
            </div>
          );
        } else {
          output = navigateWithFeedback(target);
        }
        break;
      }

      case "ls": {
        const nonFlagArgs = args.slice(1).filter((a) => !a.startsWith("-"));
        const longFormat = args.slice(1).some((a) => a.startsWith("-") && a.includes("l"));
        const target = (nonFlagArgs[0] || "").toLowerCase();

        const showProjects =
          target === "projects" ||
          target === "projects/" ||
          target === "~/projects" ||
          (inputDir === "~/projects" && (!target || target === "."));
        const showRoot =
          target === "~" ||
          target === ".." ||
          target === "../" ||
          (inputDir === "~" && (!target || target === "."));

        if (showProjects) {
          if (allProjects.length === 0) {
            output = "total 0 (no repositories indexed)";
          } else {
            output = (
              <div className="space-y-1 whitespace-pre-wrap break-words">
                {allProjects.map((repo, idx) => (
                  <div
                    key={repo.id || repo.name || idx}
                    className="flex flex-col sm:flex-row sm:gap-4 min-w-0"
                  >
                    <Link
                      href={getProjectRoute(repo)}
                      className="text-[#0e7490] dark:text-[#67e8f9] font-bold sm:w-44 shrink-0 hover:underline truncate"
                    >
                      {repo.name}/
                    </Link>
                    <span className="opacity-80 flex-1 min-w-0 truncate">
                      {repo.description || "No description"}
                      {repo.isLocal
                        ? ` [${(repo.localTag || "LOCAL").toUpperCase()}]`
                        : ""}
                      {repo.latestRelease?.hasApk ? " [APK]" : ""}
                    </span>
                  </div>
                ))}
              </div>
            );
          }
        } else if (showRoot) {
          if (longFormat) {
            output = (
              <div className="space-y-0.5 whitespace-pre-wrap break-words">
                <div className="opacity-70">total {ROOT_FS_ENTRIES.length}</div>
                {ROOT_FS_ENTRIES.map((entry) => (
                  <div key={entry.name} className="flex gap-3">
                    <span className="opacity-70 shrink-0">
                      {entry.kind === "dir" ? "drwxr-xr-x" : "-rw-r--r--"} akshay
                      users {entry.size.padStart(5, " ")}
                    </span>
                    <span
                      className={
                        entry.kind === "dir"
                          ? "text-[#0e7490] dark:text-[#67e8f9] font-bold"
                          : "text-[#156534] dark:text-[#a7f3d0]"
                      }
                    >
                      {entry.name}
                    </span>
                  </div>
                ))}
              </div>
            );
          } else {
            output = (
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {ROOT_FS_ENTRIES.map((entry) => (
                  <span
                    key={entry.name}
                    className={
                      entry.kind === "dir"
                        ? "text-[#0e7490] dark:text-[#67e8f9] font-bold"
                        : "text-[#156534] dark:text-[#a7f3d0]"
                    }
                  >
                    {entry.name}
                  </span>
                ))}
              </div>
            );
          }
        } else {
          const cleanedProj = target
            .replace(/^projects\//, "")
            .replace(/\/+$/, "");
          const projMatch = resolveProjectMatch(cleanedProj, allProjects);
          if (projMatch) {
            const assets = projMatch.latestRelease?.allAssets || [];
            output = (
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                <span className="text-[#156534] dark:text-[#a7f3d0]">
                  README.md
                </span>
                {assets.map((asset) => (
                  <span key={asset.name} className="opacity-85">
                    {asset.name}
                  </span>
                ))}
              </div>
            );
          } else {
            output = `ls: cannot access '${nonFlagArgs[0]}': No such file or directory`;
          }
        }
        break;
      }

      case "cd": {
        const rawArg = args.slice(1).join(" ").trim();
        const dir = rawArg.toLowerCase();
        if (!dir || dir === "~" || dir === "/" || dir === ".." || dir === "../") {
          setInputDir("~");
          output = null;
        } else if (
          dir === "projects" ||
          dir === "projects/" ||
          dir === "~/projects" ||
          dir === "/projects" ||
          dir === "/projects/"
        ) {
          setInputDir("~/projects");
          output = null;
        } else if (dir === ".") {
          output = null;
        } else if (
          dir === "/about" ||
          dir === "about" ||
          dir.startsWith("/projects/") ||
          dir.startsWith("projects/") ||
          dir.startsWith("~/projects/")
        ) {
          const resolved = resolveOpenRoute(rawArg, allProjects);
          if (resolved) {
            router.push(resolved.route);
            output = (
              <div className="text-[#156534] dark:text-[#7ce39c] whitespace-pre-wrap break-words">
                [NAV] Opening{" "}
                <Link href={resolved.route} className="underline">
                  {resolved.route}
                </Link>{" "}
                ({resolved.label})...
              </div>
            );
          } else {
            output = `cd: no such project route: ${rawArg}`;
          }
        } else {
          output = `cd: no such directory: ${args[1]}`;
        }
        break;
      }

      case "readme": {
        const target = args.slice(1).join(" ").trim();
        if (!target) {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatPortfolioReadme(PERSONAL_INFO, allProjects.length)}
            </div>
          );
        } else {
          const projectMatch = resolveProjectMatch(target, allProjects);
          if (!projectMatch) {
            output = `readme: project '${target}' not found. Run 'ls projects' to list projects.`;
          } else {
            output = (
              <div className="whitespace-pre-wrap break-words space-y-2">
                <div>{formatProjectReadme(projectMatch)}</div>
                <div className="opacity-75">
                  Case study:{" "}
                  <Link
                    href={getProjectRoute(projectMatch)}
                    className="underline text-[#0e7490] dark:text-[#67e8f9]"
                  >
                    {getProjectRoute(projectMatch)}
                  </Link>
                </div>
              </div>
            );
          }
        }
        break;
      }

      case "cat": {
        const rawTarget = (args[1] || "").replace(/^\.\//, "");
        const file = rawTarget.toLowerCase();
        if (!file) {
          output =
            "cat: missing file operand. Try 'cat about.txt', 'cat README.md', or 'cat <project>/README.md'";
        } else if (file === "projects" || file === "projects/") {
          output =
            "cat: projects: Is a directory. Use 'cd projects' or 'ls projects'";
        } else if (file === "readme.md" && inputDir === "~") {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatPortfolioReadme(PERSONAL_INFO, allProjects.length)}
            </div>
          );
        } else if (file.endsWith("/readme.md")) {
          const projPart = rawTarget
            .replace(/^~\/projects\//i, "")
            .replace(/^\/?projects\//i, "")
            .replace(/\/readme\.md$/i, "");
          const projectMatch = resolveProjectMatch(projPart, allProjects);
          if (projectMatch) {
            output = (
              <div className="whitespace-pre-wrap break-words">
                {formatProjectReadme(projectMatch)}
              </div>
            );
          } else {
            output = `cat: ${args[1]}: No such file or directory`;
          }
        } else if (file === "about.txt" || file === "about") {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatAboutOutput(PERSONAL_INFO)}
            </div>
          );
        } else if (file === "skills.json" || file === "skills") {
          output = (
            <div className="text-amber-800 dark:text-amber-200 whitespace-pre-wrap break-words">
              {formatSkillsJson(SKILLS_DATA)}
            </div>
          );
        } else if (file === "experience.log" || file === "experience") {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatExperienceOutput(EXPERIENCE_DATA)}
            </div>
          );
        } else if (file === "achievements.dat" || file === "achievements") {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatAchievementsOutput(ACHIEVEMENTS_DATA)}
            </div>
          );
        } else if (file === "contact.cfg" || file === "contact") {
          output = (
            <div className="whitespace-pre-wrap break-words">
              {formatContactCfg(PERSONAL_INFO)}
            </div>
          );
        } else {
          const projectMatch = resolveProjectMatch(
            rawTarget.replace(/\/+$/, ""),
            allProjects
          );
          if (projectMatch) {
            const slug = getProjectSlug(projectMatch);
            output = (
              <div className="whitespace-pre-wrap break-words space-y-1 border-l-2 border-[#156534]/50 dark:border-[#7ce39c]/40 pl-3">
                <div className="font-bold text-[#0e7490] dark:text-[#67e8f9]">
                  {projectMatch.customTitle || projectMatch.name}{" "}
                  <Link
                    href={getProjectRoute(projectMatch)}
                    className="underline font-normal"
                  >
                    [open /projects/{slug}]
                  </Link>
                </div>
                <div>
                  {projectMatch.description || "No description provided."}
                </div>
                <div className="opacity-85">
                  lang={projectMatch.language || "N/A"} | stars=
                  {projectMatch.stargazers_count ?? 0} | version=
                  {projectMatch.version ||
                    projectMatch.latestRelease?.tagName ||
                    "N/A"}
                </div>
                {projectMatch.html_url && (
                  <div className="break-all">
                    repo:{" "}
                    <a
                      href={projectMatch.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[#0e7490] dark:text-[#67e8f9]"
                    >
                      {projectMatch.html_url}
                    </a>
                  </div>
                )}
                {projectMatch.latestRelease?.hasApk && (
                  <div className="text-[#156534] dark:text-[#7ce39c]">
                    [APK] Run &apos;download {projectMatch.name}&apos; or
                    &apos;readme {projectMatch.name}&apos;.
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
          <div className="whitespace-pre-wrap break-words space-y-1">
            <div>{formatAboutOutput(PERSONAL_INFO)}</div>
            <div className="opacity-75">
              Run &apos;open about&apos; or visit{" "}
              <Link href="/about" className="underline text-[#0e7490] dark:text-[#67e8f9]">
                /about
              </Link>{" "}
              for the full page.
            </div>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="whitespace-pre-wrap break-words">
            {formatSkillsOutput(SKILLS_DATA)}
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="whitespace-pre-wrap break-words">
            {formatExperienceOutput(EXPERIENCE_DATA)}
          </div>
        );
        break;

      case "achievements":
        output = (
          <div className="whitespace-pre-wrap break-words">
            {formatAchievementsOutput(ACHIEVEMENTS_DATA)}
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="whitespace-pre-wrap break-words">
            {formatContactOutput(PERSONAL_INFO)}
          </div>
        );
        break;

      case "heatmap":
      case "activity":
        output = (
          <div className="my-2 max-w-4xl">
            <GitHubHeatmap
              username={PERSONAL_INFO.contact?.githubUsername || "Akshay-86"}
              variant="terminal"
            />
          </div>
        );
        break;

      case "fetch":
      case "projects": {
        const query = args.slice(1).join(" ").toLowerCase();
        let displayProjects = allProjects;
        if (query) {
          if (query === "apk") {
            displayProjects = allProjects.filter(
              (p) => p.latestRelease?.hasApk || p.latestRelease?.primaryAsset
            );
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
          output = `No repositories matched "${query}". Run 'projects' to list all.`;
        } else {
          output = (
            <div className="space-y-2 whitespace-pre-wrap break-words">
              <div className="opacity-75">
                {displayProjects.length} repositor
                {displayProjects.length === 1 ? "y" : "ies"}{" "}
                {query ? `matching "${query}"` : "indexed"}:
              </div>
              <div className="space-y-2">
                {displayProjects.map((repo, idx) => {
                  const slug = getProjectSlug(repo);
                  return (
                    <div
                      key={repo.id || repo.name || idx}
                      className="border-l-2 border-[#156534]/40 dark:border-[#5fd787]/35 pl-3"
                    >
                      <div className="flex flex-wrap gap-x-2 items-baseline">
                        {repo.html_url ? (
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#156534] dark:text-[#7ce39c] hover:underline"
                          >
                            {repo.customTitle || repo.name}
                          </a>
                        ) : (
                          <span className="font-bold text-[#156534] dark:text-[#7ce39c]">
                            {repo.customTitle || repo.name}
                          </span>
                        )}
                        <Link
                          href={getProjectRoute(repo)}
                          className="text-[#0e7490] dark:text-[#67e8f9] underline"
                        >
                          [open {slug}]
                        </Link>
                        {repo.private && (
                          <span className="text-red-700 dark:text-red-400">
                            [PRIVATE]
                          </span>
                        )}
                        {repo.isLocal && (
                          <span className="text-amber-700 dark:text-amber-300">
                            [{(repo.localTag || "LOCAL").toUpperCase()}]
                          </span>
                        )}
                        {repo.version && (
                          <span className="opacity-80">[{repo.version}]</span>
                        )}
                        {repo.latestRelease?.hasApk && (
                          <span className="text-[#0e7490] dark:text-[#67e8f9]">
                            [APK]
                          </span>
                        )}
                      </div>
                      <div className="opacity-90">
                        {repo.description || "No description provided."}
                      </div>
                      <div className="opacity-70">
                        lang={repo.language || "N/A"} | stars=
                        {repo.stargazers_count ?? 0}
                        {repo.startTime
                          ? ` | ${repo.startTime} - ${repo.endTime || "Ongoing"}`
                          : ""}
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

      case "releases": {
        const reposWithReleases = allProjects.filter((p) => p.latestRelease);
        if (reposWithReleases.length === 0) {
          output = "No projects currently have published releases.";
        } else {
          output = (
            <div className="space-y-2 whitespace-pre-wrap break-words">
              <div className="text-[#156534] dark:text-[#7ce39c] font-bold">
                [REL] Published Releases &amp; Assets:
              </div>
              {reposWithReleases.map((p, idx) => {
                const asset =
                  p.latestRelease?.primaryAsset ||
                  (p.latestRelease?.assets && p.latestRelease.assets[0]);
                return (
                  <div
                    key={p.id || p.name || idx}
                    className="border-l-2 border-[#156534]/40 dark:border-[#5fd787]/35 pl-3"
                  >
                    <div>
                      <Link
                        href={getProjectRoute(p)}
                        className="font-bold text-[#0e7490] dark:text-[#67e8f9] hover:underline"
                      >
                        {p.customTitle || p.name}
                      </Link>{" "}
                      <span>
                        [{p.version || p.latestRelease?.tagName || "release"}]
                      </span>
                      {p.latestRelease?.hasApk && <span> [APK]</span>}
                    </div>
                    {asset && (
                      <div className="opacity-85 break-all">
                        asset: {asset.name}
                        {asset.sizeFormatted ? ` (${asset.sizeFormatted})` : ""}
                        {asset.arch ? ` [${asset.arch}]` : ""}
                        {asset.downloadUrl ? (
                          <>
                            {" "}
                            -{" "}
                            <a
                              href={asset.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline text-[#0e7490] dark:text-[#67e8f9]"
                            >
                              {asset.downloadUrl}
                            </a>
                          </>
                        ) : null}
                      </div>
                    )}
                    <div className="opacity-70">
                      cmd: download {p.name} | apk {p.name}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        }
        break;
      }

      case "apk":
      case "download": {
        const targetProj = args
          .slice(1)
          .join(" ")
          .replace(/^["']|["']$/g, "")
          .trim()
          .toLowerCase();
        if (!targetProj) {
          const availableNames = allProjects
            .filter((p) => p.latestRelease)
            .map((p) => p.name)
            .join(", ");
          output = (
            <div className="whitespace-pre-wrap break-words">
              <div>
                Usage: {command} &lt;project-name&gt; | {command} resume
              </div>
              <div className="opacity-75">
                Available targets: {availableNames || "none"}
              </div>
            </div>
          );
        } else if (targetProj === "resume" || targetProj === "resume.pdf") {
          const resumeUrl = PERSONAL_INFO.contact?.resumeUrl || "/resume.pdf";
          triggerFileDownload(
            resumeUrl,
            PERSONAL_INFO.contact?.resumeFilename || "Akshay_Resume.pdf"
          );
          output = (
            <div className="text-[#156534] dark:text-[#7ce39c] whitespace-pre-wrap break-all">
              [OK] Initiating download for {PERSONAL_INFO.name}&apos;s Resume:{" "}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {resumeUrl}
              </a>
            </div>
          );
        } else {
          const match = resolveProjectMatch(targetProj, allProjects);
          if (!match) {
            output = `Project "${args.slice(1).join(" ")}" not found. Run 'releases' or 'projects'.`;
          } else {
            const asset =
              match.latestRelease?.primaryAsset ||
              (match.latestRelease?.assets && match.latestRelease.assets[0]);
            if (!match.latestRelease || !asset || !asset.downloadUrl) {
              output = (
                <div className="whitespace-pre-wrap break-all">
                  <div className="text-amber-700 dark:text-amber-300">
                    Project &quot;{match.customTitle || match.name}&quot; has no
                    downloadable release assets.
                  </div>
                  {match.html_url && (
                    <div className="opacity-75">
                      repo:{" "}
                      <a
                        href={match.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[#0e7490] dark:text-[#67e8f9]"
                      >
                        {match.html_url}
                      </a>
                    </div>
                  )}
                </div>
              );
            } else {
              triggerFileDownload(
                asset.downloadUrl,
                asset.name || `${match.name}.apk`,
                true
              );
              output = (
                <div className="whitespace-pre-wrap break-all">
                  <div className="text-[#156534] dark:text-[#7ce39c]">
                    [OK] Downloading {match.customTitle || match.name}{" "}
                    {match.version || match.latestRelease?.tagName || ""}:{" "}
                    {asset.name}
                    {asset.sizeFormatted ? ` (${asset.sizeFormatted})` : ""}
                    {asset.arch ? ` [${asset.arch}]` : ""}
                  </div>
                  <div className="opacity-80">
                    url:{" "}
                    <a
                      href={asset.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[#0e7490] dark:text-[#67e8f9]"
                    >
                      {asset.downloadUrl}
                    </a>
                  </div>
                </div>
              );
            }
          }
        }
        break;
      }

      case "resume": {
        const resumeUrl = PERSONAL_INFO.contact?.resumeUrl || "/resume.pdf";
        triggerFileDownload(
          resumeUrl,
          PERSONAL_INFO.contact?.resumeFilename || "Akshay_Resume.pdf"
        );
        output = (
          <div className="text-[#156534] dark:text-[#7ce39c] whitespace-pre-wrap break-all">
            [OK] Initiating download for {PERSONAL_INFO.name}&apos;s Resume:{" "}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {resumeUrl}
            </a>
          </div>
        );
        break;
      }

      case "list-local":
        if (!isAdmin) {
          output = (
            <span className="text-red-700 dark:text-red-400">
              Permission denied. Run &apos;sudo&apos; to authenticate first.
            </span>
          );
        } else if (!firebaseProjects || firebaseProjects.length === 0) {
          output =
            "No cloud projects added yet. Run 'add project' to create one.";
        } else {
          output = (
            <div className="space-y-1.5 whitespace-pre-wrap break-words">
              <div className="font-bold text-[#0e7490] dark:text-[#67e8f9]">
                Cloud-Stored Projects:
              </div>
              {firebaseProjects.map((repo, idx) => (
                <div
                  key={repo.id || idx}
                  className="border-l-2 border-[#0e7490]/50 pl-3"
                >
                  <div className="font-bold">
                    {repo.name} [{(repo.localTag || "LOCAL").toUpperCase()}]
                  </div>
                  <div className="opacity-85">
                    {repo.description || "No description."}
                  </div>
                  <div className="opacity-70">
                    {repo.startTime} - {repo.endTime || "Ongoing"}
                  </div>
                </div>
              ))}
            </div>
          );
        }
        break;

      case "add":
        output = !isAdmin
          ? "Permission denied. Run 'sudo' to authenticate first."
          : "Usage: add project";
        break;

      case "edit":
        output = !isAdmin
          ? "Permission denied. Run 'sudo' to authenticate first."
          : "Usage: edit project <name>";
        break;

      case "delete":
        output = !isAdmin
          ? "Permission denied. Run 'sudo' to authenticate first."
          : "Usage: delete project <name>";
        break;

      default: {
        const suggestion = findCommandSuggestion(command, isAdmin);
        output = suggestion ? (
          <div className="text-red-700 dark:text-red-400 whitespace-pre-wrap break-words">
            bash: {command}: command not found (did you mean &apos;{suggestion}
            &apos;? Type &apos;help&apos;)
          </div>
        ) : (
          <div className="text-red-700 dark:text-red-400 whitespace-pre-wrap break-words">
            bash: {command}: command not found. Type &apos;help&apos; for
            available commands.
          </div>
        );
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
      className="min-h-screen w-full max-w-full overflow-x-hidden font-mono text-[13px] sm:text-sm leading-relaxed bg-[#f6f8f6] text-[#111914] dark:bg-[#090b0a] dark:text-[#d5ebd5] cursor-text"
      onClick={() => {
        const selection = window.getSelection();
        if (!selection || selection.toString().length === 0) {
          inputRef.current?.focus();
        }
      }}
    >
      <div className="w-full max-w-5xl px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-0.5 min-w-0">
        {/* Render TTY History */}
        {history.map((line, i) => (
          <div key={i} className="leading-relaxed min-w-0">
            {line.type === "banner" && (
              <div className="whitespace-pre-wrap break-words text-[#111914] dark:text-[#d5ebd5]">
                {line.content}
              </div>
            )}
            {line.type === "banner-hint" && (
              <div className="whitespace-pre-wrap break-words text-[#156534] dark:text-[#7ce39c] mb-2">
                {line.content}
              </div>
            )}
            {line.type === "input" && (
              <div className="flex gap-2 flex-wrap items-baseline">
                <span
                  className={`font-bold shrink-0 ${
                    line.isAdmin
                      ? "text-red-700 dark:text-red-400"
                      : "text-[#156534] dark:text-[#5fd787]"
                  }`}
                >
                  {formatPromptLabel(line.isAdmin, line.dir)}
                </span>
                <span className="text-[#111914] dark:text-[#f0f7f0] break-all">
                  {line.content}
                </span>
              </div>
            )}
            {line.type === "input-masked" && (
              <div className="opacity-70">{line.content}</div>
            )}
            {line.type === "input-prompt" && (
              <div className="flex gap-2 flex-wrap items-baseline">
                <span className="text-amber-700 dark:text-amber-300 font-bold shrink-0">
                  {line.prompt}
                </span>
                <span className="text-[#111914] dark:text-[#f0f7f0] break-all">
                  {line.content}
                </span>
              </div>
            )}
            {line.type === "output" && (
              <div className="text-[#111914] dark:text-[#d5ebd5] break-words py-0.5">
                {line.content}
              </div>
            )}
            {line.type === "system" && (
              <div className="opacity-75 whitespace-pre-wrap break-words">
                {line.content}
              </div>
            )}
          </div>
        ))}

        {/* Active Arch Linux TTY Input Line */}
        <form
          onSubmit={handleCommand}
          className="flex gap-2 items-center mt-0.5 flex-wrap sm:flex-nowrap"
          data-form-type="other"
          autoComplete="off"
        >
          <label
            htmlFor="terminal-input"
            className={`font-bold shrink-0 ${
              mode !== "normal"
                ? "text-amber-700 dark:text-amber-300"
                : isAdmin
                ? "text-red-700 dark:text-red-400"
                : "text-[#156534] dark:text-[#5fd787]"
            }`}
          >
            {getPrompt()}
          </label>
          <div className="relative flex-1 min-w-[120px] flex items-center">
            <input
              ref={inputRef}
              id="terminal-input"
              name="terminal-cmd"
              type={isPasswordInput ? "password" : "text"}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Arch Linux TTY command input"
              className={`w-full bg-transparent border-none outline-none focus:outline-none focus-visible:outline-none font-mono shadow-none text-[#111914] dark:text-[#f0f7f0] ${
                inputValue.length === 0
                  ? "caret-transparent"
                  : "caret-[#111914] dark:caret-[#d5ebd5]"
              }`}
              style={
                inputValue.length > 0 ? { caretShape: "block" } : undefined
              }
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              autoFocus
            />
            {inputValue.length === 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 inline-block w-[0.55em] h-[1.15em] bg-[#111914] dark:bg-[#d5ebd5] animate-[pulse_1s_steps(2,end)_infinite]"
              />
            )}
          </div>
        </form>

        <div ref={bottomRef} className="h-6" />
      </div>
    </div>
  );
}
