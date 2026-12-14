import type { MetadataRoute } from "next";
import { profile, site } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: profile.nickname,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05070d",
    theme_color: "#05070d",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
