import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { ENGAGEMENT, POSTURE } from "@/data/trust";

/**
 * `OperatingStandard` — how the group works, on the homepage.
 *
 * The empirical backbone of the "global standard" claim: three phases that
 * remove risk before it becomes expensive, and the four controls that ship
 * with every system regardless of size. Data is imported from
 * `@/data/trust` so the home page and `/technology` can never state
 * different standards.
 */
export function OperatingStandard() {
  return (
    <Section
      id="standard"
      eyebrow="The Standard"
      title="The same standard in every system."
      description="Every engagement runs the same three phases — and every build ships with the same four controls, regardless of size or division."
      rhythm="default"
      surface="veil"
    >
      <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
        {ENGAGEMENT.map((phase, i) => (
          <Reveal key={phase.index} as="li" delay={i * 90} animation="rise">
            <div className="border-border-strong flex h-full flex-col gap-4 border-t pt-6">
              <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                {phase.index}
              </span>
              <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                {phase.title}
              </h3>
              <p className="t-body-sm t-muted leading-relaxed">{phase.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="border-border mt-12 grid grid-cols-1 gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {POSTURE.map((item, i) => (
          <Reveal key={item.title} delay={i * 60} animation="fade">
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground text-base font-medium tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="t-body-sm t-muted leading-relaxed">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80} animation="fade">
        <Link
          href="/technology#posture"
          className="group text-foreground t-body-sm mt-10 inline-flex min-h-11 items-center gap-2 font-medium"
        >
          See the full operating posture
          <Icon
            icon={ArrowRight}
            size="xs"
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
