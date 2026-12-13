import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";

export interface Capability {
  index: string;
  /** Anchor slug — this capability's permanent address under `/technology`. */
  slug: string;
  title: string;
  outcome: string;
  value: string;
}

/**
 * The group's six enterprise capabilities — presented as products with
 * outcomes, not as an agency service menu. `value` is the business result;
 * `outcome` is what the system does. Both are written for a buyer who signs
 * budgets, not for a developer who files tickets. Each slug is a real,
 * linkable anchor — capabilities are entry points, not list items.
 */
export const CAPABILITIES: Capability[] = [
  {
    index: "01",
    slug: "ai-systems",
    title: "AI Systems",
    outcome:
      "Agents, retrieval, and decision support deployed inside real operations — with audit trails and human oversight.",
    value: "Cycle time down, judgment scaled.",
  },
  {
    index: "02",
    slug: "workflow-automation",
    title: "Workflow Automation",
    outcome:
      "Processes that run from request to resolution across the systems you already own — no rip and replace.",
    value: "Manual effort removed, fewer avoidable errors.",
  },
  {
    index: "03",
    slug: "enterprise-software",
    title: "Enterprise Software",
    outcome:
      "Applications shaped around how your business actually works, engineered for the decade, not the demo.",
    value: "Fewer workarounds, one source of truth.",
  },
  {
    index: "04",
    slug: "data-intelligence",
    title: "Data Intelligence",
    outcome:
      "Pipelines, warehouses, and reporting that turn scattered records into a single, trusted picture.",
    value: "Faster decisions, defensible numbers.",
  },
  {
    index: "05",
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    outcome:
      "Infrastructure that scales quietly — secure by default, observable end to end, cost-aware by design.",
    value: "Predictable spend, no surprise outages.",
  },
  {
    index: "06",
    slug: "business-integration",
    title: "Business Integration",
    outcome:
      "ERP, CRM, and legacy estates connected with phased cutovers and zero operational drama.",
    value: "Systems that finally speak to each other.",
  },
];

interface CapabilityGridProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: Capability[];
  href?: string;
  linkLabel?: string;
}

/**
 * `CapabilityGrid` — a three-column capability field with hairline framing.
 * Each tile states what the system does, then the business result — in that
 * order, because executives read outcomes second and remember them first.
 */
export function CapabilityGrid({
  eyebrow = "Technology Services",
  title = "Enterprise capability, delivered as product.",
  description = "Six capabilities that move business outcomes — engineered, operated, and supported to an enterprise standard.",
  items = CAPABILITIES,
  href = "/technology",
  linkLabel = "Explore technology",
}: CapabilityGridProps) {
  return (
    <section id="technology" aria-labelledby="technology-title" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-[var(--section-gap)]">
        <header className="mb-12 flex max-w-[46rem] flex-col gap-4 md:mb-16">
          <Reveal animation="fade">
            <span className="t-eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="t-h2 text-foreground is-balanced">
            {title}
          </Reveal>
          <Reveal delay={120} animation="rise">
            <p className="t-body-lg t-muted max-w-[36rem] leading-relaxed">{description}</p>
          </Reveal>
        </header>

        <ul className="border-border bg-border grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border p-0 md:grid-cols-2 lg:grid-cols-3">
          {items.map((capability, i) => (
            <Reveal
              key={capability.title}
              as="li"
              delay={(i % 3) * 70}
              animation="fade"
              className="bg-surface"
            >
              <Link
                href={`/technology#${capability.slug}`}
                id={capability.slug}
                className="group hover:bg-surface-overlay relative flex h-full flex-col gap-4 p-6 transition-colors duration-300 motion-reduce:transition-none md:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className="t-num-tabular text-foreground-subtle font-mono text-[0.6875rem] tracking-[0.18em]">
                    {capability.index}
                  </span>
                  <span
                    aria-hidden
                    className="bg-accent/40 h-px w-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </span>
                <h3 className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                  {capability.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{capability.outcome}</p>
                <p className="t-caption text-foreground-subtle mt-auto flex items-center gap-2 pt-2 leading-snug">
                  <span
                    aria-hidden
                    className="inline-block size-1 shrink-0 rounded-full bg-[rgb(var(--token-iris))]"
                  />
                  {capability.value}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100} animation="fade">
          <Link
            href={href}
            className="group text-foreground t-body-sm mt-8 inline-flex items-center gap-2 font-medium"
          >
            {linkLabel}
            <Icon
              icon={ArrowRight}
              size="xs"
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
