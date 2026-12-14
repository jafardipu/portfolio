import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, description, id, className }: Props) {
  return (
    <header className={cn("mb-12 max-w-2xl md:mb-16", className)}>
      <p data-reveal className="mb-4 flex items-center gap-3 font-mono text-xs tracking-wider text-accent uppercase">
        <span className="text-subtle">{index}</span>
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
        {eyebrow}
      </p>
      <h2
        id={id}
        data-reveal
        style={{ "--delay": "80ms" } as CSSProperties}
        className="font-display text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p
          data-reveal
          style={{ "--delay": "160ms" } as CSSProperties}
          className="mt-5 text-base leading-relaxed text-pretty text-muted md:text-lg"
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
