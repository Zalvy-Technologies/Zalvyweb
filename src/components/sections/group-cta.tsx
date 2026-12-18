import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";

interface GroupCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * `GroupCta` — the closing panel of any page: one declarative headline, one
 * paragraph, exactly two paths (explore the group / engage the group).
 *
 * The default primary action carries the group-stage lead intent (Phase 6):
 * pages at a division stage override `primaryHref` with their own stage's
 * `?intent=`, so every route to `/contact` opens the form preselected.
 */
export function GroupCta({
  title = "Build with Shribhuti.",
  description = "Start a project with our technology team, or apply for a virtual internship with real projects and mentorship.",
  primaryLabel = "Start a project",
  primaryHref = "/contact?intent=enterprise",
  secondaryLabel = "Apply for an internship",
  secondaryHref = "/internships",
}: GroupCtaProps) {
  return (
    <section aria-labelledby="group-cta-title" className="relative">
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-[var(--section-gap)]">
        <Reveal animation="rise">
          <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-8 md:p-14">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgb(255_255_255/0.05),transparent_70%)]"
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
              <h2 id="group-cta-title" className="text-foreground t-h2 is-balanced font-[560]">
                {title}
              </h2>
              <p className="t-body-lg t-muted max-w-xl">{description}</p>
              <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
                <MagneticButton>
                  <Button asChild variant="primary" size="lg" className="group min-w-[13rem]">
                    <Link href={primaryHref}>
                      {primaryLabel}
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                </MagneticButton>
                <Button asChild variant="secondary" size="lg" className="min-w-[13rem]">
                  <Link href={secondaryHref}>{secondaryLabel}</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
