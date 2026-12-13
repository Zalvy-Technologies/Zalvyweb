import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { buildPageMetadata } from "@/lib/page-metadata";
import { blogSchema } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/site-url";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb } from "@/components/layout/page-primitives";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { GroupCta } from "@/components/sections/group-cta";
import { DivisionLinks } from "@/components/sections/division-links";
import { INSIGHTS, formatInsightDate, getInsight } from "@/data/insights";

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

/** Static paths from the typed collection — no CMS, no dynamic fallback. */
export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/insights/${post.slug}`,
  });
}

/**
 * INSIGHT ESSAY — one route per post in `src/data/insights`.
 *
 * Server component throughout: the essay body is static content, so the
 * critical path stays JavaScript-light and the page ships with its own
 * BlogPosting schema and canonical URL.
 */
export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const postJsonLd = blogSchema([
    {
      headline: post.title,
      description: post.description,
      url: absoluteUrl(`/insights/${post.slug}`),
      datePublished: post.publishedAt,
      author: { name: site.legalName, type: "Organization" },
      image: absoluteUrl(site.ogImage),
    },
  ]);

  return (
    <>
      <JsonLd id={`jsonld-insight-${post.slug}`} data={postJsonLd} />

      <Container className="pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: post.title, href: `/insights/${post.slug}`, current: true },
          ]}
        />
      </Container>

      <Container className="pt-12 pb-16 md:pt-16">
        <article className="mx-auto flex max-w-[46rem] flex-col">
          <header className="border-border flex flex-col gap-5 border-b pb-10">
            <Reveal animation="fade">
              <span className="t-eyebrow">{post.category}</span>
            </Reveal>
            <Reveal as="h1" delay={60} className="t-display-3 text-foreground is-balanced">
              {post.title}
            </Reveal>
            <Reveal delay={120} animation="rise">
              <p className="t-body-lg t-muted leading-[1.65]">{post.description}</p>
            </Reveal>
            <Reveal delay={160} animation="fade">
              <p className="t-caption t-subtle tracking-[0.14em] uppercase">
                {formatInsightDate(post.publishedAt)} · {post.readingTime}
              </p>
            </Reveal>
          </header>

          <div className="mt-10 flex flex-col gap-10">
            {post.sections.map((section) => (
              <Reveal key={section.heading} animation="rise" className="flex flex-col gap-4">
                <h2 className="text-foreground text-[1.375rem] font-medium tracking-[-0.02em] is-balanced md:text-[1.5rem]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="t-body-lg t-muted leading-[1.7]">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>
        </article>
      </Container>

      <DivisionLinks />

      <GroupCta />
    </>
  );
}
