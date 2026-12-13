import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { buildPageMetadata } from "@/lib/page-metadata";
import { blogSchema } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/site-url";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb } from "@/components/layout/page-primitives";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { GroupCta } from "@/components/sections/group-cta";
import { DivisionLinks } from "@/components/sections/division-links";
import { INSIGHTS, formatInsightDate } from "@/data/insights";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Essays from Shribhuti Group on how the group builds, operates, and verifies — thesis, engineering standards, and credential practice, published in full.",
  path: "/insights",
});

/** Every post as a BlogPosting node — the hub is the publisher of record. */
const insightsJsonLd = blogSchema(
  INSIGHTS.map((post) => ({
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/insights/${post.slug}`),
    datePublished: post.publishedAt,
    author: { name: site.legalName, type: "Organization" as const },
    image: absoluteUrl(site.ogImage),
  })),
);

/**
 * INSIGHTS — the editorial index.
 *
 * Rows, not cards: date · headline · standfirst, in the register of a
 * journal's contents page. Server-rendered from `src/data/insights`, so the
 * listing, the homepage teaser, and the schema payload cannot drift.
 */
export default function InsightsPage() {
  return (
    <>
      <JsonLd id="jsonld-insights" data={insightsJsonLd} />

      <Container className="pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights", current: true },
          ]}
        />
      </Container>

      {/* ─── Minimal hero ─── */}
      <Container className="pt-14 pb-12 md:pt-20 md:pb-14">
        <div className="max-w-[44rem]">
          <Reveal animation="fade">
            <span className="t-eyebrow">Insights</span>
          </Reveal>
          <Reveal as="h1" delay={60} className="t-display-2 text-foreground is-balanced mt-5">
            Notes from the{" "}
            <em className="font-serif text-[1.06em] font-normal italic">group.</em>
          </Reveal>
          <Reveal
            as="p"
            delay={130}
            className="t-body-lg t-muted mt-6 max-w-[36rem] leading-[1.65]"
          >
            The reasoning behind the pages — how the group builds, operates, and verifies. Written to
            be read, tested, and quoted.
          </Reveal>
        </div>
      </Container>

      {/* ─── Index ─── */}
      <Container className="pb-[var(--section-gap)]">
        <ul className="border-border border-b list-none p-0">
          {INSIGHTS.map((post, i) => (
            <Reveal key={post.slug} as="li" delay={i * 70} animation="fade">
              <Link
                href={`/insights/${post.slug}`}
                className="group border-border flex flex-col gap-2.5 border-t py-7 md:flex-row md:gap-10"
              >
                <span className="flex shrink-0 flex-col gap-1 md:w-[12.5rem]">
                  <span className="t-caption t-subtle tracking-[0.14em] uppercase">
                    {post.category}
                  </span>
                  <span className="t-caption t-subtle">
                    {formatInsightDate(post.publishedAt)} · {post.readingTime}
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-2">
                  <span className="text-foreground text-[1.375rem] font-medium tracking-[-0.02em] is-balanced md:text-[1.5rem]">
                    {post.title}
                  </span>
                  <span className="t-body t-muted max-w-[38rem] leading-relaxed">
                    {post.description}
                  </span>
                  <span className="text-foreground inline-flex items-center gap-1.5 pt-1 text-[0.8125rem] font-medium">
                    Read the essay
                    <Icon
                      icon={ArrowRight}
                      size="xs"
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>

      <DivisionLinks />

      <GroupCta />
    </>
  );
}
