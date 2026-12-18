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
import { LABS_FAQ } from "@/data/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Labs",
  description:
    "Shribhuti Labs is the group's innovation arm — research, experiments, and product development where ideas are tested before they are capitalized.",
  path: "/labs",
});

/** The visible FAQ below and its schema are fed by one array (G10, Phase 11). */
const labsFaqJsonLd = faqSchema(LABS_FAQ);

const INQUIRIES = [
  {
    index: "01",
    title: "Applied Intelligence",
    body: "Agents and models embedded in real operations — reliability, evaluation, and cost discipline at production scale.",
  },
  {
    index: "02",
    title: "Industrial Systems",
    body: "Automation and sensing for physical operations — the groundwork of the group's industrial platform.",
  },
  {
    index: "03",
    title: "Developer Tooling",
    body: "Instruments that make engineering teams faster and the systems they run easier to trust.",
  },
  {
    index: "04",
    title: "Learning Science",
    body: "How people genuinely acquire technical capability — evidence that feeds the Education division.",
  },
];

const METHOD = [
  {
    index: "01",
    title: "Explore",
    body: "Small teams, sharp questions, cheap experiments. An idea earns its next month — never its next year.",
  },
  {
    index: "02",
    title: "Validate",
    body: "Prototypes meet real users and real constraints. Evidence decides; opinion does not.",
  },
  {
    index: "03",
    title: "Spin out",
    body: "What proves itself becomes product — inside an existing division, or as a new company with Ventures.",
  },
];

const GRADUATION = [
  "Repeatability — it works without its inventor in the room.",
  "Economics — the unit costs make sense at scale.",
  "Defensibility — the group is better at it because it exists.",
];

/**
 * LABS — the innovation arm.
 *
 * Research framed as an operating discipline: what the lab asks, how ideas
 * move through it, and the criteria that turn an experiment into a business.
 */
export default function LabsPage() {
  return (
    <>
      <JsonLd id="jsonld-labs-faq" data={labsFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Labs", href: "/labs", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Shribhuti Labs"
        title={
          <>
            Where ideas become{" "}
            <em className="font-serif text-[1.06em] font-normal italic">businesses.</em>
          </>
        }
        description="The group's innovation arm — research, experiments, and product development. Labs exists to answer one question honestly: is this worth building? The answer decides whether it ships, pivots, or stops."
        metrics={[
          { label: "Role", value: "Exploration" },
          { label: "Method", value: "Experiment" },
          { label: "Output", value: "Product" },
        ]}
      />

      {/* ─── Lines of inquiry ─── */}
      <Section
        id="inquiries"
        eyebrow="Lines of Inquiry"
        title="Questions worth answering."
        description="Four fronts the lab works — each chosen because the group is structurally positioned to answer it better than anyone outside."
        rhythm="default"
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {INQUIRIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80} animation="rise">
              <div className="border-border flex h-full flex-col gap-3.5 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                  {item.index}
                </span>
                <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── Method ─── */}
      <Section
        id="method"
        eyebrow="The Method"
        title="Explore. Validate. Spin out."
        description="A pipeline that keeps experimentation cheap and graduation strict — the difference between a lab and a hobby."
        rhythm="default"
        surface="veil"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {METHOD.map((step, i) => (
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
        title="Bring the question."
        description="Labs takes on research collaborations, prototype commissions, and ideas with evidence behind them — experiment first, capital second."
        primaryLabel="Start a Conversation"
        primaryHref="/contact?intent=partnership"
        secondaryLabel="See the Criteria"
        secondaryHref="#graduation"
      />

      {/* ─── Graduation criteria ─── */}
      <Section id="graduation" rhythm="default">
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <Reveal animation="fade">
              <span className="t-eyebrow">Ideas That Graduate</span>
            </Reveal>
            <Reveal
              as="h2"
              delay={60}
              animation="rise"
              className="t-h2 text-foreground is-balanced mt-4"
            >
              Three tests before anything becomes a business.
            </Reveal>
            <Reveal delay={120} animation="rise">
              <p className="t-body-lg t-muted mt-5 max-w-[30rem] leading-relaxed">
                Experiments are cheap by design. Companies are not. Between the two sits a threshold
                that only evidence crosses.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <ul className="flex list-none flex-col gap-0 p-0">
              {GRADUATION.map((criterion, i) => (
                // `as="li"` keeps the item a direct child of the <ul> — a <div>
                // wrapper would break the list structure (axe `list`/`listitem`,
                // Phase 13).
                <Reveal
                  key={criterion}
                  as="li"
                  delay={i * 80}
                  animation="rise"
                  className="border-border flex items-start gap-4 border-t py-6"
                >
                  <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                    0{i + 1}
                  </span>
                  <span className="t-body text-foreground-muted leading-relaxed">
                    {criterion}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FAQBlock
        id="questions"
        title="Before you bring the question."
        description="What the lab is for, how ideas move through it, and what they have to prove."
        items={LABS_FAQ}
      />

      <DivisionLinks current="labs" />

      <GroupCta
        title="Build the future with Labs."
        description="Research collaboration, prototype commissions, or a product idea worth testing — the lab answers both."
        primaryLabel="Talk to the Group"
        primaryHref="/contact?intent=partnership"
        secondaryLabel="Ventures"
        secondaryHref="/ventures"
      />
    </>
  );
}
