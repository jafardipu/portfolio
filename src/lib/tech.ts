import "server-only";

import type { LucideIcon } from "lucide-react";
import {
  Binary,
  Bot,
  Brain,
  Bell,
  ChartPie,
  ChartColumn,
  Cloud,
  CodeXml,
  Database,
  FileSignature,
  FileText,
  Globe,
  Server,
  Workflow,
} from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siAntdesign,
  siClaude,
  siCplusplus,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siFlutter,
  siGit,
  siGithub,
  siGooglemaps,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMongoose,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOllama,
  siPm2,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siReacthookform,
  siRedux,
  siShadcnui,
  siSocketdotio,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siUbuntu,
  siZod,
} from "simple-icons";

type TechDef = {
  label: string;
  /** Brand logo from simple-icons. */
  si?: SimpleIcon;
  /** Generic icon when there is no brand logo. */
  lucide?: LucideIcon;
  /** Accent for generic icons, used on hover. */
  color?: string;
};

export const tech = {
  javascript: { label: "JavaScript", si: siJavascript },
  typescript: { label: "TypeScript", si: siTypescript },
  cpp: { label: "C and C++", si: siCplusplus },
  html: { label: "HTML5", si: siHtml5 },
  css: { label: "CSS3", si: siCss },
  sql: { label: "SQL", lucide: Database, color: "#7dd3fc" },
  dsa: { label: "Data structures and algorithms", lucide: Binary, color: "#60a5fa" },

  nextjs: { label: "Next.js", si: siNextdotjs },
  react: { label: "React", si: siReact },
  tailwind: { label: "Tailwind CSS", si: siTailwindcss },
  shadcn: { label: "shadcn/ui", si: siShadcnui },
  antd: { label: "Ant Design", si: siAntdesign },
  redux: { label: "RTK Query", si: siRedux },
  rhf: { label: "React Hook Form", si: siReacthookform },
  zod: { label: "Zod", si: siZod },
  recharts: { label: "Recharts", lucide: ChartColumn, color: "#22b5bf" },
  googlemaps: { label: "Google Maps", si: siGooglemaps },
  figma: { label: "Figma", si: siFigma },
  sonner: { label: "Sonner", lucide: Bell, color: "#fbbf24" },

  nodejs: { label: "Node.js", si: siNodedotjs },
  express: { label: "Express", si: siExpress },
  rest: { label: "REST APIs", lucide: Server, color: "#a78bfa" },
  jwt: { label: "JWT", si: siJsonwebtokens },
  socketio: { label: "Socket.IO", si: siSocketdotio },
  pdflib: { label: "pdf-lib", lucide: FileSignature, color: "#f87171" },
  pdfedit: { label: "PDF editing (Node fs)", lucide: FileText, color: "#f87171" },
  charts: { label: "Chart generation", lucide: ChartPie, color: "#fbbf24" },

  mongodb: { label: "MongoDB", si: siMongodb },
  mongoose: { label: "Mongoose", si: siMongoose },
  postgresql: { label: "PostgreSQL", si: siPostgresql },
  prisma: { label: "Prisma", si: siPrisma },

  ubuntu: { label: "Ubuntu", si: siUbuntu },
  nginx: { label: "Nginx", si: siNginx },
  pm2: { label: "PM2", si: siPm2 },
  docker: { label: "Docker", si: siDocker },
  cicd: { label: "CI/CD", lucide: Workflow, color: "#60a5fa" },
  awss3: { label: "AWS S3", lucide: Cloud, color: "#7aa116" },
  dns: { label: "DNS", lucide: Globe, color: "#38bdf8" },

  rag: { label: "RAG systems", lucide: Brain, color: "#f0abfc" },
  vectordb: { label: "Vector databases", lucide: Database, color: "#c4b5fd" },
  claude: { label: "Claude", si: siClaude },
  ai: { label: "AI tools", lucide: Bot, color: "#60a5fa" },

  git: { label: "Git", si: siGit },
  github: { label: "GitHub", si: siGithub },
  postman: { label: "Postman", si: siPostman },
  vscode: { label: "VS Code", lucide: CodeXml, color: "#3ba1f0" },
  flutter: { label: "Flutter", si: siFlutter },

  threejs: { label: "Three.js", si: siThreedotjs },
  ollama: { label: "Ollama", si: siOllama },
} satisfies Record<string, TechDef>;

export type TechId = keyof typeof tech;

export function getTech(id: TechId): TechDef {
  return tech[id];
}

/** Brand colors that are too dark to read on the dark background fall back to the text color. */
export function readableBrandColor(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.28 ? "var(--color-fg)" : `#${hex.replace("#", "")}`;
}
