import type { MetadataRoute } from "next";

/**
 * SHRIBHUTI GROUP — Web App Manifest.
 *
 * Enables PWA install-ability, splash screens, and themed browser chrome.
 * Generated at build time via Next.js App Router convention → `/manifest.webmanifest`.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/manifest
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SHRIBHUTI GROUP — Building What Comes Next.",
    short_name: "Shribhuti",
    description:
      "A premium technology and education company building AI software and intelligent automation for business, and virtual internships with real projects and mentorship for students.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0B0B0F",
    theme_color: "#0B0B0F",
    categories: ["business", "technology", "education"],
    icons: [
      {
        src: "/brand/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        src: "/brand/favicon-32.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        src: "/brand/favicon-512.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
  };
}
