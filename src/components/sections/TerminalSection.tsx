"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, currentAvailability } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

interface TerminalLine {
  id: number;
  kind: "in" | "out" | "sys";
  text: string;
  href?: string;
}

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "services",
  "resume",
  "contact",
  "socials",
  "clear",
  "whoami",
] as const;

type Command = (typeof COMMANDS)[number];

const WELCOME_LINES: TerminalLine[] = [
  {
    id: 0,
    kind: "sys",
    text: "Welcome to the Muntasir Codes interactive terminal.",
  },
  {
    id: 1,
    kind: "sys",
    text: "A safe, read-only playground — no real shell, nothing executes.",
  },
  { id: 2, kind: "sys", text: "Type 'help' below to see what you can run." },
  { id: 3, kind: "sys", text: "" },
];

const SOCIAL_LABELS = [
  ["GitHub", siteConfig.socials.github],
  ["LinkedIn", siteConfig.socials.linkedin],
  ["Facebook", siteConfig.socials.facebook],
  ["Instagram", siteConfig.socials.instagram],
] as const;

function pad(text: string, width: number) {
  return text.padEnd(width, " ");
}

/** Build output lines for an allowlisted command. Pure data — no execution, ever. */
function runAllowlisted(cmd: Command): TerminalLine[] {
  const out = (text: string, href?: string): TerminalLine => ({
    id: Math.random(),
    kind: "out",
    text,
    href,
  });

  switch (cmd) {
    case "help":
      return [
        out("Available commands:"),
        ...COMMANDS.filter((c) => c !== "help").map((c) =>
          out(`  ${pad(c, 11)}— ${COMMAND_DESCRIPTIONS[c]}`),
        ),
        out("Tip: press Tab to autocomplete, ↑/↓ to revisit earlier commands."),
      ];
    case "about":
      return [out(siteConfig.intro), out(""), out(siteConfig.headline)];
    case "skills":
      return skillCategories.flatMap((cat) => [
        out(`${cat.title}:`),
        out(`  ${cat.skills.map((s) => s.name).join(", ")}`),
        out(""),
      ]);
    case "projects":
      return projects.flatMap((p) => [
        out(`${p.title} — ${p.tagline}`),
        p.liveDemoUrl
          ? out(`  Live: ${p.liveDemoUrl}`, p.liveDemoUrl)
          : out(
              `  Case study: ${siteConfig.siteUrl}/projects/${p.slug} (live demo coming soon)`,
            ),
        out(""),
      ]);
    case "services":
      return [
        out("Services I offer:"),
        ...services.map((s, i) => out(`  ${i + 1}. ${s.title}`)),
      ];
    case "resume":
      return [
        out("My one-page CV, built from verified portfolio information:"),
        out(`  Download: ${siteConfig.cvPath}`, siteConfig.cvPath),
      ];
    case "contact":
      return [
        out(`Email:    ${siteConfig.contact.email}`),
        out(`Phone:    ${siteConfig.contact.phone}`),
        out(`Location: ${siteConfig.contact.location}`),
        out("Fastest is the contact form below — scroll down a little."),
      ];
    case "socials":
      return SOCIAL_LABELS.map(([label, url]) =>
        url === "#"
          ? out(`  ${label}: link coming soon`)
          : out(`  ${label}: ${url}`, url),
      );
    case "whoami":
      return [
        out(`${siteConfig.name} — ${siteConfig.title}`),
        out(
          `Brand: ${siteConfig.brand} · Status: ${currentAvailability.label}`,
        ),
      ];
    case "clear":
      return [];
  }
}

const COMMAND_DESCRIPTIONS: Record<Command, string> = {
  help: "Show this help",
  about: "Who is Muntasir?",
  skills: "Technical skills & tools",
  projects: "Verified projects + live links",
  services: "Services on offer",
  resume: "Download my CV (PDF)",
  contact: "Contact information",
  socials: "Social profiles",
  clear: "Clear the terminal",
  whoami: "Developer identity",
};

const QUICK_COMMANDS: Command[] = [
  "help",
  "skills",
  "projects",
  "resume",
  "clear",
];

