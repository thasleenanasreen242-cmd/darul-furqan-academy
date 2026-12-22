import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

const pages = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/programmes", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/admissions", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/faculty", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/management", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/achievements", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Without a configured production host, return no guessed or preview URLs.
  if (!SITE_URL) return [];

  return pages.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency,
    priority,
  }));
}
