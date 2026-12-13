import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Bot, Code2, Database, Workflow } from "lucide-react";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, FeatureGrid, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { DivisionLinks } from "@/components/sections/division-links";
import { GroupCta } from "@/components/sections/group-cta";
import { FAQBlock } from "@/components/sections/faq-block";
import { SectionIndex } from "@/components/ui/section-index";
import { INTERNSHIP_FAQ } from "@/data/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Virtual Internships",
  description:
    "Virtual internships and career-readiness programs for students, with real projects, mentorship, and verifiable credentials across AI/ML, Web, Data, and Automation.",
  path: "/internships",
});

const internshipFaqJsonLd = faqSchema(INTERNSHIP_FAQ);

const PROGRAM = [
  {
    title: "Real projects",
    description:
      "Build work that can be reviewed, presented, and defended — not a sequence of tutorial exercises.",
    icon: Code2,
  },
  {
    title: "Mentorship",
    description:
      "Receive guidance on scope, implementation, and review while developing professional engineering judgment.",
    icon: Bot,
  },
  {
    title: "Verifiable credentials",
    description:
      "Completed work can be issued a certificate with a verification QR that employers can check publicly.",
    icon: BadgeCheck,
  },
];

const TRACKS = [
  {
    title: "AI/ML",
    description: "Applied machine learning, intelligent features, and responsible model integration.",
    icon: Bot,
  },
  {
    title: "Web",
    description: "Accessible, production-minded web applications and the systems behind them.",
    icon: Code2,
  },
  {
    title: "Data",
    description: "Structured data work, analysis, pipelines, and decision-ready reporting.",
    icon: Database,
  },
  {
    title: "Automation",
    description: "Workflow automation that connects tools and removes repetitive operations.",
    icon: Workflow,
  },
];

const JOURNEY = [
  {
    index: "01",
    title: "Apply",
    body: "Share your background, interests, and the kind of work you want to build.",
  },
  {
    index: "02",
    title: "Scope the project",
    body: "Define a useful outcome, a realistic boundary, and the standard the work must meet.",
  },
  {
    index: "03",
    title: "Build with mentorship",
    body: "Implement, review, and refine the project with guidance through the hard decisions.",
  },
  {
    index: "04",
    title: "Present and verify",
    body: "Present the finished work and receive a credential with a publicly checkable verification QR.",
  },
];

const PENDING_DETAILS = [
  "Program duration and cohort schedule",
  "Eligibility and selection criteria",
  "Mentor assignments and review cadence",
  "Fees, stipends, and current openings",
];

/** Virtual internships — real projects, mentorship, and verifiable experience. */
export default function InternshipsPage() {
  return (
    <>
      <JsonLd id="jsonld-internships-faq" data={internshipFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Internships", href: "/internships", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Shribhuti Internships"
        title={
          <>
            Real projects. Real mentorship.{" "}
            <em className="font-serif text-[1.06em] font-normal italic">Verifiable experience.</em>
          </>
        }
        description="Virtual internships and career-readiness programs for students. Build useful work, learn from review, and leave with experience that employers can check."
        metrics={[
          { label: "Format", value: "Virtual" },
          { label: "Method", value: "Project-based" },
          { label: "Credential", value: "Verifiable" },
        ]}
      />

      <SectionIndex
        items={[
          { id: "program", label: "The Program" },
          { id: "tracks", label: "Tracks" },
          { id: "journey", label: "How It Works" },
          { id: "details", label: "Details" },
          { id: "faq", label: "Questions" },
        ]}
      />

      <Section
        id="program"
        eyebrow="The Program"
        title="Learn by delivering work that matters."
        description="The program is built around three things: a real project, useful mentorship, and a credential that can be checked."
      >
        <FeatureGrid items={PROGRAM} />
      </Section>

      <Section
        id="tracks"
        eyebrow="Tracks"
        title="Choose the work you want to be ready for."
        description="Four tracks, each centered on a real project rather than passive content."
        surface="veil"
      >
        <FeatureGrid items={TRACKS} columns={2} />
      </Section>

      <Section
        id="journey"
        eyebrow="How It Works"
        title="From application to verifiable work."
        description="A simple progression: define the work, build it with guidance, and present what you delivered."
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((step, i) => (
            <Reveal key={step.index} as="li" delay={i * 80} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-3.5 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-[0.6875rem] tracking-[0.2em]">
                  {step.index}
                </span>
                <h3 className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120} animation="fade">
          <Link
            href="/verify"
            className="group text-foreground t-body-sm mt-10 inline-flex items-center gap-2 font-medium"
          >
            See how credential verification works
            <Icon
              icon={ArrowRight}
              size="xs"
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </Section>

      <Section
        id="details"
        eyebrow="Program Details"
        title="Operational details are being confirmed."
        description="We do not invent dates, prices, availability, or selection rules. Each item below remains explicitly pending."
        surface="veil"
      >
        <ul className="flex list-none flex-col gap-0 p-0">
          {PENDING_DETAILS.map((detail) => (
            <li key={detail} className="border-border flex flex-col gap-2 border-t py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-foreground t-body-sm">{detail}</span>
              <strong className="t-caption text-foreground-subtle font-mono tracking-wide">
                NEEDS OWNER CONFIRMATION
              </strong>
            </li>
          ))}
        </ul>
      </Section>

      <FAQBlock
        id="faq"
        title="Before you apply."
        description="Projects, mentorship, tracks, and verification — the practical questions."
        items={INTERNSHIP_FAQ}
      />

      <DivisionLinks current="internships" />

      <GroupCta
        title="Build experience you can prove."
        description="Apply for a virtual internship with real projects and mentorship, or check an existing credential."
        primaryLabel="Apply for an internship"
        primaryHref="/contact?intent=education"
        secondaryLabel="Verify a credential"
        secondaryHref="/verify"
      />
    </>
  );
}
