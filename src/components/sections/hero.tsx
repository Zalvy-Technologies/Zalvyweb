"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Logo } from "@/components/layout/logo";

/** Proof index — structural, checkable facts. The plate states evidence, not
 *  a repetition of the division list (nav and the companies index own that). */
const PROOF_STATS = [
  { value: "04", label: "Divisions" },
  { value: "01", label: "Engineering standard" },
];

/**
 * Home hero — the group's opening statement.
 *
 * Composition: a two-column editorial spread. Left, the headline set in mask
 * reveals; right, a large champagne hairline signature over one proof register.
 * Both columns reserve their geometry in server HTML, so the draw-on animation
 * and web fonts cannot move the layout.
 *
 * Scroll parallax and the one-time draw are disabled under reduced motion.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (
      !section ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const distance = Math.max(section.offsetHeight, 1);
        const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
        section.style.setProperty("--hero-content-y", `${String(progress * 36)}px`);
        section.style.setProperty("--hero-plate-y", `${String(progress * 64)}px`);
        section.style.setProperty("--hero-bg-opacity", String(1 - Math.min(progress / 0.7, 1)));
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-headline"
      className="relative isolate flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden lg:min-h-[calc(82dvh-var(--header-h))]"
    >
      {/* ─── Atmosphere — gallery light from above, one cool edge ─── */}
      <div
        aria-hidden
        className="hero-atmosphere pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[var(--token-gradient-canvas)] opacity-70" />

        {/* Hairline grid — architectural cadence, barely there */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--token-foreground)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--token-foreground)) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage: "radial-gradient(ellipse 92% 85% at 50% 20%, #000 28%, transparent 74%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 85% at 50% 20%, #000 28%, transparent 74%)",
          }}
        />

        {/* Horizon hairline under the header */}
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-hairline),transparent)]" />

        {/* One restrained signal: electric blue, right horizon */}
        <div className="absolute top-[6%] right-[-6%] hidden h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--token-iris)/0.05),transparent_72%)] lg:block" />
      </div>

      <Container className="relative w-full py-16 sm:py-20">
        <div
          className="hero-content grid grid-cols-12 items-center gap-x-0 gap-y-10 lg:gap-8 xl:gap-14"
        >
          {/* ─── Left — the statement ─── */}
          <div className="col-span-12 flex flex-col gap-7 lg:col-span-7 xl:col-span-7">
            <div
              className="flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[rgb(var(--token-accent)/0.45)]" aria-hidden />
              <span className="t-overline text-foreground-muted text-xs">
                Shribhuti Group
              </span>
            </div>

            <h1
              id="hero-headline"
              className="text-foreground t-display-1 flex flex-col gap-[0.06em] leading-[0.94] font-[560] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block font-[300] tracking-[-0.04em]">
                  Building What
                </span>
              </span>
              {" "}
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block font-[600]">
                  Comes{" "}
                  <em className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">
                    Next.
                  </em>
                </span>
              </span>
            </h1>

            <p className="t-body-lg t-muted max-w-[34rem] text-[1.0625rem] leading-[1.6]">
              AI software and intelligent automation for business. Virtual internships with real
              projects and mentorship for students. Precision in everything we build.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <MagneticButton>
                <Button
                  asChild
                  variant="primary"
                  size="lg"
                  className="group h-[3.25rem] min-w-[15rem] font-[560] tracking-[-0.01em]"
                >
                  <Link href="/contact?intent=enterprise">
                    Start a project
                    <span className="inline-flex size-[1.4rem] items-center justify-center rounded-full bg-[rgb(var(--token-canvas)/0.10)] transition-colors group-hover:bg-[rgb(var(--token-canvas)/0.16)]">
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                      />
                    </span>
                  </Link>
                </Button>
              </MagneticButton>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="h-[3.25rem] min-w-[13rem] bg-surface-raised/40 font-[500] backdrop-blur-md"
              >
                <Link href="/internships">Apply for an internship</Link>
              </Button>
            </div>
          </div>

          {/* ─── Right — brand signature and the single proof register ─── */}
          <div className="hero-plate col-span-12 hidden lg:col-span-5 lg:block">
            <GroupPlate />
          </div>
        </div>
      </Container>

    </section>
  );
}

/** A fixed-size brand signature over the homepage's only proof register. */
function GroupPlate() {
  return (
    <div className="mx-auto flex w-full max-w-[28rem] flex-col gap-8">
      <div className="hero-signature flex aspect-[3/2] items-center justify-center" aria-hidden>
        <Logo
          markOnly
          width={384}
          height={256}
          animated
          strokeWidth={1.25}
          className="max-w-full text-[rgb(var(--token-iris))] opacity-30"
        />
      </div>

      <dl
        aria-label="Group facts"
        className="border-border m-0 grid grid-cols-2 border-y py-5"
      >
        {PROOF_STATS.map((stat) => (
          <div
            key={stat.label}
            className="hero-proof-stat border-border flex flex-col gap-2 border-l px-4 first:border-l-0 first:pl-0 last:pr-0"
          >
            <dt className="t-caption text-foreground-muted order-2">{stat.label}</dt>
            {" "}
            <dd className="t-num-tabular text-foreground order-1 m-0 font-mono text-base">
              {stat.value}
            </dd>
            {" "}
          </div>
        ))}
      </dl>
    </div>
  );
}
