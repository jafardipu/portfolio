import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-dvh place-items-center overflow-hidden px-6">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-60" />
      <div className="text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-fg md:text-6xl">
          This page is not live.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The link may be old, or the page never existed.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Back home
        </Link>
      </div>
    </main>
  );
}
