import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif } from "next/font/google";
import { type ReactNode } from "react";

import "@/styles/globals.css";
import { cn } from "@/lib/cn";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { WebVitalsReporter } from "@/components/analytics/web-vitals";
import { RoutePrefetch } from "@/components/analytics/route-prefetch";
import { CspNonceInjector } from "@/components/ui/csp-nonce-injector";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { RevealController } from "@/components/ui/reveal-controller";
import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";

/**
 * Self-hosted type. Inter carries the entire interface; Instrument Serif Italic
 * provides the single editorial accent used in display headlines. Both are
 * subset + `display=swap` so text renders immediately with system fallback.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: [
    "-apple-system",
    "BlinkMacSystemFont",
    "SF Pro Text",
    "Segoe UI",
    "system-ui",
    "sans-serif",
  ],
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
  preload: true,
  fallback: ["Iowan Old Style", "Georgia", "Times New Roman", "serif"],
});

/**
 * Pre-hydration theme resolver — runs synchronously before paint to avoid FOUC.
 * Reads from localStorage before React hydrates and sets `data-theme` on <html>.
 * Loaded as an external same-origin script (allowed by `script-src 'self'`) —
 * inline scripts are blocked by the nonce-based CSP, which only nonces scripts
 * that the App Router renderer manages itself.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.legalName,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    "Shribhuti Group",
    "business group",
    "AI systems",
    "enterprise software",
    "workflow automation",
    "talent development",
    "technology ventures",
    "India technology group",
  ],
  // G10 (Phase 11): no root-layout canonical. A canonical of "/" here made any
  // future route that forgets `buildPageMetadata` self-canonicalize to the
  // homepage — silent and high-impact. Every route now sets its own canonical
  // (asserted by `src/__tests__/unit/seo.test.ts`); a route with no canonical
  // is the safe failure — search engines fall back to the request URL.
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: SITE_URL,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.legalName,
    images: [
      { url: site.ogImage, width: 1200, height: 630, alt: `${site.legalName} — ${site.tagline}` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: site.twitterHandle,
    creator: site.twitterHandle,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "business",
};

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: site.themeColor },
    { media: "(prefers-color-scheme: light)", color: site.themeColorLight },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={cn(inter.variable, editorial.variable)}
    >
      <head>
        {/* Pre-hydration theme resolver — runs before paint to avoid FOUC. */}
        <Script src="/scripts/theme-init.js" strategy="beforeInteractive" />

        {/* CSP nonce meta tag — injected by middleware */}
        <meta name="csp-nonce" content="" />
      </head>
      <body>
        <a
          href="#main"
          className="focus:rounded-pill focus:bg-surface focus:text-foreground focus:border-border sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-toast)] focus:border focus:px-4 focus:py-2 focus:shadow-lg"
        >
          Skip to content
        </a>
        <ThemeProvider defaultTheme="dark" enableSystem>
          <ScrollProgress />
          <RevealController />
          {children}
          <CspNonceInjector />
        </ThemeProvider>
        <WebVitalsReporter />
        <RoutePrefetch />
      </body>
    </html>
  );
}
