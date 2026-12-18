import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { FAQBlock } from "@/components/sections/faq-block";
import { DivisionLinks } from "@/components/sections/division-links";
import { GroupCta } from "@/components/sections/group-cta";
import { MidPageCta } from "@/components/sections/mid-page-cta";
import { VENTURES_FAQ } from "@/data/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Ventures",
  description:
    "Shribhuti Ventures founds and backs new companies from proven group capability — systems, talent, and capital supplied by the group.",
  path: "/ventures",
});

/** The visible FAQ below and its schema are fed by one array (G10, Phase 11). */
const venturesFaqJsonLd = faqSchema(VENTURES_FAQ);

const FORMATION = [
  {
    index: "01",
    title: "Source",
    body: "Ventures begin where the group already has an edge — systems it has proven, talent it has trained, and markets it understands from the inside.",
  },
  {
    index: "02",
    title: "Found",
    body: "New companies launch on group infrastructure: engineering standards, operating systems, and people who have built together before.",
  },
  {
    index: "03",
    title: "Scale",
    body: "Independence is the point. Ventures run as their own companies — with the group as backer, partner, and long-term home.",
  },
];

const CRITERIA = [
  {
    title: "Operational weight",
    body: "Problems real businesses bleed over — where a better system changes the economics, not just the experience.",
  },
  {
    title: "Structural advantage",
    body: "Opportunities the group is uniquely positioned to win because of what its divisions already know.",
  },
  {
    title: "Teams that ship",
    body: "Founders and early teams measured by what they have delivered — and what they are willing to be held to.",
  },
  {
    title: "Economics that compound",
    body: "Businesses that get stronger with scale — where capability, not spend, is the moat.",
  },
];

/**
 * VENTURES — the group's venture ecosystem.
 *
 * Storytelling over mechanics: why the group forms companies, how a venture
 * comes to life, and the horizon it is all pointed toward. Written for founders
 * and investors reading for seriousness, not for volume.
 */
export default function VenturesPage() {
  return (
    <>
      <JsonLd id="jsonld-ventures-faq" data={venturesFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Ventures", href: "/ventures", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Shribhuti Ventures"
        title={
          <>
            Capability, turned into{" "}
            <em className="font-serif text-[1.06em] font-normal italic">companies.</em>
          </>
        }
        description="Ventures is how the group compounds. It founds and backs new companies from proven capability — supplying systems, talent, and capital, while giving each venture the independence it needs to become its own institution."
        metrics={[
          { label: "Model", value: "Group-built" },
          { label: "Backing", value: "Systems + capital" },
          { label: "Horizon", value: "Long-term" },
        ]}
      />

      {/* ─── Thesis ─── */}
      <Section id="thesis" eyebrow="The Thesis" rhythm="default">
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <Reveal as="h2" animation="rise" className="t-display-3 text-foreground is-balanced">
              Every company we build starts as something the group already{" "}
              <em className="font-serif text-[1.08em] font-normal italic">proved.</em>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={90} animation="rise">
              <div className="t-body-lg t-muted flex flex-col gap-5 leading-[1.65]">
                <p>
                  Most new companies fail on the same two things: they build systems from scratch,
                  and they hire capability from nothing. Shribhuti removes both — technologies
                  supplies the systems, Education supplies the people, Labs supplies the next idea.
                </p>
                <p>
                  A venture inherits a working group on day one. What it earns is its own market,
                  its own team, and its own right to exist.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ─── Formation ─── */}
      <Section
        id="formation"
        eyebrow="How Ventures Form"
        title="From proven capability to independent company."
        description="A deliberate path from what the group knows to what the market needs."
        rhythm="default"
        surface="veil"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {FORMATION.map((step, i) => (
            <Reveal key={step.index} as="li" delay={i * 90} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-4 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                  {step.index}
                </span>
                <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <MidPageCta
        title="Have a problem worth a company?"
        description="Ventures forms companies from proven group capability — bring the market you understand from the inside."
        primaryLabel="Start a Conversation"
        primaryHref="/contact?intent=ventures"
        secondaryLabel="What We Look For"
        secondaryHref="#criteria"
      />

      {/* ─── Criteria ─── */}
      <Section
        id="criteria"
        eyebrow="What We Look For"
        title="Four filters, applied honestly."
        description="The group is patient with ideas and strict about the conditions they must meet."
        rhythm="default"
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {CRITERIA.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80} animation="rise">
              <div className="border-border flex h-full flex-col gap-3 border-t pt-6">
                <h3 className="text-foreground text-lg font-medium tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── Horizon ─── */}
      <Section id="horizon" rhythm="default" surface="veil">
        <Reveal animation="rise">
          <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-8 md:p-14">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_15%_100%,rgb(var(--token-iris)/0.06),transparent_65%)]"
            />
            <div className="relative mx-auto max-w-[46rem] text-center">
              <p className="t-overline text-foreground-muted">The Ecosystem Ahead</p>
              <p className="text-foreground mt-6 font-serif text-2xl leading-[1.4] italic md:text-[2rem]">
                “The group exists to make the next company unnecessary to start from zero.”
              </p>
              <p className="t-body-lg t-muted mx-auto mt-7 max-w-[38rem] leading-[1.65]">
                With an industrial platform on the horizon, ventures become the group&rsquo;s
                compounding engine: each one inherits the systems, talent, and standards of the last
                — and returns what it learns to all of them. That is how a business group outlives
                its founders, and how India builds institutions that last.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <FAQBlock
        id="questions"
        title="Before you bring the idea."
        description="How ventures form, what they inherit, and the four filters they must meet."
        items={VENTURES_FAQ}
      />

      <DivisionLinks current="ventures" />

      <GroupCta
        title="Found something that lasts."
        description="Bring a venture idea, a market, or a partnership — the group brings the systems, the talent, and the long horizon."
        primaryLabel="Talk to the Group"
        primaryHref="/contact?intent=ventures"
        secondaryLabel="Labs"
        secondaryHref="/labs"
      />
    </>
  );
}
