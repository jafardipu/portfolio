import { getTech, readableBrandColor, type TechId } from "@/lib/tech";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

export function TechIcon({ id, className }: { id: TechId; className?: string }) {
  const def = getTech(id);
  if (def.si) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn("size-4 shrink-0 fill-current", className)}
      >
        <use href={`/sprite.svg#${id}`} />
      </svg>
    );
  }
  const Icon = def.lucide!;
  return <Icon aria-hidden className={cn("size-4 shrink-0", className)} strokeWidth={1.8} />;
}

function brandColor(id: TechId) {
  const def = getTech(id);
  return def.si ? readableBrandColor(def.si.hex) : (def.color ?? "var(--color-accent)");
}

type ChipProps = {
  id: TechId;
  label?: string;
  size?: "sm" | "md";
  /** Show the brand color all the time instead of only on hover. */
  colored?: boolean;
  className?: string;
};

/** A tech name with its logo. Logos are grey and take their brand color on hover. */
export function TechChip({ id, label, size = "sm", colored, className }: ChipProps) {
  const def = getTech(id);
  return (
    <span
      style={{ "--brand": brandColor(id) } as CSSProperties}
      className={cn(
        "group/chip inline-flex items-center gap-2 rounded-full border border-line bg-surface text-muted transition-colors duration-300",
        "hover:border-[color-mix(in_oklab,var(--brand)_45%,transparent)] hover:text-fg",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-sm",
        className,
      )}
    >
      <TechIcon
        id={id}
        className={cn(
          "transition-colors duration-300 group-hover/chip:text-[var(--brand)]",
          colored && "text-[var(--brand)]",
          size === "sm" ? "size-3.5" : "size-4",
        )}
      />
      {label ?? def.label}
    </span>
  );
}

export function TechList({ ids, className }: { ids: TechId[]; className?: string }) {
  if (!ids.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {ids.map((id) => (
        <li key={id}>
          <TechChip id={id} />
        </li>
      ))}
    </ul>
  );
}
