import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/layout/logo";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = buildPageMetadata({
  title: "Brand",
  description:
    "Shribhuti Group identity: the continuous infinity S mark, lockups, clear space, colours, motion, and correct usage.",
  path: "/brand",
});

const COLOURS = [
  { name: "Ink Black", hex: "#0B0B0F", usage: "Primary dark surface and one-colour mark" },
  { name: "Warm Ivory", hex: "#F7F3EA", usage: "Light surface and reversed mark" },
  { name: "Champagne Gold", hex: "#C9A96E", usage: "Accent only, never a substitute for readable body text" },
];

const DOWNLOADS = [
  { label: "Mark", href: "/brand/logo-mark.svg" },
  { label: "Mark (small, 16px+)", href: "/brand/logo-mark-small.svg" },
  { label: "Mono dark (small, 16px+)", href: "/brand/logo-mono-dark-small.svg" },
  { label: "Horizontal", href: "/brand/logo-horizontal.svg" },
  { label: "Stacked", href: "/brand/logo-stacked.svg" },
  { label: "Mono light", href: "/brand/logo-mono-light.svg" },
  { label: "Mono dark", href: "/brand/logo-mono-dark.svg" },
  { label: "Favicon", href: "/brand/favicon.svg" },
  { label: "PNG 512", href: "/brand/favicon-512.png" },
  { label: "Apple touch", href: "/brand/apple-touch-icon.png" },
  { label: "OG image", href: "/og/shribhuti-og.png" },
];

/** Public identity reference — usage, clear space, colour, and motion. */
export default function BrandPage() {
  return (
    <>
      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Brand", href: "/brand", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="The Identity"
        title={
          <>
            One continuous line.{" "}
            <em className="font-serif text-[1.06em] font-normal italic">Infinite possibility.</em>
          </>
        }
        description="The Shribhuti mark joins an infinity symbol with the letter S. It is drawn as one unbroken stroke: precise, symmetrical, and legible in a single colour."
        metrics={[
          { label: "Construction", value: "One stroke" },
          { label: "Lockups", value: "Horizontal · stacked · icon" },
          { label: "Minimum icon", value: "16px" },
        ]}
      />

      <Section
        id="lockups"
        eyebrow="Lockups"
        title="One mark, three forms."
        description="Use the horizontal lockup for navigation and documents, the stacked lockup for centered compositions, and the icon alone where space is constrained."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal className="border-border bg-surface-raised/60 flex min-h-56 items-center justify-center rounded-2xl border p-8">
            <Logo width={48} />
          </Reveal>
          <Reveal delay={70} className="border-border bg-surface-raised/60 flex min-h-56 items-center justify-center rounded-2xl border p-8">
            <Logo width={64} className="flex-col" />
          </Reveal>
          <Reveal delay={140} className="border-border bg-surface-raised/60 flex min-h-56 items-center justify-center rounded-2xl border p-8">
            <Logo markOnly width={72} />
          </Reveal>
        </div>
      </Section>

      <Section
        id="clear-space"
        eyebrow="Clear Space & Size"
        title="Give the mark room to read."
        description="Keep clear space around every lockup equal to the height of one loop. Do not place text, borders, or other marks inside that space. The icon must be at least 16px wide; between 16px and 24px, use the small-size mark."
        surface="veil"
      >
        <div className="border-border bg-surface inline-flex min-h-64 items-center justify-center rounded-2xl border border-dashed p-12">
          <Logo width={88} />
        </div>
      </Section>

      <Section id="colours" eyebrow="Colour" title="Ink, ivory, and one restrained accent.">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {COLOURS.map((colour) => (
            <div key={colour.hex} className="border-border overflow-hidden rounded-2xl border">
              <div className="h-32" style={{ backgroundColor: colour.hex }} aria-hidden />
              <div className="bg-surface flex flex-col gap-2 p-5">
                <span className="text-foreground font-medium">{colour.name}</span>
                <code className="t-caption text-foreground-muted">{colour.hex}</code>
                <span className="t-body-sm t-muted">{colour.usage}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="t-body-sm t-muted mt-6 max-w-2xl">
          On light surfaces, interactive champagne states use a darker accessible shade. The inline
          mark uses <code>currentColor</code> so it follows light, dark, and high-contrast themes.
          The downloaded files ship in fixed ink so they open correctly on any light canvas; on the
          ink canvas, use <code>logo-mono-dark.svg</code> (and{" "}
          <code>logo-mono-dark-small.svg</code> below 24px).
        </p>
      </Section>

      <Section
        id="motion"
        eyebrow="Motion"
        title="The stroke draws once."
        description="In the hero and loader, the mark draws itself once over 1.6 seconds. It never loops. Reduced-motion preferences show the completed mark immediately."
        surface="veil"
      >
        <div className="flex min-h-52 items-center justify-center">
          <Logo markOnly width={96} animated />
        </div>
      </Section>

      <Section id="usage" eyebrow="Usage" title="Preserve the mark.">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-foreground mb-4 text-lg font-medium">Do</h3>
            <ul className="t-body-sm t-muted flex list-disc flex-col gap-3 pl-5">
              <li>
                Use the supplied SVG artwork: ink files for light surfaces,{" "}
                <code>logo-mono-dark.svg</code> for the ink canvas.
              </li>
              <li>
                Preserve the loop-height clear space and the minimum icon size: 16px for the
                small-size mark, 24px for the standard mark.
              </li>
              <li>Use the one-colour variant when reproduction is limited.</li>
              <li>Use champagne as an accent on dark ink, with readable text colors for copy.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-foreground mb-4 text-lg font-medium">Don’t</h3>
            <ul className="t-body-sm t-muted flex list-disc flex-col gap-3 pl-5">
              <li>Do not stretch, rotate, redraw, or break the continuous stroke.</li>
              <li>Do not add glow, bevels, 3D effects, clip art, or a gradient inside the mark.</li>
              <li>Do not place the mark inside another symbol or alter the wordmark spacing.</li>
              <li>Do not loop the drawing animation or use it to delay readable content.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="assets" eyebrow="Assets" title="Download the source files." surface="veil">
        <ul className="flex list-none flex-wrap gap-3 p-0">
          {DOWNLOADS.map((asset) => (
            <li key={asset.href}>
              <a
                href={asset.href}
                download
                className="border-border text-foreground hover:bg-surface-overlay inline-flex rounded-full border px-4 py-2 text-sm transition-colors"
              >
                {asset.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
