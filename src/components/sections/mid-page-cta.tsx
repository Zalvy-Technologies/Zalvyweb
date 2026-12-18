import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";

interface MidPageCtaProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

/**
 * `MidPageCta` — the stage-aware conversion band.
 *
 * Long pages currently ask once, at the very end. This band catches the
 * reader who is convinced halfway through: a short declarative line, one
 * primary action (engage), one secondary action (evaluate further). Copy is
 * supplied per page so the verb matches the reader's stage — the component
 * only owns the frame, never the message.
 */
export function MidPageCta({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: MidPageCtaProps) {
  return (
    <section aria-labelledby="mid-cta-title" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-14 md:py-16">
        <Reveal animation="rise">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="flex max-w-[36rem] flex-col gap-3">
              <h2
                id="mid-cta-title"
                className="text-foreground text-2xl font-medium tracking-[-0.02em] is-balanced md:text-[1.75rem]"
              >
                {title}
              </h2>
              <p className="t-body t-muted leading-relaxed">{description}</p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button asChild variant="primary" size="lg" className="group">
                <Link href={primaryHref} data-analytics-event="mid_cta_primary">
                  {primaryLabel}
                  <Icon
                    icon={ArrowRight}
                    size="xs"
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={secondaryHref} data-analytics-event="mid_cta_secondary">
                  {secondaryLabel}
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
