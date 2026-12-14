"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-muted transition hover:border-line-strong hover:text-fg"
    >
      <span className="relative grid size-4 place-items-center">
        <Copy
          aria-hidden
          className={`absolute size-4 transition-all duration-300 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
        />
        <Check
          aria-hidden
          className={`absolute size-4 text-accent transition-all duration-300 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        />
      </span>
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
