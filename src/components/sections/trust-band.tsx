import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { TRUST_STATS } from "@/data/trust";

/**
 * `TrustBand` — the proof register, placed directly under the hero.
 *
 * The group is young; trust is therefore built from structural facts a
 * visitor can check on this domain (division count, one engineering
 * standard, credentials checkable at /verify) rather than from logos or
 * figures the site cannot substantiate. One quiet fade in — no animated
 * counters, no marquee. Restraint is the credibility signal.
 */
export function TrustBand() {
  return (
    <section aria-label="Trust" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-7 md:py-9">
        <Reveal animation="fade">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 md:gap-x-10">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="flex min-w-0 flex-col gap-1.5">
                  <dt className="t-caption t-subtle tracking-[0.14em] uppercase">{stat.label}</dt>
                  <dd className="text-foreground text-lg font-medium tracking-[-0.015em]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/verify"
              className="group text-foreground t-body-sm inline-flex shrink-0 items-center gap-2 font-medium"
            >
              Verify a credential
              <Icon
                icon={ArrowRight}
                size="xs"
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
