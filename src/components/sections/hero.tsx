import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CodeWindow, type CodeFile, type Token } from "@/components/ui/code-window";
import { CountUp } from "@/components/ui/count-up";
import { TechChip, TechIcon } from "@/components/ui/tech-chip";
import { career, exploring, profile, skillGroups } from "@/data/profile";
import { getTech, type TechId } from "@/lib/tech";

const ROTATING = ["database", "API", "interface", "deployment"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Number of distinct tools in the skills list, rounded down to a multiple of 5. */
function toolCount() {
  const ids = new Set(skillGroups.flatMap((group) => group.items.map((item) => item.tech)));
  return Math.floor(ids.size / 5) * 5;
}

function str(value: string): Token[] {
  return [["s", `"${value}"`]];
}

function arr(values: string[]): Token[] {
  return [
    ["x", "["],
    ...values.flatMap((value, index): Token[] => [
      ["s", `"${value}"`],
      ...(index < values.length - 1 ? ([["x", ", "]] as Token[]) : []),
    ]),
    ["x", "]"],
  ];
}

function prop(key: string, value: Token[], comment?: string): Token[] {
  return [
    ["x", "  "],
    ["p", key],
    ["x", ": "],
    ...value,
    ["x", ","],
    ...(comment ? ([["c", ` // ${comment}`]] as Token[]) : []),
  ];
}

function buildFiles(): CodeFile[] {
  const whoami: Token[][] = [
    [["c", "// whoami"]],
    [["k", "const "], ["v", "dipu"], ["x", " = {"]],
    prop("name", str(profile.name)),
    prop("role", str(profile.role)),
    ...(profile.location.public ? [prop("based", str(profile.location.city))] : []),
    prop("stack", arr(["Next.js", "Node.js", "MongoDB"])),
    prop("ships", arr(["schema", "api", "ui", "deploy"])),
    prop("exploring", arr(["Three.js", "Ollama"])),
    prop("openToWork", [["b", String(profile.availability.open)]], "let's talk"),
    [["x", "};"]],
  ];

  const deploy: Token[][] = [
    [["c", "# idea → live, on my own server"]],
    [["$", "$ "], ["f", "npm run build"]],
    [["o", "✓ Compiled successfully"]],
    [["$", "$ "], ["f", "pm2 reload ecosystem.config.js"]],
    [["o", "✓ [PM2] Reload complete"]],
    [["$", "$ "], ["f", "sudo nginx -t "], ["x", "&& "], ["f", "sudo systemctl reload nginx"]],
    [["o", "✓ nginx: configuration test is successful"]],
    [],
    [["k", "→ "], ["v", "live"], ["x", "."]],
  ];

  const stack: Token[][] = [
    [["x", "{"]],
    [["x", "  "], ["p", '"frontend"'], ["x", ": "], ...arr(["Next.js", "React", "Tailwind CSS"]), ["x", ","]],
    [["x", "  "], ["p", '"backend"'], ["x", ": "], ...arr(["Node.js", "Express", "Socket.IO"]), ["x", ","]],
    [["x", "  "], ["p", '"database"'], ["x", ": "], ...arr(["MongoDB", "PostgreSQL"]), ["x", ","]],
    [["x", "  "], ["p", '"devops"'], ["x", ": "], ...arr(["Nginx", "PM2", "Docker", "AWS S3"]), ["x", ","]],
    [["x", "  "], ["p", '"ai"'], ["x", ": "], ...arr(["RAG", "Vector databases"]), ["x", ","]],
    [["x", "  "], ["p", '"exploring"'], ["x", ": "], ...arr(exploring.map((e) => getTech(e.tech).label))],
    [["x", "}"]],
  ];

  return [
    { name: "dipu.ts", lang: "TypeScript", lines: whoami },
    { name: "deploy.sh", lang: "Shell", lines: deploy },
    { name: "stack.json", lang: "JSON", lines: stack },
  ];
}

function Avatar() {
  return (
    <div className="absolute -top-9 -left-9 z-10 hidden sm:block" aria-hidden={!profile.photo}>
      <div className="relative size-14 animate-float rounded-2xl bg-gradient-to-br from-accent via-sky-400 to-accent-2 p-[2px] shadow-[0_12px_40px_-8px_rgb(96_165_250/0.5)]">
        {profile.photo ? (
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={56}
            height={56}
            priority
            className="size-full rounded-[14px] object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center rounded-[14px] bg-bg-elev font-display text-lg font-bold text-gradient">
            {profile.initials}
          </div>
        )}
      </div>
    </div>
  );
}

const FLOATING: { id: TechId; label: string; className: string; d: string }[] = [
  { id: "socketio", label: "Real time", className: "-top-5 right-12", d: "0s" },
  // Sits over the empty middle of the status bar, clear of the language and caret position.
  { id: "pdflib", label: "PDF + e-sign", className: "-bottom-5 left-[36%]", d: "-2s" },
  { id: "nginx", label: "Nginx + PM2", className: "-right-8 bottom-24", d: "-4s" },
];

/** The tools on most of my projects, shown under the buttons. */
const DAILY_STACK: TechId[] = ["nextjs", "react", "typescript", "nodejs", "mongodb"];

function stats() {
  return [
    { value: Number.parseInt(career.professionalYears), suffix: "+", label: "Years of professional work" },
    { value: Number.parseInt(career.codingYears), suffix: "", label: "Years since I started coding" },
    { value: toolCount(), suffix: "+", label: "Tools in my stack" },
  ];
}

export function Hero() {
  const nameWords = profile.name.split(" ");
  const wordOffsets = nameWords.map((_, i) =>
    nameWords.slice(0, i).reduce((sum, word) => sum + word.length, 0),
  );

  return (
    <section
      id="top"
      data-glow
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 md:pb-32"
    >
      {/* Background: blue light from the top, grid, aurora blobs, and a glow that follows the cursor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[46rem] bg-[radial-gradient(ellipse_55%_55%_at_50%_0%,rgb(37_99_235/0.22),transparent_70%)]" />
        <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
        <div className="absolute -top-48 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 animate-aurora rounded-full bg-accent-strong/20 blur-[120px] will-change-transform" />
        <div className="absolute top-24 -left-40 h-[30rem] w-[30rem] animate-aurora rounded-full bg-indigo-500/15 blur-[120px] will-change-transform [animation-delay:-6s]" />
        <div className="absolute top-60 -right-40 h-[32rem] w-[32rem] animate-aurora rounded-full bg-sky-500/10 blur-[120px] will-change-transform [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,30%),rgb(96_165_250/0.08),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="shell grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="min-w-0">
          {profile.availability.open ? (
            <a
              href="#contact"
              className="enter group mb-8 inline-flex items-center gap-3 rounded-full border border-line-strong bg-white/[0.03] py-1 pr-3.5 pl-1 text-sm text-muted backdrop-blur-md transition hover:border-accent/40 hover:text-fg"
              style={delay(0)}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/25 ring-inset">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                Available
              </span>
              {profile.availability.badge}
              <ArrowRight
                aria-hidden
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          ) : null}

          <h1
            id="hero-title"
            className="font-display text-[clamp(2.6rem,7.5vw,5.4rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-fg"
          >
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden>
              {nameWords.map((word, wordIndex) => (
                <span key={word} className="inline-block whitespace-nowrap">
                  {word.split("").map((char, charIndex) => {
                    const i = wordOffsets[wordIndex]! + charIndex;
                    return (
                      <span
                        key={i}
                        className={`letter ${wordIndex === nameWords.length - 1 ? "text-gradient animate-shimmer" : ""}`}
                        style={{ "--i": i } as CSSProperties}
                      >
                        {char}
                      </span>
                    );
                  })}
                  {wordIndex < nameWords.length - 1 ? <span className="inline-block w-[0.25em]" /> : null}
                </span>
              ))}
            </span>
          </h1>

          <p className="enter mt-6 flex flex-wrap items-baseline gap-x-2 font-display text-xl text-muted sm:text-2xl" style={delay(550)}>
            <span className="text-fg">{profile.role}.</span>
            <span className="sr-only">I handle the database, the API, the interface, and the deployment.</span>
            <span aria-hidden className="inline-flex items-baseline gap-2">
              I handle the
              <span className="relative inline-block h-[1.3em] overflow-hidden align-bottom">
                <span className="word-cycle flex flex-col">
                  {[...ROTATING, ROTATING[0]].map((word, index) => (
                    <span key={index} className="h-[1.3em] leading-[1.3em] font-medium text-accent">
                      {word}.
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </p>

          <p className="enter mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg" style={delay(700)}>
            {profile.shortBio}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={delay(850)}>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-accent-strong to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_40px_-10px_rgb(37_99_235/0.9)] transition hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_50px_-8px_rgb(37_99_235/1)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">View projects</span>
              <ArrowRight aria-hidden className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-6 py-3 text-sm font-semibold text-fg backdrop-blur-md transition hover:border-accent/50 hover:bg-accent/[0.06]"
            >
              Get in touch
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted transition hover:text-fg"
              >
                <FileText aria-hidden className="size-4" />
                Resume
              </a>
            ) : null}
          </div>

          <div className="enter mt-10 flex flex-wrap items-center gap-x-4 gap-y-3" style={delay(1000)}>
            <p id="hero-stack" className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-subtle uppercase">
              Daily stack
              <span aria-hidden className="h-px w-8 bg-gradient-to-r from-line-strong to-transparent" />
            </p>
            <ul aria-labelledby="hero-stack" className="flex flex-wrap gap-2">
              {DAILY_STACK.map((id) => (
                <li key={id}>
                  <TechChip id={id} colored />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="enter relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none" style={delay(400)}>
          <div className="relative">
            {/* Orbit rings behind the window, fading out toward the stats below */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden size-[46rem] -translate-x-1/2 -translate-y-1/2 [mask-image:linear-gradient(to_bottom,#000_35%,transparent_80%)] sm:block"
            >
              <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
              <div className="absolute inset-[5rem] animate-spin-slow rounded-full border border-dashed border-accent/25">
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgb(96_165_250/0.7)]" />
              </div>
            </div>
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-accent-strong/25 via-transparent to-accent-2/20 blur-2xl" aria-hidden />
            <CodeWindow files={buildFiles()} badge={null} />
            <Avatar />
            {FLOATING.map((chip) => (
              <div
                key={chip.id}
                aria-hidden
                className={`glass absolute hidden animate-float items-center gap-2 rounded-full px-3 py-1.5 text-xs text-fg shadow-lg xl:flex ${chip.className}`}
                style={{ animationDelay: chip.d }}
              >
                <TechIcon id={chip.id} className="size-3.5 text-accent" />
                {chip.label}
              </div>
            ))}
          </div>

          <dl className="glass mt-10 grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl">
            {stats().map((stat) => (
              <div key={stat.label} className="flex flex-col px-4 py-4 sm:px-6 sm:py-5">
                <dt className="order-2 mt-1 text-xs leading-snug text-subtle sm:text-[13px]">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold text-fg sm:text-4xl">
                  <CountUp value={stat.value} />
                  {stat.suffix ? <span className="text-accent">{stat.suffix}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="enter absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-subtle transition hover:text-fg md:flex"
        style={delay(1300)}
      >
        <span aria-hidden className="flex h-9 w-[22px] justify-center rounded-full border border-line-strong pt-2">
          <span className="scroll-dot block h-2 w-[3px] rounded-full bg-accent" />
        </span>
        <span aria-hidden className="font-mono text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
      </a>
    </section>
  );
}
