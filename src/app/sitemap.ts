import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site-url";
import { INSIGHTS } from "@/data/insights";

/**
 * SHRIBHUTI GROUP sitemap — submitted to search engines as
 * `${SITE_URL}/sitemap.xml`.
 *
 * Covers the public institutional surface only: the group, its four
 * divisions, the insights hub and its essays, contact, and legal. Utility
 * surfaces (`/verify`, `/login`) and everything behind auth are
 * intentionally omitted.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/companies", priority: 0.9, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.8, changeFrequency: "monthly" },
    { path: "/internships", priority: 0.8, changeFrequency: "monthly" },
    { path: "/brand", priority: 0.4, changeFrequency: "yearly" },
    { path: "/labs", priority: 0.7, changeFrequency: "monthly" },
    { path: "/ventures", priority: 0.7, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
    ...INSIGHTS.map((post) => ({
      path: `/insights/${post.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/verify", priority: 0.4, changeFrequency: "monthly" },
    { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/legal/dpa", priority: 0.3, changeFrequency: "yearly" },
  ];

  return entries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
