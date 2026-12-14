"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => Math.floor(Date.now() / 1000);
// The server never reads the clock, so the page can stay fully static.
const getServerSnapshot = () => 0;

const formatters = new Map<string, Intl.DateTimeFormat>();
function formatter(timeZone: string) {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    formatters.set(timeZone, f);
  }
  return f;
}

export function LiveClock({ timeZone }: { timeZone: string }) {
  const seconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <time className="tabular-nums" aria-label="Local time">
      {seconds ? formatter(timeZone).format(seconds * 1000) : "--:--:--"}
    </time>
  );
}
