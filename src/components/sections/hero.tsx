"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { DIVISIONS } from "@/data/divisions";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Logo } from "@/components/layout/logo";

/** Proof index — structural, checkable facts. The plate states evidence, not
 *  a fourth repetition of the division list (nav, strip, and index own that). */
const PROOF_STATS = [
  { value: "04", label: "Divisions" },
  { value: "01", label: "Engineering standard" },
  { value: "100%", label: "Credentials verifiable" },
];

/**
 * Home hero — the group's opening statement.
 *
 * Composition: a two-column editorial spread. Left, the headline set in mask
 * reveals (lines rise from behind their own baseline — the Stripe/Apple move);
 * right, the "group plate": a graphite lookbook cover carrying the monogram
 * and the group's proof index, which parallaxes away as the page scrolls.
 *
 * Motion is scroll-driven only: no first-load entrance competes with LCP.
 * `prefers-reduced-motion` collapses the parallax to static.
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
      className="relative isolate flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden"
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

      <Container className="relative w-full py-20 sm:py-24 lg:py-28">
        <div
          className="hero-content grid grid-cols-12 items-center gap-10 lg:gap-8 xl:gap-14"
        >
          {/* ─── Left — the statement ─── */}
          <div className="col-span-12 flex flex-col gap-7 lg:col-span-7 xl:col-span-7">
            <div
              className="flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[rgb(var(--token-accent)/0.45)]" aria-hidden />
              <span className="t-overline text-foreground-muted text-[0.6875rem]">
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
              projects and mentorship for students. One standard: precision in everything we build.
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

          {/* ─── Right — the group plate ─── */}
          <div className="hero-plate col-span-12 hidden lg:col-span-5 lg:block">
            <div className="h-full">
              <GroupPlate />
            </div>
          </div>
        </div>
      </Container>

      {/* ─── Division strip — the group shape, stated quietly ─── */}
      <nav aria-label="Divisions" className="absolute inset-x-0 bottom-0">
        <div className="border-hairline border-t">
          <Container>
            <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-3 p-0 py-4 sm:grid-cols-4 sm:gap-0">
              {DIVISIONS.map((division) => (
                <li key={division.href} className="min-w-0">
                  <Link href={division.href} className="group flex items-baseline gap-2.5 sm:gap-3">
                    <span className="t-num-tabular text-foreground-subtle font-mono text-[0.625rem] tracking-widest">
                      {division.index}
                    </span>
                    <span className="t-caption text-foreground-muted group-hover:text-foreground truncate transition-colors">
                      {division.shortName}
                    </span>
                    <Icon
                      icon={ArrowRight}
                      size="xs"
                      aria-hidden
                      className="text-foreground-decorative -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </nav>
    </section>
  );
}

/** The graphite "lookbook cover" — monogram over the proof index. */
function GroupPlate() {
  return (
    <Link
      href="/companies"
      // No `aria-label` here: axe `label-content-name-mismatch` (Phase 13)
      // requires the accessible name to contain the link's visible text, and the
      // plate's visible text is its proof rows. The name therefore comes from
      // content — prefixed with the destination so the link's purpose is stated
      // before the plate's own contents.
      className="group relative mx-auto block aspect-[4/5] w-full max-w-[24.5rem] overflow-hidden rounded-2xl border border-border bg-[rgb(var(--token-surface)/0.72)] shadow-[var(--shadow-premium-card)] backdrop-blur-sm"
    >
      <span className="sr-only">Our Companies — </span>

      {/* Inset top highlight — the luxury tell */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
      />

      <span className="flex h-full flex-col">
        <span className="flex items-center justify-between border-b border-border px-6 py-4">
          <span className="t-overline text-foreground-muted text-[0.5625rem]">Shribhuti Group</span>
          {/* Whitespace-only text between flex children is not rendered, but it
              keeps the read-out as "Shribhuti Group AI + EDUCATION" instead of the
              run-together "Shribhuti GroupAI + EDUCATION" (Phase 13). */}
          {" "}
          <span className="t-num-tabular text-foreground-subtle font-mono text-[0.5625rem] tracking-widest">
            AI + EDUCATION
          </span>
        </span>
        {" "}

        <span className="relative flex flex-1 items-center justify-center">
          <span
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgb(255_255_255/0.05),transparent_70%)]"
          />
          <span className="ease-standard relative transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
            <Logo markOnly width={172} animated />
          </span>
        </span>
        {" "}

        <span className="flex flex-col border-t border-border">
          {PROOF_STATS.map((stat) => (
            <span
              key={stat.label}
              className="flex items-baseline gap-3 border-b border-border px-6 py-3.5 last:border-b-0"
            >
              <span className="t-num-tabular text-foreground-subtle font-mono text-[0.625rem] tracking-widest">
                {stat.value}
              </span>
              {" "}
              <span className="t-caption text-foreground-muted group-hover:text-foreground transition-colors">
                {stat.label}
              </span>
              {/* Separates this row from the next one in the link's read-out. */}
              {" "}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
