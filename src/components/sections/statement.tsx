import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";

/**
 * Spine statement — `Technology. Talent. Transformation.`
 *
 * The group's three-word thesis, set as an editorial spread: a quiet left
 * margin (section marker) against the display statement on the right. The
 * final word carries the single serif italic the brand allows itself.
 */
export function Statement() {
  return (
    <section id="statement" aria-labelledby="statement-title" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-[var(--section-gap)]">
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-4">
            <Reveal animation="fade">
              <span className="t-eyebrow">The Group</span>
            </Reveal>
            <Reveal delay={80} animation="fade" className="mt-6 hidden lg:block">
              <p className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em] uppercase">
                01 / Positioning
              </p>
              <p className="t-body-sm t-muted mt-4 max-w-[16rem] leading-relaxed">
                A technology-driven business group. Four divisions, one standard, a long horizon.
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <Reveal as="h2" delay={60} className="t-display-3 text-foreground is-balanced">
              Technology. Talent.{" "}
              <em className="font-serif text-[1.08em] font-normal tracking-[-0.015em] italic">
                Transformation.
              </em>
            </Reveal>

            <Reveal delay={140} animation="rise">
              <p className="t-body-lg t-muted mt-8 max-w-[38rem] leading-[1.65]">
                Shribhuti Group creates intelligent technology, develops practical talent, and
                builds scalable ventures. We build systems enterprises rely on, talent the industry
                is ready for, and companies designed to outlast us — operated to a single standard
                across the group.
              </p>
            </Reveal>

            <Reveal delay={220} animation="rise">
              <Link
                href="/about"
                className="group text-foreground t-body-sm mt-8 inline-flex items-center gap-2 font-medium"
              >
                Who we are
                <Icon
                  icon={ArrowRight}
                  size="xs"
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
