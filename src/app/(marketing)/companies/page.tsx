import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Link } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { FAQBlock } from "@/components/sections/faq-block";
import { GroupCta } from "@/components/sections/group-cta";
import { COMPANIES_FAQ } from "@/data/faq";
import { DIVISIONS } from "@/data/divisions";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Companies",
  description:
    "Shribhuti Group operates four divisions under one standard — Technologies, Internships, Labs, and Ventures — forming an ecosystem where capability compounds.",
  path: "/companies",
});

/** The visible FAQ below and its schema are fed by one array (G10, Phase 11). */
const companiesFaqJsonLd = faqSchema(COMPANIES_FAQ);

const COMPOUNDING_LOOP = [
  {
    index: "01",
    title: "Technologies builds",
    body: "Production systems create capability — and reveal what the market actually needs.",
  },
  {
    index: "02",
    title: "Internships develop",
    body: "Students deliver real projects with mentorship, then present experience that can be verified.",
  },
  {
    index: "03",
    title: "Labs explores",
    body: "What works is researched further; what doesn't is discarded cheaply and early.",
  },
  {
    index: "04",
    title: "Ventures scales",
    body: "Proven capability becomes new companies — which return strength to the whole group.",
  },
];

/**
 * OUR COMPANIES — the interactive ecosystem.
 *
 * Four division panels (mandate → body → capabilities → entry point), then
 * the structural argument: how the divisions compound into each other, and
 * what the group is building next.
 */
export default function CompaniesPage() {
  return (
    <>
      <JsonLd id="jsonld-companies-faq" data={companiesFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Our Companies", href: "/companies", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Our Companies"
        title={
          <>
            One group. Four{" "}
            <em className="font-serif text-[1.06em] font-normal italic">disciplines.</em>
          </>
        }
        description="Shribhuti Group operates four divisions under a single standard — each owning a discipline, each strengthening the others. Technology, talent, and venture formation compound instead of compete."
        className="pt-[calc(var(--section-gap)*0.35)] pb-[calc(var(--section-gap)*0.4)] md:pt-[calc(var(--section-gap)*0.45)] md:pb-[calc(var(--section-gap)*0.45)]"
      />

      {/* ─── Division panels ─── */}
      <Section id="divisions" rhythm="compact">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {DIVISIONS.map((division, i) => (
            <Reveal key={division.href} delay={(i % 2) * 90} animation="rise">
              <Link
                href={division.href}
                className="group border-border bg-surface-raised/60 hover:border-border-strong hover:bg-surface-overlay relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border p-7 transition-[border-color,background-color,transform] duration-300 hover:shadow-lg motion-reduce:hover:shadow-none md:p-9"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgb(var(--token-iris)/0.05),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:group-hover:opacity-0"
                />

                <span className="relative flex items-start justify-between gap-4">
                  <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                    {division.index}
                  </span>
                  <span className="border-border-strong text-foreground-muted group-hover:border-accent group-hover:text-foreground inline-flex size-9 items-center justify-center rounded-full border transition-all duration-300">
                    <Icon
                      icon={ArrowRight}
                      size="xs"
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </span>

                <span className="relative flex flex-col gap-2.5">
                  <span className="text-foreground block text-[1.375rem] font-medium tracking-[-0.02em] md:text-[1.625rem]">
                    {division.name}
                  </span>
                  <span className="text-foreground-muted t-body-sm leading-snug">
                    {division.mandate}
                  </span>
                </span>

                <span className="t-body-sm t-muted relative block leading-relaxed">
                  {division.body}
                </span>

                <span className="border-border relative mt-auto flex flex-wrap gap-2 border-t pt-5">
                  {division.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="t-caption text-foreground-muted border-border bg-surface/50 rounded-full border px-3 py-1"
                    >
                      {capability}
                    </span>
                  ))}
                </span>

                <span className="text-foreground relative inline-flex items-center gap-2 text-sm font-medium">
                  {division.cta}
                  <Icon
                    icon={ArrowRight}
                    size="xs"
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── The compounding loop ─── */}
      <Section
        id="ecosystem"
        eyebrow="The Ecosystem"
        title="A loop, not a lineup."
        description="The divisions are designed to feed each other. Capability built in one becomes advantage for the next — the structural reason the group exists as a group."
        rhythm="default"
        surface="veil"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
          {COMPOUNDING_LOOP.map((step, i) => (
            <Reveal key={step.index} as="li" delay={i * 80} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-3 border-t pt-5">
                <span className="flex items-center gap-3">
                  <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                    {step.index}
                  </span>
                  <span
                    aria-hidden
                    className="h-px flex-1 bg-[rgb(var(--token-iris)/0.4)] lg:hidden"
                  />
                  {i < COMPOUNDING_LOOP.length - 1 ? (
                    <Icon
                      icon={ArrowRight}
                      size="xs"
                      aria-hidden
                      className="text-foreground-decorative hidden lg:block"
                    />
                  ) : null}
                </span>
                <h3 className="text-foreground text-[1.0625rem] font-medium tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ─── Horizon ─── */}
      <Section id="horizon" rhythm="default">
        <Reveal animation="rise">
          <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-8 md:p-12">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_85%_100%,rgb(var(--token-iris)/0.06),transparent_65%)]"
            />
            <div className="relative grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-5">
                <p className="t-overline text-foreground-muted">On the Horizon</p>
                <h2 className="text-foreground mt-4 text-2xl font-medium tracking-[-0.02em] md:text-[1.875rem]">
                  The Industrial Platform
                </h2>
              </div>
              <div className="col-span-12 lg:col-span-7">
                <p className="t-body-lg t-muted leading-[1.65]">
                  The group&rsquo;s next chapter: an industrial platform that connects intelligent
                  systems, operational talent, and venture capacity to real-world industry. It
                  inherits everything the four divisions prove first — and it is being built
                  quietly, until it is ready to be seen.
                </p>
                <p className="t-caption text-foreground-subtle mt-5 inline-flex items-center gap-2">
                  <span
                    aria-hidden
                    className="inline-block size-1.5 rounded-full bg-[rgb(var(--token-iris))]"
                  />
                  Currently in development
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <FAQBlock
        id="questions"
        title="How the group fits together."
        description="Divisions, standard, and the single place every conversation starts."
        items={COMPANIES_FAQ}
      />

      <GroupCta
        title="Engage the group."
        description="Enterprise partnership, investment, education, or venture collaboration — every conversation starts in the same place."
        primaryLabel="Start a project"
        primaryHref="/contact?intent=partnership"
        secondaryLabel="Who We Are"
        secondaryHref="/about"
      />
    </>
  );
}
