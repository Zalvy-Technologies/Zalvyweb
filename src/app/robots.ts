import type { MetadataRoute } from "next";

import { absoluteUrl, SITE_URL } from "@/lib/site-url";

/**
 * Standard robots policy — fully crawlable marketing surface, rep listens back
 * via the explicit sitemap entry. Product (authenticated) routes are gated in
 * those route segments, not here.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      {
        userAgent: "GPTBot",
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
