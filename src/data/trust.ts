/**
 * SHRIBHUTI GROUP trust & standard data — the single source for every proof
 * surface on the site.
 *
 * Why one file:
 *  - The homepage `TrustBand` and `OperatingStandard` sections, the
 *    `/technology` engagement + posture blocks, and the contact SLA all state
 *    the same facts. Duplicated arrays drift; a buyer who reads two versions
 *    of "one engineering standard" stops believing either.
 *  - Every value here is structural or checkable — division count, audience
 *    count, verifiable credentials, named operating controls. Claims of scale
 *    that cannot be verified on this domain do not belong in this file.
 */

export interface TrustStat {
  /** The figure — tabular, short, checkable on-site. */
  value: string;
  /** What the figure counts. */
  label: string;
}

/** Proof band under the homepage hero. */
export const TRUST_STATS: TrustStat[] = [
  { value: "02", label: "Primary audiences" },
  { value: "04", label: "Divisions" },
  { value: "01", label: "Engineering standard" },
  { value: "100%", label: "Credentials verifiable" },
];

/** Response promise — surfaced in the contact metadata and the contact page. */
export const SLA_LINE =
  "Every inquiry receives a response within one business day — from a person who can act on it.";

export interface StandardPhase {
  index: string;
  title: string;
  body: string;
}

/** How an engagement runs — Understand → Build → Operate. */
export const ENGAGEMENT: StandardPhase[] = [
  {
    index: "01",
    title: "Understand",
    body: "An architecture review maps every system, integration, and failure mode before a line is written. Risk is documented while it is still cheap to change.",
  },
  {
    index: "02",
    title: "Build",
    body: "The first deploy is minimal, observed, and costed — then it grows under real load. Production is the proof; staging is not.",
  },
  {
    index: "03",
    title: "Operate",
    body: "Documentation, standards, and handover are part of the delivery. The system is built to outlive the engagement that created it.",
  },
];

export interface PostureItem {
  title: string;
  body: string;
}

/** The four controls that ship in every system — the standard, stated plainly. */
export const POSTURE: PostureItem[] = [
  {
    title: "Observability first",
    body: "Every workflow and model call emits traces and cost lines. You always know what ran, what it cost, and what happened.",
  },
  {
    title: "Security by default",
    body: "Least-privilege access, environment isolation, and audit trails are part of the baseline — not a later phase.",
  },
  {
    title: "Cost transparency",
    body: "Infrastructure and model spend are attributed to the process that incurred it, so efficiency is a decision, not a surprise.",
  },
  {
    title: "Built to hand over",
    body: "Architecture decisions are written down, not held hostage. Your team can operate everything we build.",
  },
];
