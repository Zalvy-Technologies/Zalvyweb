import type { NextConfig } from "next";
import { validateEnv } from "./src/lib/env";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * SHRIBHUTI GROUP — Next.js production configuration.
 * Optimized for: edge-ready performance, strict security headers, modern image formats,
 * zero-bloat bundles, and Core Web Vitals (LCP/INP/CLS) at 100/100 Lighthouse.
 *
 * Security: CSP is set dynamically in middleware with per-request nonces.
 * Middleware also injects CSRF tokens, rate limits, and security headers.
 */
const isVercel = Boolean(process.env.VERCEL);

// Fail the build immediately if SITE_URL or another required environment value
// is malformed. `.env.production` supplies the non-secret deployment origin.
validateEnv();

const nextConfig: NextConfig = {
  // G8: inline the (public, already validated) origin into the client bundle
  // too. Client modules reachable from "use client" components — e.g.
  // contact-form → page-primitives → json-ld → site-url — evaluate
  // validateEnv() at module scope, and `process.env.SITE_URL` is only
  // replaced client-side for keys exported here. One source (the same
  // process.env.SITE_URL the server reads), so server and client JSON-LD
  // always agree; the validateEnv() call above still fails the build first.
  env: { SITE_URL: process.env.SITE_URL },
  // Produces a minimal self-contained server used by the production Docker image.
  // Disabled on Vercel as Vercel manages its own serverless output tracing.
  output: isVercel ? undefined : "standalone",
  // Anchor standalone tracing to this project — avoids workspace-root inference
  // when sibling lockfiles exist outside the repo.
  outputFileTracingRoot: isVercel ? undefined : dirname(fileURLToPath(import.meta.url)),
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compress: true,
  // G8 (Phase 10): the build must fail on type errors. `npm run typecheck` gates
  // locally and `.github/workflows/ci.yml` runs all four gates; `next build`
  // now enforces the same check instead of skipping it.
  typescript: { ignoreBuildErrors: false },

  // ─── IMAGE OPTIMIZATION ───
  // AVIF primary, WebP fallback. Device-specific breakpoints prevent oversized
  // images, and `minimumCacheTTL` ensures CDN-layer caching for 1 year.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year — immutable after build
    remotePatterns: [
      { protocol: "https", hostname: "**.shribhuti.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // ─── BUNDLE OPTIMIZATION ───
  experimental: {
    // Inline the small production CSS payload to remove a render-blocking
    // request on slow connections. CSP already permits inline styles.
    inlineCss: true,
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-switch",
      "@radix-ui/react-label",
    ],
    webpackBuildWorker: true,
  },

  // ─── CACHING HEADERS ───
  async headers() {
    return [
      // Global security headers — every route.
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },

      // Static assets — immutable, 1-year cache. Next.js hashes filenames,
      // so aggressive caching is safe and eliminates re-fetches.
      // Optimised images — long cache with stale-while-revalidate.
      // Public static assets (icons, fonts, etc.) — immutable after deploy.
      {
        source: "/icons/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },

      // Fonts — immutable, CORS-friendly for CDN edge serving.
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },

  // ─── REDIRECTS ───
  async redirects() {
    return [
      // Normalise trailing slashes.
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },

      // ─── Retired agency routes → the group's new information architecture.
      // Permanent (301) so link equity and old bookmarks survive the rebrand.
      { source: "/solutions", destination: "/technology", permanent: true },
      { source: "/solutions/:path*", destination: "/technology", permanent: true },
      { source: "/services", destination: "/technology", permanent: true },
      { source: "/services/:path*", destination: "/technology", permanent: true },
      { source: "/agents", destination: "/technology", permanent: true },
      { source: "/agents/:path*", destination: "/technology", permanent: true },
      { source: "/automation", destination: "/technology", permanent: true },
      { source: "/automation/:path*", destination: "/technology", permanent: true },
      { source: "/security", destination: "/technology", permanent: true },
      { source: "/security/:path*", destination: "/technology", permanent: true },
      { source: "/platform", destination: "/technology", permanent: true },
      { source: "/platform/:path*", destination: "/technology", permanent: true },

      { source: "/studio", destination: "/labs", permanent: true },
      { source: "/studio/:path*", destination: "/labs", permanent: true },
      { source: "/blog", destination: "/labs", permanent: true },
      { source: "/blog/:path*", destination: "/labs", permanent: true },
      { source: "/changelog", destination: "/labs", permanent: true },
      { source: "/changelog/:path*", destination: "/labs", permanent: true },

      { source: "/projects", destination: "/companies", permanent: true },
      { source: "/projects/:path*", destination: "/companies", permanent: true },

      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/pricing/:path*", destination: "/contact", permanent: true },

      { source: "/careers", destination: "/internships", permanent: true },
      { source: "/careers/:path*", destination: "/internships", permanent: true },
      { source: "/education", destination: "/internships", permanent: true },
      { source: "/education/:path*", destination: "/internships", permanent: true },

      { source: "/search", destination: "/", permanent: true },
      { source: "/search/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
