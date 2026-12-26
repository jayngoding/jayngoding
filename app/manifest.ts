import type { MetadataRoute } from "next";
import { profile } from "./data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.role}`,
    short_name: profile.username,
    description: `Portfolio and ATS resume of ${profile.name}, Software Engineer.`,
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#18181b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
