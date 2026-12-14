# Jafar Uddin Dipu | Full Stack Developer

My personal portfolio. A single page built with Next.js 16 (App Router, Cache Components),
React 19, Tailwind CSS 4, and Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run typecheck
npm run lint
```

Set the live URL once the site has a domain (used for metadata, sitemap, and robots):

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Where the content lives

- `PROFILE.md` is the source of truth for every fact about me.
- `src/data/profile.ts` holds all site text. Edit this file, not the components.
- Items marked `TODO` or `[CONFIRM]` in `profile.ts` are hidden on the site until they are filled in
  or their flag is switched on (phone, city, client names, social links, resume, photo, screenshots).

## How it is built

- **Server first.** Every section is a Server Component and the page is prerendered as static HTML.
  Dates (footer year, time in current role) come from a `"use cache"` function that refreshes daily.
- **Small client islands** only where the browser is needed: navbar, code window typing,
  count up stats, other work filter, timeline line, footer terminal, live clock, scroll progress.
  The client components get only the strings they need as props, so the profile data is not
  shipped as JavaScript.
- **Cheap animations.** Entrance, scroll reveal, marquee, aurora, and the project illustrations are
  CSS. One shared IntersectionObserver drives reveals and pauses loops that are off screen.
  Motion is lazy loaded and only used for layout animations and scroll linked effects.
  Everything respects `prefers-reduced-motion`.
- **Icons.** Brand logos come from `simple-icons` and are served once as `/sprite.svg`
  (generated at build time), then referenced with `<use>`.
- **SEO.** Metadata, Open Graph image (generated), JSON-LD `Person` data, sitemap, robots, and manifest.

## Project structure

```
src/
  app/                 layout, page, metadata files, sprite route
  components/
    sections/          hero, about, experience, skills, projects, contact
    projects/          featured case study card, illustrations, other work grid
    footer/            footer, interactive terminal, live clock
    layout/            navbar
    ui/                tech chips, section heading, code window, count up, copy email
    effects/           reveal observer, spotlight, scroll progress, motion provider
  data/profile.ts      all content
  lib/                 tech icon registry, dates, helpers
```
