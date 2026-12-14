import {
  CheckCheck,
  CircleCheck,
  Cloud,
  FileText,
  Handshake,
  Paperclip,
  Sigma,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Illustrations for private client projects. They show how a feature works,
 * not real data. Swapped for screenshots once they are added in profile.ts.
 * Loops only run while on screen (data-inview + .loop).
 */

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      data-inview
      aria-hidden
      className="relative overflow-hidden rounded-2xl border border-line bg-bg/80 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-white/[0.02] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 text-center font-mono text-[11px] text-subtle">
          {label}
        </div>
      </div>
      {children}
    </div>
  );
}

const step = (i: number) => ({ animationName: `flow-${i}` }) as CSSProperties;

function Bubble({ i, side, who, children }: { i: number; side: "left" | "right"; who: string; children: ReactNode }) {
  return (
    <div className={cn("loop flow-item flex items-end gap-2", side === "right" && "flex-row-reverse")} style={step(i)}>
      <span
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold",
          side === "left" ? "bg-sky-400/15 text-sky-300" : "bg-accent-2/15 text-accent-2",
        )}
      >
        {who}
      </span>
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug",
          side === "left"
            ? "rounded-bl-md border border-line bg-surface-2 text-fg"
            : "rounded-br-md bg-gradient-to-br from-accent/90 to-sky-300/90 text-bg",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function OfferCard({ i, round, label, tone }: { i: number; round: string; label: string; tone: "sent" | "counter" | "ok" }) {
  const toneClass = {
    sent: "border-sky-400/30 text-sky-300",
    counter: "border-accent-3/30 text-accent-3",
    ok: "border-emerald-400/40 text-emerald-300",
  }[tone];
  return (
    <div className="loop flow-item flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5" style={step(i)}>
      <span className="flex items-center gap-2 text-[13px] text-fg">
        <Handshake className="size-4 text-muted" />
        {label}
      </span>
      <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase", toneClass)}>{round}</span>
    </div>
  );
}

export function DealFlowVisual() {
  return (
    <Frame label="deal room · buyer and seller">
      <div className="space-y-2.5 p-4 sm:p-5">
        <Bubble i={0} side="left" who="B">
          Hi, is this property still available?
        </Bubble>
        <Bubble i={1} side="right" who="S">
          <span className="flex items-center gap-1.5">
            Yes. Happy to take offers.
            <CheckCheck className="size-3.5 opacity-70" />
          </span>
        </Bubble>
        <OfferCard i={2} round="Round 1" label="Offer sent" tone="sent" />
        <OfferCard i={3} round="Round 2" label="Counter offer" tone="counter" />
        <OfferCard i={4} round="Accepted" label="Offer accepted" tone="ok" />
        <div className="loop flow-item flex items-center gap-2 px-1 font-mono text-[11px] text-subtle" style={step(5)}>
          <FileText className="size-3.5 text-rose" />
          Agreement PDF filled from the template
          <Paperclip className="ml-auto size-3.5" />
        </div>
        <div className="loop flow-item rounded-xl border border-emerald-400/25 bg-emerald-400/[0.05] p-3" style={step(6)}>
          <div className="flex items-center justify-between text-[12px] text-muted">
            <span>Signature</span>
            <span className="flex items-center gap-1.5 text-emerald-300">
              <Cloud className="size-3.5" />
              Stored on S3
            </span>
          </div>
          <svg viewBox="0 0 220 44" className="mt-1 h-10 w-full">
            <path
              pathLength={1}
              className="loop signature-path"
              d="M6 30c10-14 18-20 22-12s-6 18 2 14 14-24 22-20-4 22 4 18 12-16 20-14 2 14 10 12 14-12 22-10 6 10 14 8 18-8 30-6"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="4" y1="40" x2="216" y2="40" stroke="rgb(255 255 255 / 0.12)" strokeDasharray="3 4" />
          </svg>
        </div>
      </div>
    </Frame>
  );
}

const BARS = [38, 62, 48, 80, 56, 92, 70];

export function ReportVisual() {
  return (
    <Frame label="report.pdf · generated">
      <div className="relative p-4 sm:p-5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-accent/15 to-transparent loop scan-line" />

        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="h-3 w-40 rounded bg-white/15" />
            <div className="h-2 w-28 rounded bg-white/[0.07]" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 font-mono text-[10px] text-accent-2">
            <Sigma className="size-3" />
            client formulas
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4">
          <div className="rounded-xl border border-line bg-surface p-3">
            <div className="flex h-32 items-end gap-2">
              {BARS.map((height, i) => (
                <div
                  key={i}
                  className="loop bar flex-1 rounded-t-md bg-gradient-to-t from-accent/30 to-accent"
                  style={{ height: `${height}%`, "--i": i } as CSSProperties}
                />
              ))}
            </div>
            <div className="mt-2 h-px bg-line" />
          </div>
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-line bg-surface p-3">
            <div className="loop pie relative size-24 rounded-full">
              <div className="absolute inset-[22%] rounded-full bg-bg" />
            </div>
            <div className="space-y-1">
              {["bg-accent", "bg-accent-2", "bg-accent-3"].map((c) => (
                <div key={c} className="flex items-center gap-1.5">
                  <span className={cn("size-2 rounded-sm", c)} />
                  <span className="h-1.5 w-10 rounded bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded bg-white/[0.07]" />
          <div className="h-2 w-11/12 rounded bg-white/[0.07]" />
          <div className="h-2 w-3/4 rounded bg-white/[0.07]" />
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.05] px-3 py-2 text-[12px] text-emerald-300">
          <CircleCheck className="size-4" />
          Template filled with the calculated results
        </div>
      </div>
    </Frame>
  );
}
