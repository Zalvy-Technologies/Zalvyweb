import type { Metadata } from "next";

import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";
import { graphSchema, organizationSchema, websiteSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { DivisionsIndex } from "@/components/sections/divisions-index";
import { OperatingStandard } from "@/components/sections/operating-standard";
import { EvidenceSection } from "@/components/sections/evidence-card";
import { Testimonials } from "@/components/sections/testimonials";
import { LogoWall } from "@/components/sections/logo-wall";
import { GroupCta } from "@/components/sections/group-cta";

export const metadata: Metadata = {
  // `absolute` keeps the root layout's brand template from doubling the name.
  title: { absolute: `${site.name} — ${site.tagline}` },
  description: site.description,
  keywords: [
    "Shribhuti Group",
    "AI software",
    "intelligent automation",
    "virtual internships",
    "career readiness",
    "technology ventures",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.legalName} — ${site.tagline}`,
      },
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
};

/**
 * Homepage narrative: promise → three pillars → divisions → process → proof →
 * final ask. Proof stays data-gated; empty collections render nothing rather
 * than fabricating clients, numbers, or quotations.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd id="jsonld-home" data={graphSchema([organizationSchema(), websiteSchema()])} />
      <Hero />
      <Pillars />
      <DivisionsIndex />
      <OperatingStandard />
      <EvidenceSection />
      <Testimonials />
      <LogoWall />
      <GroupCta />
    </>
  );
}
