import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { DIVISIONS, type DivisionKey } from "@/data/divisions";

/**
 * `DivisionLinks` — the horizontal journey between divisions.
 *
 * Every division page ends by showing the rest of the group, so visitors feel
 * the ecosystem instead of reading about it. The current division is marked,
 * not linked, to keep the map honest.
 */
export function DivisionLinks({ current }: { current?: DivisionKey }) {
  return (
    <section aria-label="More from the group" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-16 md:py-20">
        <Reveal animation="fade">
          <p className="t-eyebrow mb-8">Continue Through the Group</p>
        </Reveal>

        <ul className="border-border bg-border grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border p-0 sm:grid-cols-2 lg:grid-cols-4">
          {DIVISIONS.map((sibling, i) => {
            const isCurrent = sibling.key === current;
            return (
              <Reveal
                key={sibling.key}
                as="li"
                delay={i * 60}
                animation="fade"
                className="bg-surface"
              >
                {isCurrent ? (
                  <div className="flex h-full flex-col gap-2.5 p-6">
                    <span className="t-overline text-foreground-subtle text-[0.5625rem]">
                      You are here
                    </span>
                    <span className="text-foreground text-[1.0625rem] font-medium tracking-[-0.01em]">
                      Shribhuti {sibling.shortName}
                    </span>
                    <span className="t-caption text-foreground-subtle">{sibling.headline}</span>
                  </div>
                ) : (
                  <Link
                    href={sibling.href}
                    className={cn(
                      "group flex h-full flex-col gap-2.5 p-6 transition-colors duration-300",
                      "hover:bg-surface-overlay",
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="t-overline text-foreground-subtle text-[0.5625rem]">
                        Division
                      </span>
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        className="text-foreground-decorative transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="text-foreground text-[1.0625rem] font-medium tracking-[-0.01em]">
                      Shribhuti {sibling.shortName}
                    </span>
                    <span className="t-caption text-foreground-subtle">{sibling.headline}</span>
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
