/**
 * Single source of truth for every piece of text on the site.
 * The facts come from PROFILE.md. Edit this file, not the components.
 *
 * Writing voice: plain English, first person, short sentences,
 * no hype words and no long dashes.
 *
 * Anything marked [CONFIRM] or TODO is hidden on the site until you fill it in
 * or flip its flag. Search this file for "TODO" and "[CONFIRM]" to find them.
 */

import type { TechId } from "@/lib/tech";

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const site = {
  title: "Jafar Uddin Dipu | Full Stack Developer",
  description:
    "I'm Jafar Uddin Dipu, a full stack developer. I build web apps with Next.js, React, TypeScript, Node.js, Express, and MongoDB, from the first idea to a live product.",
  // Live URL for metadata, sitemap, and link previews. Order: your own domain
  // (set NEXT_PUBLIC_SITE_URL once you connect one), then the Vercel production
  // domain (set by Vercel at build time), then localhost.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en_US",
  keywords: [
    "Jafar Uddin Dipu",
    "Full Stack Developer",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "MERN stack",
    "TypeScript",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Identity                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Jafar Uddin Dipu",
  nickname: "Dipu",
  initials: "JD",
  role: "Full Stack Developer",
  oneLine: "Full Stack Developer who turns ideas into live products.",
  tagline: "Turning ideas into powerful solutions.",
  shortBio:
    "I'm Jafar Uddin Dipu, a full stack developer. I build web apps with Next.js, React, TypeScript, Node.js, Express, and MongoDB. I like taking a project from the first idea all the way to a live product: the database, the API, the interface, and the deployment.",
  longBio: [
    "I'm a full stack developer with over 2 years of professional experience building web applications for real clients. I started coding about 4 years ago and have grown from learning the basics to owning whole products from idea to launch.",
    "Most of my work is with Next.js, React, TypeScript, Node.js, Express, and MongoDB. I design the database, build the API, create the interface, and deploy the app on my own server with Nginx and PM2. I have built real time chat with Socket.IO, offer and negotiation workflows, and a system that fills PDF templates with client data and adds digital signatures.",
    "I like hard problems. On one client project, nobody on the team had built a PDF report generator with formulas and charts. I took it on, worked it out step by step, and delivered it. I have also led a small team on a client project, so I'm comfortable working alone or with others.",
    "I also work with AI technologies, including RAG systems and vector databases, and I use AI tools every day for debugging and learning while always checking the output myself.",
  ],
  email: "dipujafarmr@gmail.com",
  // [CONFIRM] Phone stays hidden until you set public: true.
  phone: { display: "01613790366", href: "tel:+8801613790366", public: false },
  // [CONFIRM] City stays hidden until you set public: true.
  // The footer clock shows "GMT+6" instead of the city while this is false.
  location: {
    city: "Dhaka, Bangladesh",
    timeZone: "Asia/Dhaka",
    // Same clock as Dhaka (no daylight saving), without naming the city.
    utcZone: "Etc/GMT-6",
    utcLabel: "GMT+6",
    public: false,
  },
  spokenLanguages: ["Bengali", "English"],
  availability: {
    open: true,
    badge: "Open to full time roles",
    detail:
      "I'm looking for a full time role as a Full Stack Developer. Frontend and backend roles are welcome too.",
    growth: "I want to grow toward senior engineering and team leadership.",
    // [CONFIRM] Work mode and location preference (remote, on site, hybrid).
    workMode: "",
  },
  // TODO: add a profile photo, for example { src: "/images/dipu.jpg", alt: "Portrait of Jafar Uddin Dipu" }.
  // Put the file in /public/images. The site shows a monogram until then.
  photo: null as { src: string; alt: string } | null,
  // TODO: add your resume link (a PDF in /public or a Google Drive link).
  // The "Resume" buttons stay hidden while this is empty.
  resumeUrl: "",
};

/** Time zone sent to the browser for the live clock. Names the city only when location is public. */
export const clockTimeZone = profile.location.public
  ? profile.location.timeZone
  : profile.location.utcZone;

/* ------------------------------------------------------------------ */
/* Links                                                               */
/* ------------------------------------------------------------------ */

export type SocialId =
  | "linkedin"
  | "github"
  | "gitlab"
  | "facebook"
  | "discord"
  | "portfolio";

export type Social = {
  id: SocialId;
  label: string;
  href: string;
  handle?: string;
  /** Shown instead of a link, for accounts that are not available right now. */
  note?: string;
};

/** Links with an empty href are hidden. Fill them in when you have them. */
export const socials: Social[] = [
  { id: "linkedin", label: "LinkedIn", href: "" }, // TODO
  { id: "gitlab", label: "GitLab", href: "" }, // TODO
  { id: "facebook", label: "Facebook", href: "" }, // TODO
  { id: "discord", label: "Discord", href: "" }, // TODO
  // GitHub (dipujafar) was suspended on November 2, 2026 and is being restored.
  // Do not add the href until the account is back. Until then the site shows the note, not a link.
  {
    id: "github",
    label: "GitHub",
    href: "",
    handle: "dipujafar",
    note: "Temporarily under review",
  },
];

export const visibleSocials = socials.filter((s) => s.href);

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

/* ------------------------------------------------------------------ */
/* Strengths                                                           */
/* ------------------------------------------------------------------ */

export const strengths = [
  {
    icon: "rocket",
    title: "Idea to live product",
    text: "I take a project from the first idea to a live product, including deployment.",
  },
  {
    icon: "lightbulb",
    title: "Hard problems",
    text: "I own hard problems and learn fast under pressure.",
  },
  {
    icon: "gauge",
    title: "Clean and fast",
    text: "I care about clean code, responsive design, and performance: server rendering, image and font optimization.",
  },
  {
    icon: "message",
    title: "Clear communication",
    text: "I communicate clearly with clients, designers, and other developers.",
  },
  {
    icon: "users",
    title: "Team lead",
    text: "I have led a small team on a client project: code reviews, task breakdown, helping teammates, and meeting deadlines.",
  },
  {
    icon: "bot",
    title: "AI, checked by me",
    text: "I read, test, and adjust AI generated code instead of trusting it blindly.",
  },
] as const;

export type StrengthIcon = (typeof strengths)[number]["icon"];

/* ------------------------------------------------------------------ */
/* Experience and journey                                              */
/* ------------------------------------------------------------------ */

export type JourneyItem = {
  kind: "work" | "education" | "milestone";
  title: string;
  org: string;
  location?: string;
  /** "YYYY-MM" or "YYYY". */
  start?: string;
  /** "YYYY-MM", "YYYY", or null for present. */
  end?: string | null;
  /** Free text used when there are no exact dates. */
  when?: string;
  current?: boolean;
  summary: string;
  bullets?: string[];
  tech?: TechId[];
};

export const career = {
  // [CONFIRM] exact start date. Shown as "2+ years" so it stays true either way.
  professionalYears: "2+",
  codingYears: "4",
};

export const journey: JourneyItem[] = [
  {
    kind: "work",
    title: "Frontend Developer",
    // [CONFIRM] company spelling. The CV says "SpearkTech Agency".
    org: "SpeakTech Agency",
    location: "Mohakhali, Dhaka",
    start: "2025-08",
    end: null,
    current: true,
    summary:
      "My title is frontend, but in practice I also work on the backend and own full products end to end.",
    bullets: [
      "Build responsive MERN stack applications.",
      "Integrate RESTful APIs.",
      "Work with the team and assist project leadership to deliver scalable solutions.",
    ],
    tech: ["mongodb", "express", "react", "nodejs"],
  },
  // TODO: add earlier roles or freelance work here. PROFILE.md says
  // 2 years 3 months of professional experience in total.
  {
    kind: "education",
    title: "B.Sc. in Computer Science and Engineering",
    org: "Canadian University of Bangladesh",
    location: "Badda, Dhaka",
    start: "2023",
    end: "2026",
    summary:
      "My computer science degree. My C and C++ skills come from this coursework.",
  },
  {
    kind: "milestone",
    title: "Started coding",
    org: "Self-started",
    when: "About 4 years ago",
    summary:
      "I started on my own and grew from learning the basics to owning whole products from idea to launch.",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillLevel =
  | "advanced"
  | "strong"
  | "intermediate"
  | "working"
  | "basic"
  | "academic";

export type Skill = {
  tech: TechId;
  /** Overrides the default tech label when a longer name reads better. */
  label?: string;
  /** Kept for reference. The design does not show levels. */
  level?: SkillLevel;
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Server rendered, responsive interfaces with forms and dashboards.",
    items: [
      { tech: "nextjs", label: "Next.js (App Router, SSR)", level: "advanced" },
      { tech: "react", level: "advanced" },
      { tech: "tailwind", level: "advanced" },
      { tech: "redux", label: "Redux Toolkit and RTK Query", level: "advanced" },
      { tech: "rhf", level: "advanced" },
      { tech: "zod", level: "advanced" },
      { tech: "shadcn", level: "strong" },
      { tech: "antd", level: "strong" },
      { tech: "recharts", level: "strong" },
      { tech: "googlemaps", label: "Google Maps API", level: "intermediate" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs, auth, real time features, and PDF generation.",
    items: [
      { tech: "nodejs", level: "advanced" },
      { tech: "express", label: "Express.js", level: "advanced" },
      { tech: "rest", label: "REST API design", level: "advanced" },
      { tech: "jwt", label: "JWT auth", level: "advanced" },
      { tech: "socketio", level: "intermediate" },
      { tech: "pdflib", label: "pdf-lib and e-signatures", level: "intermediate" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Schema design and aggregations.",
    items: [
      { tech: "mongodb", level: "advanced" },
      { tech: "mongoose", level: "advanced" },
      { tech: "postgresql", level: "intermediate" },
      { tech: "prisma", level: "intermediate" },
    ],
  },
  {
    id: "devops",
    title: "DevOps and deployment",
    blurb: "I set up and run the servers myself.",
    items: [
      { tech: "ubuntu", label: "Linux (Ubuntu)" },
      { tech: "nginx" },
      { tech: "pm2", label: "PM2 (process and cluster)" },
      { tech: "docker" },
      { tech: "cicd" },
      { tech: "awss3" },
      { tech: "dns", label: "Domains and DNS" },
    ],
  },
  {
    id: "ai",
    title: "AI",
    blurb: "RAG systems, and AI tools I always double check.",
    items: [
      { tech: "rag" },
      { tech: "vectordb" },
      { tech: "claude", label: "AI assisted development" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    blurb: "Plus data structures and algorithms.",
    items: [
      { tech: "javascript", level: "advanced" },
      { tech: "typescript", level: "advanced" },
      { tech: "html", level: "advanced" },
      { tech: "css", level: "advanced" },
      { tech: "sql", level: "working" },
      { tech: "cpp", level: "academic" },
      { tech: "dsa" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    blurb: "What I use every day.",
    items: [
      { tech: "git" },
      { tech: "github" },
      { tech: "postman" },
      { tech: "vscode" },
      { tech: "figma" },
    ],
  },
];

/** Interests only. Never shown as expert skills. */
export const exploring: { tech: TechId; label: string }[] = [
  { tech: "threejs", label: "Three.js and React Three Fiber" },
  { tech: "ollama", label: "Local AI with Ollama" },
];

/** Logos for the moving strip in the skills section. */
export const marqueeTech: TechId[][] = [
  ["nextjs", "react", "typescript", "tailwind", "redux", "zod", "shadcn", "antd", "figma", "javascript"],
  ["nodejs", "express", "mongodb", "postgresql", "prisma", "socketio", "nginx", "pm2", "docker", "ubuntu"],
];

/* ------------------------------------------------------------------ */
/* Featured projects                                                   */
/* ------------------------------------------------------------------ */

export type FeaturedProject = {
  slug: string;
  /** Real client name. Only shown when showClientName is true. */
  clientName: string;
  /** [CONFIRM] Set to true once the client allows their name to be public. */
  showClientName: boolean;
  /** Generic title used while the client name is hidden. */
  codename: string;
  type: string;
  summary: string;
  role: string;
  highlights: string[];
  features: string[];
  tech: TechId[];
  deployment: TechId[];
  challenges: { problem: string; solution: string }[];
  outcome: string;
  visual: "deal-flow" | "report";
  // TODO: add screenshots. An empty live URL stays hidden.
  links: { live: string };
  screenshots: { src: string; alt: string }[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "real-estate-marketplace",
    clientName: "BetterOffMarket",
    showClientName: false, // [CONFIRM]
    codename: "Real estate marketplace",
    type: "Client project · Full stack",
    summary:
      "Sellers list properties. Buyers find them, negotiate, and close the deal online, from the first message to a signed agreement.",
    role: "I owned the product end to end, from the client's idea to the live launch. I designed the MongoDB schema, built the API and the frontend, and handled deployment.",
    highlights: [
      "Real time chat",
      "Multi round offers",
      "Auto filled PDFs",
      "E-signatures",
    ],
    features: [
      "Property listings with photos, documents, and specifications.",
      "Search and filters by county, property type, price range, and status, with nearest first sorting by location.",
      "Real time buyer and seller chat with Socket.IO: typing indicators, online presence, read receipts, and file attachments.",
      "Multi round offer negotiation: custom offers, counter offers, accept, reject, withdraw, and a full history of every round.",
      "Agreement PDFs filled from templates with the deal data, with layouts that change by state (Ohio and Kentucky).",
      "Digital e-signature. Signers get an email link, review the document, and sign by drawing. The signature and date are stamped onto the PDF, and the final copy is stored on S3 for all parties and admins.",
      "Seller dashboards with weekly views, saves, and offer activity.",
      "Admin panel with platform stats, offer conversion tracking, user growth charts, and listing approvals.",
    ],
    tech: [
      "nextjs",
      "typescript",
      "tailwind",
      "shadcn",
      "redux",
      "rhf",
      "zod",
      "express",
      "mongodb",
      "mongoose",
      "socketio",
      "awss3",
      "pdflib",
      "googlemaps",
    ],
    deployment: ["ubuntu", "pm2", "nginx", "awss3", "dns"],
    challenges: [
      {
        problem:
          "Stamping names, signatures, and dates at exact positions on a PDF, with a different layout for each state.",
        solution: "I used pdf-lib with a separate coordinate layout for each state.",
      },
      {
        problem: "Keeping data fresh across pages.",
        solution:
          "Server Components load the page data, RTK Query handles mutations, and tag based cache refreshing keeps everything in sync.",
      },
      {
        problem: "Distance based search when live routing data is not available.",
        solution: "A Haversine formula fallback.",
      },
    ],
    outcome:
      "A live platform where a deal can go from a first message to a signed agreement without leaving the site.",
    visual: "deal-flow",
    links: { live: "https://betteroffmarket.com" },
    screenshots: [], // TODO
  },
  {
    slug: "wealth-gap-reports",
    clientName: "FreedomPath Planning",
    showClientName: false, // [CONFIRM]
    codename: "Wealth gap report platform",
    type: "Client project · Full stack",
    summary:
      "A platform that creates wealth gap analysis reports for businesses and organizations. It takes each client's information, runs it through the client's own formulas, and fills a large PDF template with the results, charts included.",
    role: "Full stack developer. I took ownership of the hardest part, the PDF report engine.",
    highlights: ["PDF report engine", "Client formulas", "Generated charts"],
    features: [
      "Custom wealth gap reports built from a PDF template and automated calculations.",
      "Personalized financial insights and strategic solutions from client input.",
      "Charts and pie charts generated from the calculated results.",
      "Admin panel to manage books, blogs, resources, reports, and overall platform activity.",
    ],
    tech: [
      "nextjs",
      "shadcn",
      "tailwind",
      "nodejs",
      "express",
      "mongodb",
      "mongoose",
      "pdfedit",
      "charts",
    ],
    deployment: [],
    challenges: [
      {
        problem:
          "The client asked for the report engine in the middle of the project, and nobody on the team had edited a large PDF this way before.",
        solution:
          "I researched a solution, built the formula logic exactly as the client specified, and generated the charts from the results.",
      },
    ],
    outcome:
      "Delivered, and it became a core part of the client's business tool.",
    visual: "report",
    links: { live: "https://freedompathplanning.com" },
    screenshots: [], // TODO
  },
];

export function projectTitle(p: FeaturedProject) {
  return p.showClientName ? p.clientName : p.codename;
}

/* ------------------------------------------------------------------ */
/* Other work                                                          */
/* ------------------------------------------------------------------ */

export const workCategories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full stack" },
  { id: "docs", label: "Docs" },
] as const;

export type WorkCategory = (typeof workCategories)[number]["id"];

export type OtherWork = {
  title: string;
  category: WorkCategory;
  description: string;
  tech: TechId[];
};

// [CONFIRM] which of these may be shown. No client names are used.
// Left out on purpose: "Admin dashboard with real API data in charts and tables",
// since the ride monitoring dashboard already covers it.
export const otherWork: OtherWork[] = [
  {
    title: "Ride and driver monitoring dashboard",
    category: "frontend",
    description:
      "Admin dashboard for a ride and driver monitoring platform. Real time socket updates are merged into the RTK Query cache.",
    tech: ["nextjs", "antd", "redux", "recharts", "socketio"],
  },
  {
    title: "Dashboard stats backend",
    category: "backend",
    description:
      "Node.js and TypeScript with Mongoose. MongoDB aggregations for dashboard stats, a custom QueryBuilder for paginated queries, and parallel queries with Promise.all.",
    tech: ["nodejs", "typescript", "mongodb", "mongoose"],
  },
  {
    title: "Refresh token auth flow",
    category: "fullstack",
    description:
      "A refresh token flow with an Authorization header and an RTK Query baseQueryWithRefreshToken, built after debugging cross origin cookie problems.",
    tech: ["redux", "jwt"],
  },
  {
    title: "Profile, OTP, and password reset",
    category: "frontend",
    description:
      "Frontend flows for profile management, OTP verification, and password reset, with RTK Query and Sonner toasts.",
    tech: ["redux", "sonner"],
  },
  {
    title: "Events and reports admin",
    category: "frontend",
    description:
      "Admin dashboard for event, product, and profile report management, with push notification sending.",
    tech: [],
  },
  {
    title: "Exam question builder",
    category: "frontend",
    description:
      "An admin \"add question\" form for a nursing exam prep app, using Zod cross field validation.",
    tech: ["zod"],
  },
  {
    title: "Issue tracker API",
    category: "backend",
    description: "A Node.js issue tracker with PostgreSQL and Prisma.",
    tech: ["nodejs", "postgresql", "prisma"],
  },
  {
    title: "Graduation event system handover",
    category: "docs",
    description:
      "Technical documentation and handover documents for a university graduation event system: an Express backend, a Next.js dashboard, and a Flutter app.",
    tech: ["express", "nextjs", "flutter"],
  },
];
