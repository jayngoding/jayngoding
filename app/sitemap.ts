import type { MetadataRoute } from "next";
import { profile } from "./data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.siteUrl}/cv`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
