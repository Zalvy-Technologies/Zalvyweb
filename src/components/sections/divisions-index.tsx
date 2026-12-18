import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { DIVISIONS } from "@/data/divisions";

/**
 * `DivisionsIndex` — the group's operating companies as an annual-report
 * index rather than a card grid: numbered rows, hairline rules, one wash of
 * hover. Editorial rhythm signals institution; card grids signal template.
 */
export function DivisionsIndex({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="companies" aria-labelledby="companies-title" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-[var(--section-gap)]">
        {showHeader ? (
          <header className="mb-12 flex max-w-[46rem] flex-col gap-4 md:mb-16">
            <Reveal animation="fade">
              <span className="t-eyebrow">Our Companies</span>
            </Reveal>
            <Reveal as="h2" delay={60} className="t-h2 text-foreground is-balanced">
              Four divisions. One group.
            </Reveal>
            <Reveal delay={120} animation="rise">
              <p className="t-body-lg t-muted max-w-[36rem] leading-relaxed">
                Each division owns a discipline. Together they cover the full arc — from building
                the technology, to developing the people who run it, to founding the companies that
                will use it next.
              </p>
            </Reveal>
          </header>
        ) : null}

        <div className="border-border border-b">
          {DIVISIONS.map((division, i) => (
            <Reveal key={division.href} delay={i * 70} animation="rise">
              <Link href={division.href} className="group border-border relative block border-t">
                {/* Hover wash — sweeps in from the left */}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(90deg,rgb(var(--token-iris)/0.06),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:group-hover:opacity-0"
                />
                <span className="relative grid grid-cols-12 items-baseline gap-x-4 gap-y-3 py-7 md:py-9">
                  <span className="t-num-tabular text-foreground-subtle group-hover:text-foreground col-span-2 font-mono text-xs tracking-[0.18em] transition-colors md:col-span-1">
                    {division.index}
                  </span>

                  <span className="col-span-10 md:col-span-5">
                    <span className="text-foreground block text-xl font-medium tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 md:text-2xl">
                      {division.name}
                    </span>
                    <span className="t-body-sm t-muted mt-1.5 block leading-snug">
                      {division.headline}
                    </span>
                  </span>

                  <span className="col-span-12 flex flex-wrap gap-2 md:col-span-5 md:justify-end">
                    {division.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className="t-caption text-foreground-muted border-border bg-surface/50 rounded-full border px-3 py-1 tracking-wide"
                      >
                        {capability}
                      </span>
                    ))}
                  </span>

                  <span className="col-span-12 flex md:col-span-1 md:justify-end">
                    <span className="border-border-strong text-foreground-muted group-hover:border-accent group-hover:text-foreground inline-flex size-9 items-center justify-center rounded-full border transition-all duration-300 md:size-10">
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} animation="fade">
          <Link
            href="/companies"
            className="group text-foreground t-body-sm mt-8 inline-flex items-center gap-2 font-medium"
          >
            View the full ecosystem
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
