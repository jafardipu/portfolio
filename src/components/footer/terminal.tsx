"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export type TerminalInfo = {
  name: string;
  oneLine: string;
  shortBio: string;
  email: string;
  hire: string;
  stack: string[];
  projects: string[];
  sections: { id: string; label: string }[];
  notes: string[];
  timeZone: string;
  timeLabel: string;
};

type Line = { kind: "in" | "out" | "err" | "sys"; text: string; href?: string };

const COMMANDS = [
  ["help", "list commands"],
  ["whoami", "who I am"],
  ["about", "a short bio"],
  ["stack", "what I build with"],
  ["projects", "featured work"],
  ["ls", "list sections"],
  ["cd <section>", "jump to a section"],
  ["contact", "how to reach me"],
  ["hire", "am I available?"],
  ["date", "my local time"],
  ["clear", "clear the screen"],
] as const;

const NAMES = [...COMMANDS.map(([c]) => c.split(" ")[0]!), "email", "github", "echo", "sudo", "exit"];

const PROMPT = "dipu@portfolio:~$";

export function FooterTerminal({ info }: { info: TerminalInfo }) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "sys", text: "Welcome. This terminal works. Type help and press Enter." },
    { kind: "sys", text: "Try: whoami, stack, projects, cd skills, hire" },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  function respond(input: string): Line[] | "clear" {
    const [raw = "", ...args] = input.split(/\s+/);
    const cmd = raw.toLowerCase();
    const out = (text: string, href?: string): Line => ({ kind: "out", text, href });

    switch (cmd) {
      case "":
        return [];
      case "help":
        return COMMANDS.map(([c, d]) => out(`${c.padEnd(14)} ${d}`));
      case "whoami":
        return [out(`${info.name}. ${info.oneLine}`)];
      case "about":
        return [out(info.shortBio)];
      case "stack":
      case "skills":
        return info.stack.map((s) => out(s));
      case "projects":
        return [...info.projects.map((p) => out(p)), out("Run: cd projects")];
      case "ls":
        return [out(info.sections.map((s) => s.id).join("   "))];
      case "cd": {
        const target = (args[0] ?? "").replace(/^#/, "").toLowerCase();
        if (!target || target === "~" || target === "/") {
          document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
          return [out("Back to the top.")];
        }
        const section = info.sections.find((s) => s.id === target || s.label.toLowerCase() === target);
        if (!section) return [{ kind: "err", text: `cd: no such section: ${target}. Try ls.` }];
        document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
        return [out(`Jumping to ${section.label}.`)];
      }
      case "contact":
      case "email":
        return [out(`Email: ${info.email}`, `mailto:${info.email}`), ...info.notes.map((n) => out(n))];
      case "github":
        return info.notes.length ? info.notes.map((n) => out(n)) : [out("No GitHub link yet.")];
      case "hire":
        return [out(info.hire), out("Type contact to get my email.")];
      case "date": {
        const time = new Intl.DateTimeFormat("en-GB", {
          timeZone: info.timeZone,
          dateStyle: "full",
          timeStyle: "short",
        }).format(new Date());
        return [out(`${time} (${info.timeLabel})`)];
      }
      case "echo":
        return [out(args.join(" "))];
      case "sudo":
        return [{ kind: "err", text: "Permission denied. You can still email me though." }];
      case "exit":
        return [out("Nice try. The tab stays open.")];
      case "clear":
        return "clear";
      default:
        return [{ kind: "err", text: `command not found: ${raw}. Type help.` }];
    }
  }

  function submit() {
    const input = value.trim();
    const result = respond(input);
    setValue("");
    setCursor(-1);
    if (input) setHistory((h) => [...h.filter((x) => x !== input), input].slice(-30));
    if (result === "clear") {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, { kind: "in" as const, text: input }, ...result].slice(-80));
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next] ?? "");
      }
    } else if (event.key === "Tab") {
      const [word = "", arg] = value.split(" ");
      const pool = arg !== undefined && word === "cd" ? info.sections.map((s) => s.id) : NAMES;
      const needle = arg !== undefined && word === "cd" ? arg : word;
      const match = pool.find((name) => name.startsWith(needle.toLowerCase()) && name !== needle);
      if (match && needle) {
        event.preventDefault();
        setValue(arg !== undefined && word === "cd" ? `cd ${match}` : match);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  }

  return (
    <div
      data-spotlight
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#070a12] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-white/[0.02] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
        </div>
        <p className="flex-1 text-center font-mono text-xs text-subtle">{PROMPT.replace("$", "")} zsh</p>
        <span className="font-mono text-[10px] text-subtle" aria-hidden>
          ⌃L clear
        </span>
      </div>

      <div
        ref={bodyRef}
        onClick={() => inputRef.current?.focus()}
        className="h-64 flex-1 cursor-text overflow-y-auto p-4 font-mono text-[12.5px] leading-6"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((line, index) => (
            <div key={index} className="break-words whitespace-pre-wrap">
              {line.kind === "in" ? (
                <>
                  <span className="text-accent">{PROMPT}</span> <span className="text-fg">{line.text}</span>
                </>
              ) : line.href ? (
                <a href={line.href} className="text-sky-300 underline decoration-sky-300/30 underline-offset-4 hover:decoration-sky-300">
                  {line.text}
                </a>
              ) : (
                <span
                  className={cn(
                    line.kind === "err" && "text-rose",
                    line.kind === "sys" && "text-subtle",
                    line.kind === "out" && "text-muted",
                  )}
                >
                  {line.text}
                </span>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="footer-terminal-input" className="shrink-0 text-accent">
            {PROMPT}
            <span className="sr-only"> Type a command, for example help</span>
          </label>
          <input
            ref={inputRef}
            id="footer-terminal-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="help"
            className="min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-subtle/50"
          />
        </form>
      </div>
    </div>
  );
}
