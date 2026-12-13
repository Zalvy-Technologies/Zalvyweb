import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { INSIGHTS, formatInsightDate } from "@/data/insights";

/**
 * `InsightsTeaser` — the homepage window into the publishing surface.
 *
 * Three latest essays as editorial rows (date · title · standfirst), not
 * cards: the list must read as a journal index, because that is what makes a
 * young institution look like it thinks in public. Links to `/insights`.
 */
export function InsightsTeaser() {
  const latest = INSIGHTS.slice(0, 3);

  return (
    <Section
      id="insights"
      eyebrow="Insights"
      title="Read the reasoning."
      description="The group's thesis, engineering standards, and credential system — published in full, so the arguments can be checked."
      rhythm="default"
    >
      <ul className="border-border border-b list-none p-0">
        {latest.map((post, i) => (
          <Reveal key={post.slug} as="li" delay={i * 70} animation="fade">
            <Link
              href={`/insights/${post.slug}`}
              className="group border-border flex flex-col gap-2 border-t py-6 md:flex-row md:items-baseline md:gap-8"
            >
              <span className="t-caption t-subtle shrink-0 md:w-[11.5rem]">
                {formatInsightDate(post.publishedAt)}
              </span>
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                  {post.title}
                </span>
                <span className="t-body-sm t-muted leading-relaxed">{post.description}</span>
              </span>
              <Icon
                icon={ArrowRight}
                size="xs"
                aria-hidden
                className="text-foreground-decorative hidden shrink-0 transition-transform duration-200 group-hover:translate-x-1 md:block"
              />
            </Link>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={80} animation="fade">
        <Link
          href="/insights"
          className="group text-foreground t-body-sm mt-8 inline-flex items-center gap-2 font-medium"
        >
          All insights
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
