import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema, graphSchema, serviceSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { CapabilityGrid, CAPABILITIES } from "@/components/sections/capability-grid";
import { FAQBlock } from "@/components/sections/faq-block";
import { GroupCta } from "@/components/sections/group-cta";
import { DivisionLinks } from "@/components/sections/division-links";
import { MidPageCta } from "@/components/sections/mid-page-cta";
import { SectionIndex } from "@/components/ui/section-index";
import { TECHNOLOGY_FAQ } from "@/data/faq";
import { ENGAGEMENT, POSTURE } from "@/data/trust";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Software & Automation",
  description:
    "AI-powered software, products, and intelligent automation for businesses and individuals — engineered for production with clear controls and human oversight.",
  path: "/technology",
});

/** One Service node per capability — anchored to its real `#slug` address. */
const capabilitiesJsonLd = graphSchema(
  CAPABILITIES.map((capability) =>
    serviceSchema({
      slug: "technology",
      path: `/technology#${capability.slug}`,
      name: capability.title,
      description: capability.outcome,
      serviceType: capability.title,
    }),
  ),
);

/** The visible FAQ below and its schema are fed by one array (G10, Phase 11). */
const technologyFaqJsonLd = faqSchema(TECHNOLOGY_FAQ);

const OUTCOMES = [
  "Cycle time measured, not guessed",
  "One source of truth across systems",
  "Cost visible per process and per team",
  "Engineers freed for higher-leverage work",
];

/**
 * TECHNOLOGY SERVICES — capability as product.
 *
 * The page reads like a product surface: what the systems do, how an
 * engagement runs, what changes when it lands, and the posture that keeps it
 * running. No service menu, no hourly rates, no agency vocabulary.
 */
export default function TechnologyPage() {
  return (
    <>
      <JsonLd id="jsonld-technology-services" data={capabilitiesJsonLd} />
      <JsonLd id="jsonld-technology-faq" data={technologyFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Technology", href: "/technology", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Shribhuti Technologies"
        title={
          <>
            AI software and intelligent automation for{" "}
            <em className="font-serif text-[1.06em] font-normal italic">business.</em>
          </>
        }
        description="AI-powered software, products, and intelligent automation for businesses and individuals. Built for real operations, with clear controls and human oversight."
        metrics={[
          { label: "Capabilities", value: "06" },
          { label: "Delivery", value: "Production-first" },
          { label: "Standard", value: "Group-wide" },
        ]}
      />

      <SectionIndex
        items={[
          { id: "technology", label: "Capabilities" },
          { id: "engagement", label: "How We Work" },
          { id: "posture", label: "Posture" },
          { id: "questions", label: "Questions" },
        ]}
      />

      <CapabilityGrid
        eyebrow="Capabilities"
        title="What we build."
        description="Each capability ships with a stated business outcome — because technology that cannot name its result is a cost, not an asset."
        href="/contact?intent=enterprise"
        linkLabel="Start a project"
      />

      <MidPageCta
        title="Start with one system."
        description="Engagements begin with a single workflow or architecture review — scoped, observed, and proven in production before anything scales."
        primaryLabel="Start a project"
        primaryHref="/contact?intent=enterprise"
        secondaryLabel="See How We Work"
        secondaryHref="#engagement"
      />

      {/* ─── Engagement ─── */}
      <Section
        id="engagement"
        eyebrow="How We Work"
        title="Three phases. No theatre."
        description="A deliberate sequence that removes risk before it becomes expensive and proves value before it becomes a promise."
        rhythm="default"
        surface="veil"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {ENGAGEMENT.map((phase, i) => (
            <Reveal key={phase.index} as="li" delay={i * 90} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-4 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-[0.6875rem] tracking-[0.2em]">
                  {phase.index}
                </span>
                <h3 className="text-foreground text-[1.25rem] font-medium tracking-[-0.02em]">
                  {phase.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{phase.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="border-border mt-12 grid grid-cols-1 gap-x-8 gap-y-4 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map((outcome, i) => (
            <Reveal key={outcome} delay={i * 60} animation="fade">
              <p className="t-body-sm text-foreground-muted flex items-start gap-2.5 leading-snug">
                <span
                  aria-hidden
                  className="mt-[0.45em] inline-block size-1.5 shrink-0 rounded-full bg-[rgb(var(--token-iris))]"
                />
                {outcome}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── Posture ─── */}
      <Section
        id="posture"
        eyebrow="Operating Posture"
        title="Built to be operated."
        description="The same controls ship in every system the division delivers. They are not an enterprise tier; they are the baseline."
        rhythm="default"
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {POSTURE.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80} animation="rise">
              <div className="border-border flex h-full flex-col gap-3 border-t pt-6">
                <h3 className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <FAQBlock
        id="questions"
        title="Before you deploy."
        description="The questions enterprises ask first — answered the way the engagement runs."
        items={TECHNOLOGY_FAQ}
      />

      <DivisionLinks current="technology" />

      <GroupCta
        title="Deploy with Shribhuti."
        description="Bring the system, the process, or the problem. We will bring the architecture — and a plan that survives contact with production."
        primaryLabel="Start a project"
        primaryHref="/contact?intent=enterprise"
        secondaryLabel="Our Companies"
        secondaryHref="/companies"
      />
    </>
  );
}
