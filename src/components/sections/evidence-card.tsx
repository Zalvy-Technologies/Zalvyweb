import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { CASE_STUDIES, type CaseStudy } from "@/data/proof";

/**
 * `EvidenceCard` — the case-study frame: context → system → outcome.
 *
 * Three labeled blocks in fixed order, because the sequence is the argument:
 * the situation, what was built, and what changed. The measured figure
 * (when present) leads the card — numbers first, prose second. Cards render
 * only from `src/data/proof.ts`, whose qualification rules require written
 * permission and a sourced measurement.
 */
export function EvidenceCard({ study }: { study: CaseStudy }) {
  return (
    <article className="border-border bg-surface flex h-full flex-col gap-6 rounded-2xl border p-6 md:p-8">
      <header className="flex flex-col gap-2">
        <span className="t-overline text-foreground-subtle">{study.sector}</span>
        <h3 className="text-foreground text-xl font-medium tracking-[-0.015em] is-balanced">
          {study.client}
        </h3>
      </header>

      {study.metric ? (
        <p className="border-border flex flex-col gap-1 border-t pt-5">
          <span className="text-foreground t-num-tabular font-mono text-[2rem] leading-none font-medium tracking-[-0.02em]">
            {study.metric.value}
          </span>
          <span className="t-caption t-subtle">{study.metric.label}</span>
        </p>
      ) : null}

      <dl className="m-0 flex flex-col gap-4">
        {(
          [
            ["Context", study.context],
            ["System", study.system],
            ["Outcome", study.outcome],
          ] as const
        ).map(([label, body]) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="t-overline text-foreground-subtle">{label}</dt>
            <dd className="t-body-sm t-muted m-0 leading-relaxed">{body}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/**
 * `EvidenceSection` — the home-page proof band.
 *
 * Data-gated: with an empty `CASE_STUDIES` array it returns `null`, so the
 * section is invisible until real, permissioned numbers exist. Filling
 * `src/data/proof.ts` lights it up with no component changes.
 */
export function EvidenceSection() {
  if (CASE_STUDIES.length === 0) return null;

  return (
    <Section
      id="evidence"
      eyebrow="Evidence"
      title="Work, measured."
      description="Engagements in the group's own words — the situation, the system, and what changed after it shipped."
      rhythm="default"
    >
      <ul className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
        {CASE_STUDIES.map((study, i) => (
          <Reveal key={`${study.client}-${study.sector}`} as="li" delay={i * 80} animation="rise" className="flex">
            <EvidenceCard study={study} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
