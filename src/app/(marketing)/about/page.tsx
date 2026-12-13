import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema, graphSchema, organizationSchema, websiteSchema } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, CtaCard, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { FAQBlock } from "@/components/sections/faq-block";
import { ABOUT_FAQ } from "@/data/faq";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Who We Are",
  description:
    "Shribhuti Group is a premium technology and education company — building AI software and intelligent automation for business, and virtual internships with real projects and mentorship for students.",
  path: "/about",
});

const aboutJsonLd = graphSchema([organizationSchema(), websiteSchema()]);

/** The visible FAQ below and its schema are fed by one array (G10, Phase 11). */
const aboutFaqJsonLd = faqSchema(ABOUT_FAQ);

const PHILOSOPHY = [
  {
    word: "Technology.",
    body: "Intelligent systems engineered for production, not for the demo — AI, automation, software, and integration held to one engineering standard across every division.",
  },
  {
    word: "Talent.",
    body: "Capability grown deliberately. Practical, project-based development that produces engineers and professionals the industry is ready to rely on from day one.",
  },
  {
    word: "Transformation.",
    body: "What the group learns, it compounds. Proven capability becomes new ventures — companies designed to scale the work beyond the walls that created it.",
  },
];

/**
 * WHO WE ARE — the group's self-definition.
 *
 * Mission and vision are stated as institutions state them: short, declarative,
 * and specific about what is being built. The spine statement (Technology.
 * Talent. Transformation.) anchors the philosophy section; the founder appears
 * once, as the author of the horizon.
 */
export default function AboutPage() {
  return (
    <>
      <JsonLd id="jsonld-about" data={aboutJsonLd} />
      <JsonLd id="jsonld-about-faq" data={aboutFaqJsonLd} />
      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Who We Are", href: "/about", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Who We Are"
        title={
          <>
            Technology. Talent.{" "}
            <em className="font-serif text-[1.06em] font-normal italic">Transformation.</em>
          </>
        }
        description="Shribhuti Group is a premium technology and education company. We build AI software and intelligent automation for business, and virtual internships with real projects and mentorship for students."
        metrics={[
          { label: "Focus", value: "AI + Education" },
          { label: "Divisions", value: "04" },
          { label: "Standard", value: "One group" },
          { label: "Audiences", value: "Business + students" },
        ]}
      />

      {/* ─── Mission & Vision ─── */}
      <Section id="mission" eyebrow="Mission & Vision" rhythm="default">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal animation="rise">
            <div className="border-border bg-surface-raised/60 relative flex h-full flex-col gap-5 rounded-2xl border p-7 md:p-9">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
              />
              <p className="t-overline text-foreground-muted">Mission</p>
              <h2 className="text-foreground text-[1.5rem] font-medium tracking-[-0.02em] md:text-[1.75rem]">
                Apply intelligence without losing precision.
              </h2>
              <p className="t-body t-muted leading-relaxed">
                We build AI software and intelligent automation for business, and virtual
                internships with real projects and mentorship for students. Useful systems and
                verifiable experience matter more than presentation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} animation="rise">
            <div className="border-border bg-surface-raised/60 relative flex h-full flex-col gap-5 rounded-2xl border p-7 md:p-9">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
              />
              <p className="t-overline text-foreground-muted">Vision</p>
              <h2 className="text-foreground text-[1.5rem] font-medium tracking-[-0.02em] md:text-[1.75rem]">
                Intelligence without limits.
              </h2>
              <p className="t-body t-muted leading-relaxed">
                Possibility means little without precision. Shribhuti Group is built to expand:
                new ventures will inherit the same engineering standard, the same focus on useful
                work, and the same respect for evidence.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ─── Philosophy ─── */}
      <Section
        id="philosophy"
        eyebrow="Philosophy"
        title="Three words govern everything the group does."
        description="Every division, every build, and every hire answers to the same spine. If it does not serve technology, talent, or transformation — it does not ship."
        rhythm="default"
        surface="veil"
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          {PHILOSOPHY.map((item, i) => (
            <Reveal key={item.word} delay={i * 90} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-4 border-t pt-6">
                <h3 className="text-foreground font-serif text-[1.5rem] font-normal tracking-[-0.01em] italic">
                  {item.word}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── Founder ─── */}
      <Section id="founder" eyebrow="Founder" rhythm="default">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <Reveal as="h2" animation="rise" className="t-h2 text-foreground is-balanced">
              Founded on a single conviction: capability compounds.
            </Reveal>
            <Reveal delay={90} animation="rise">
              <div className="t-body-lg t-muted mt-7 flex max-w-[38rem] flex-col gap-5 leading-[1.65]">
                <p>
                  {site.legalName} was founded by {site.founder} to prove a simple idea — that a
                  technology company, a talent platform, and a venture builder are stronger together
                  than apart. The technology informs the curriculum. The curriculum produces the
                  engineers. The engineers build the next company.
                </p>
                <p>
                  That loop — systems, talent, ventures — is the group&rsquo;s structural advantage,
                  and the reason Shribhuti is organized as a group rather than a studio.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={140} animation="rise">
              <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-2xl border p-7 md:p-8">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
                />
                <p className="text-foreground font-serif text-[1.25rem] leading-[1.5] italic md:text-[1.375rem]">
                  Technology for business. Experience for students. New ventures on the same
                  standard.
                </p>
                <div className="border-border mt-7 flex flex-col gap-1 border-t pt-5">
                  <p className="text-foreground t-body-sm font-medium">{site.founder}</p>
                  <p className="t-caption t-subtle tracking-[0.14em] uppercase">
                    Founder, {site.legalName}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <FAQBlock
        id="questions"
        title="Before you ask who we are."
        description="The group, its founding, and how one standard runs through four divisions."
        items={ABOUT_FAQ}
      />

      <CtaCard
        title="See what the group is building."
        description="Four divisions, one standard. Explore the companies that make up Shribhuti Group — or start a conversation with us directly."
        primary={
          <Button asChild variant="primary" size="lg" className="group">
            <Link href="/companies">
              Our Companies
              <Icon
                icon={ArrowRight}
                size="xs"
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        }
        secondary={
          <Button asChild variant="secondary" size="lg">
            <Link href="/contact?intent=partnership">Partner With Us</Link>
          </Button>
        }
      />
    </>
  );
}
