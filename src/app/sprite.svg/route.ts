import { tech } from "@/lib/tech";

/**
 * One SVG sprite with every brand logo, built from the tech registry and
 * prerendered at build time. Components reference it with <use href="/sprite.svg#id">,
 * so each logo is downloaded once and cached instead of being repeated in the HTML.
 */
export async function GET() {
  const symbols = Object.entries(tech)
    .map(([id, def]) =>
      "si" in def && def.si
        ? `<symbol id="${id}" viewBox="0 0 24 24"><path d="${def.si.path}"/></symbol>`
        : "",
    )
    .join("");

  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
