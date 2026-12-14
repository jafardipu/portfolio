import { cacheLife } from "next/cache";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Today's date, read once per cache window.
 * Under Cache Components the current time must live inside "use cache",
 * so the page stays static and refreshes once a day.
 */
export async function getToday() {
  "use cache";
  cacheLife("days");
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

function parse(value: string) {
  const [y, m] = value.split("-").map(Number);
  return { year: y, month: m ?? 1 };
}

/** "Aug 2025" for "2025-08", "2023" for "2023". */
export function formatMonth(value: string) {
  const { year, month } = parse(value);
  return value.includes("-") ? `${MONTHS[month - 1]} ${year}` : String(year);
}

/** "1 yr 4 mos" between a "YYYY-MM" start and today (inclusive of the start month). */
export function durationSince(
  start: string,
  today: { year: number; month: number },
) {
  const s = parse(start);
  const total = (today.year - s.year) * 12 + (today.month - s.month) + 1;
  if (total <= 0) return "";
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}
