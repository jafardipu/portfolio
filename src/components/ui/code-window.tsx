"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Token kinds: c comment, k keyword, v variable, p property, s string, b boolean, x punctuation, o success, $ prompt, f command. */
export type TokenKind = "c" | "k" | "v" | "p" | "s" | "b" | "x" | "o" | "$" | "f";
export type Token = [TokenKind, string];
export type CodeFile = { name: string; lang: string; lines: Token[][] };

const COLORS: Record<TokenKind, string> = {
  c: "text-subtle italic",
  k: "text-accent-2",
  v: "text-sky-300",
  p: "text-accent",
  s: "text-amber-200",
  b: "text-rose-300",
  x: "text-muted",
  o: "text-emerald-400",
  $: "text-accent",
  f: "text-fg",
};

const TYPE_SPEED_MS = 22;
const AUTO_ADVANCE_MS = 4200;

function totalChars(file: CodeFile) {
  return file.lines.reduce(
    (sum, line) => sum + line.reduce((acc, [, text]) => acc + text.length, 0) + 1,
    0,
  );
}

type Piece = { kind: TokenKind; shown: string; rest: string };

/** Splits each token into the typed part and the not yet typed part, and finds the caret. */
function layout(file: CodeFile, typed: number) {
  let budget = typed;
  let caretLine = -1;
  let caretCol = 0;
  const lines: Piece[][] = [];

  file.lines.forEach((line, lineIndex) => {
    let col = 0;
    const pieces: Piece[] = [];
    for (const [kind, text] of line) {
      const count = Math.max(0, Math.min(text.length, budget));
      budget -= text.length;
      pieces.push({ kind, shown: text.slice(0, count), rest: text.slice(count) });
      if (budget <= 0 && caretLine === -1) {
        caretLine = lineIndex;
        caretCol = col + count;
      }
      col += text.length;
    }
    budget -= 1; // the newline
    if (budget < 0 && caretLine === -1) {
      caretLine = lineIndex;
      caretCol = col;
    }
    lines.push(pieces);
  });

  if (caretLine === -1) {
    caretLine = Math.max(0, file.lines.length - 1);
    caretCol = (file.lines.at(-1) ?? []).reduce((a, [, t]) => a + t.length, 0);
  }
  return { lines, caretLine, caretCol };
}

export function CodeWindow({ files, badge }: { files: CodeFile[]; badge?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const file = files[active]!;
  const total = useMemo(() => totalChars(file), [file]);
  const done = typed >= total;

  // Pause everything while the window is off screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Type the active file.
  useEffect(() => {
    if (!visible || done) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setInterval(
      () => setTyped((value) => (reduced ? total : Math.min(total, value + 2))),
      TYPE_SPEED_MS,
    );
    return () => window.clearInterval(id);
  }, [visible, done, total, run, active]);

  // Move to the next file after a pause, until someone clicks a tab.
  useEffect(() => {
    if (!autoplay || !visible || !done || files.length < 2) return;
    const id = window.setTimeout(() => {
      setActive((value) => (value + 1) % files.length);
      setTyped(0);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, visible, done, files.length]);

  function select(index: number) {
    setAutoplay(false);
    setActive(index);
    setTyped(0);
  }

  function replay() {
    setTyped(0);
    setRun((value) => value + 1);
  }

  const view = layout(file, typed);

  return (
    <div
      ref={rootRef}
      data-spotlight
      className="beam relative overflow-hidden rounded-2xl border border-line bg-bg-elev/80 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.02)] backdrop-blur-xl"
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-line bg-white/[0.02] px-4 py-3 sm:pl-7">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-3 rounded-full bg-[#ff5f57]/90" />
          <span className="size-3 rounded-full bg-[#febc2e]/90" />
          <span className="size-3 rounded-full bg-[#28c840]/90" />
        </div>
        <div role="tablist" aria-label="Code samples" className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {files.map((f, index) => (
            <button
              key={f.name}
              type="button"
              role="tab"
              id={`code-tab-${index}`}
              aria-selected={index === active}
              aria-controls="code-panel"
              onClick={() => select(index)}
              className={cn(
                "relative shrink-0 rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                index === active ? "bg-white/[0.07] text-fg" : "text-subtle hover:text-muted",
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={replay}
          aria-label="Replay typing"
          className="grid size-7 place-items-center rounded-md text-subtle transition hover:bg-white/[0.06] hover:text-fg"
        >
          <RotateCcw aria-hidden className="size-3.5" />
        </button>
      </div>

      {/* Code */}
      <div
        id="code-panel"
        role="tabpanel"
        aria-labelledby={`code-tab-${active}`}
        className="relative flex overflow-x-auto py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]"
      >
        <div aria-hidden className="select-none px-4 text-right text-subtle/60">
          {file.lines.map((_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </div>
        <pre className="min-w-0 flex-1 pr-6 whitespace-pre">
          {view.lines.map((pieces, index) => (
            <div key={`${active}-${index}`} className="relative">
              {pieces.map((piece, pieceIndex) => (
                <span key={pieceIndex}>
                  <span className={COLORS[piece.kind]}>{piece.shown}</span>
                  {piece.rest ? <span className="text-transparent">{piece.rest}</span> : null}
                </span>
              ))}
              {index === view.caretLine ? (
                <span
                  aria-hidden
                  className="absolute top-1 h-4 w-[7px] animate-blink bg-accent"
                  style={{ left: `${view.caretCol}ch` }}
                />
              ) : null}
              {pieces.length === 0 ? " " : null}
            </div>
          ))}
        </pre>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-line bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-subtle">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
          {file.lang}
        </span>
        <span aria-hidden>
          Ln {view.caretLine + 1}, Col {view.caretCol + 1}
        </span>
      </div>

      {badge}
    </div>
  );
}