export function TerminalSection() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const startedRef = useRef(false);
  const inView = useInView(sectionRef, { once: true, margin: "-120px" });

  // Typed welcome sequence, started when the terminal scrolls into view.
  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    const timers = WELCOME_LINES.map((line, i) =>
      window.setTimeout(
        () => {
          setLines((prev) =>
            prev.some((l) => l.id === line.id) ? prev : [...prev, line],
          );
        },
        350 + i * 420,
      ),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView]);

  // Keep the latest output visible.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function execute(raw: string) {
    // Sanitize: single line, capped length, first token only.
    const cleaned = raw
      .replace(/[^\x20-\x7E]/g, "")
      .trim()
      .slice(0, 80);
    const [head = ""] = cleaned.split(/\s+/);
    const cmd = head.toLowerCase();

    setLines((prev) => [
      ...prev,
      { id: Math.random(), kind: "in", text: cleaned },
    ]);
    if (cleaned) setHistory((h) => [cleaned, ...h].slice(0, 50));
    setHistoryIndex(null);

    if (!cleaned) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if ((COMMANDS as readonly string[]).includes(cmd)) {
      setLines((prev) => [...prev, ...runAllowlisted(cmd as Command)]);
    } else {
      setLines((prev) => [
        ...prev,
        {
          id: Math.random(),
          kind: "sys",
          text: `zsh: command not found: ${cmd} — this terminal runs a safe allowlist only. Type 'help' to see what's available.`,
        },
      ]);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    execute(value);
    setValue("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab") {
      event.preventDefault();
      const current = value.trim().toLowerCase();
      if (!current) return;
      const match = COMMANDS.find((c) => c.startsWith(current));
      if (match) setValue(match);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next =
        historyIndex === null
          ? 0
          : Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setValue(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const next = historyIndex - 1;
      setHistoryIndex(next < 0 ? null : next);
      setValue(next < 0 ? "" : history[next]);
    }
  }

  function focusInput() {
    if (window.getSelection()?.toString()) return; // don't steal an active text selection
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <section
      id="terminal"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-brand-300/20 blur-[120px] dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Developer Terminal"
          title="Try the"
          highlight="terminal"
          description="A safe, interactive slice of my world. Run a few commands — it only knows the allowlist below, and everything it prints is real portfolio data."
        />

        <Reveal from="scale" className="mt-14">
          <motion.div
            initial={false}
            className="overflow-hidden rounded-[1.6rem] border border-stone-800 bg-[#0b0f14] shadow-soft ring-1 ring-black/40"
          >
            {/* Window chrome */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-5 py-3.5">
              <span className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </span>
              <p className="font-mono text-xs text-stone-400 sm:text-sm">
                visitor@muntasircodes<span className="text-brand-400">:~</span>
              </p>
              <span className="ml-auto hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.65rem] tracking-wide text-emerald-300 uppercase sm:inline-block">
                allowlist · safe
              </span>
            </div>

            {/* Output + input */}
            <div
              ref={scrollRef}
              onClick={focusInput}
              role="log"
              aria-label="Terminal output"
              aria-live="polite"
              className="h-[24rem] cursor-text overflow-y-auto scroll-smooth px-5 py-5 font-mono text-[0.83rem] leading-relaxed sm:text-sm dark:text-stone-200"
            >
              {lines.map((line) =>
                line.kind === "in" ? (
                  <p key={line.id} className="whitespace-pre-wrap break-words">
                    <span className="text-brand-400">
                      visitor@muntasircodes
                    </span>
                    <span className="text-stone-500">:~$ </span>
                    <span className="text-white">{line.text}</span>
                  </p>
                ) : line.href ? (
                  <p
                    key={line.id}
                    className="whitespace-pre-wrap break-words text-stone-300"
                  >
                    {"  "}
                    <a
                      href={line.href}
                      {...(line.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {
                            download:
                              line.href === siteConfig.cvPath ? "" : undefined,
                          })}
                      className="text-brand-300 underline decoration-dotted underline-offset-4 transition-colors hover:text-brand-200"
                    >
                      {line.text.trim()}
                    </a>
                  </p>
                ) : (
                  <p
                    key={line.id}
                    className={
                      "whitespace-pre-wrap break-words " +
                      (line.kind === "sys"
                        ? "text-stone-500"
                        : "text-stone-300")
                    }
                  >
                    {line.text || "\u00A0"}
                  </p>
                ),
              )}

              <form
                onSubmit={onSubmit}
                className="flex items-center"
                aria-label="Terminal input"
              >
                <label htmlFor="terminal-input" className="sr-only">
                  Type a command — try help, skills, projects, or contact
                </label>
                <span aria-hidden="true" className="shrink-0 text-brand-400">
                  visitor@muntasircodes
                  <span className="text-stone-500">:~$&nbsp;</span>
                </span>
                <input
                  id="terminal-input"
                  ref={inputRef}
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="type 'help'…"
                  aria-describedby="terminal-hint"
                  className="min-w-0 flex-1 bg-transparent text-base text-white caret-orange-400 outline-none placeholder:text-stone-600"
                />
                {value === "" && (
                  <span
                    aria-hidden="true"
                    className="animate-pulse text-brand-400"
                  >
                    ▌
                  </span>
                )}
              </form>
            </div>
          </motion.div>
        </Reveal>

        {/* Quick command chips (mobile-friendly) */}
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  execute(cmd);
                  inputRef.current?.focus({ preventScroll: true });
                }}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 font-mono text-sm text-stone-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700 hover:shadow-glow dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-brand-500/60 dark:hover:text-brand-300"
                aria-label={`Run terminal command: ${cmd}`}
              >
                {cmd}
              </button>
            ))}
          </div>
          <p
            id="terminal-hint"
            className="mt-4 text-center font-mono text-xs text-stone-400 dark:text-stone-500"
          >
            ↑/↓ history · Tab to autocomplete · nothing you type here ever
            leaves this page
          </p>
        </Reveal>
      </div>
    </section>
  );
}
