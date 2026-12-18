import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    index: "01",
    title: "Systems over services",
    body: "We build what we can operate — platforms, products, and standards that outlive any single engagement. Deliverables are temporary; capability is not.",
  },
  {
    index: "02",
    title: "Talent as infrastructure",
    body: "The group invests in people the way it invests in software: deliberately, with structure, and for the long term. Engineers are grown, not sourced.",
  },
  {
    index: "03",
    title: "Long horizon",
    body: "Decisions are measured in years, not quarters. Shribhuti is being built to compound — quietly, patiently, and without noise.",
  },
];

/**
 * `Principles` — how the group operates. Three numbered tenets on hairlines:
 * no icons, no cards, no ornament. The restraint *is* the message.
 */
export function Principles() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-title"
      className="relative bg-[linear-gradient(to_bottom,rgb(var(--token-surface)/0.5),rgb(var(--token-surface)/0))]"
    >
      <div aria-hidden className="bg-border absolute inset-x-0 top-0 h-px" />
      <Container className="py-[var(--section-gap)]">
        <header className="mb-12 flex max-w-[46rem] flex-col gap-4 md:mb-16">
          <Reveal animation="fade">
            <span className="t-eyebrow">How We Operate</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="t-h2 text-foreground is-balanced">
            Standards before scale.
          </Reveal>
          <Reveal delay={120} animation="rise">
            <p className="t-body-lg t-muted max-w-[36rem] leading-relaxed">
              Three commitments govern every division, every build, and every hire the group makes.
            </p>
          </Reveal>
        </header>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.index} delay={i * 90} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-4 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-[0.2em]">
                  {principle.index}
                </span>
                <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                  {principle.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
