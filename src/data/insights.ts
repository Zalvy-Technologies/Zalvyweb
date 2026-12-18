/**
 * SHRIBHUTI GROUP insights — the publishing surface.
 *
 * A small, typed collection: no CMS, no MDX pipeline, no client fetch. Posts
 * are server-rendered from this file, listed on `/insights`, teased on the
 * homepage, and emitted as `BlogPosting` schema — one source, three surfaces.
 *
 * Voice rules apply verbatim: no banned adjectives, no exclamation marks,
 * claims structural or methodological only. Every essay argues something the
 * rest of the site already states, so the writing can be checked against the
 * product.
 */

export interface InsightSection {
  heading: string;
  paragraphs: string[];
}

export interface Insight {
  slug: string;
  /** Short, title-case headline — also the start of the browser title. */
  title: string;
  /** One-paragraph standfirst; doubles as the meta description. */
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD) — the publication record. */
  publishedAt: string;
  readingTime: string;
  sections: InsightSection[];
}

export const INSIGHTS: Insight[] = [
  {
    slug: "capability-compounds",
    title: "Capability Compounds",
    description:
      "Why Shribhuti is organized as a group rather than a studio — and what that structure changes for the people who work with it.",
    category: "Group",
    publishedAt: "2026-11-18",
    readingTime: "4 min read",
    sections: [
      {
        heading: "The problem with the studio model",
        paragraphs: [
          "A studio sells hours and keeps its capability in people's heads. When the engagement ends, the working memory leaves with the invoice — the client is left holding a deliverable, and the studio holds the only account of how it was made.",
          "That model works until the system needs to change. Then the client is buying the original authors again, at the original rate, to remember what was already decided.",
        ],
      },
      {
        heading: "A loop, not a lineup",
        paragraphs: [
          "Shribhuti is organized as four divisions that feed each other. Technologies builds production systems. Internships develop engineers on those systems. Labs tests what is worth building next. Ventures turns proven capability into independent companies.",
          "The order matters. Capability created in one division becomes advantage in the next: curricula are written from systems that are actually running, engineers arrive having shipped, and ventures start with infrastructure that already exists rather than a blank repository.",
        ],
      },
      {
        heading: "What it changes for partners",
        paragraphs: [
          "For clients, standards are not local habits — an engineering rule proven on one division's systems applies to every engagement. For institutions, the curriculum is downstream of real work. For founders, a venture inherits a working group on day one.",
          "The claim is structural, not sentimental: a group where each division strengthens the others should get stronger the longer it runs. That is the only test that matters, and it is the one the group intends to keep.",
        ],
      },
    ],
  },
  {
    slug: "the-four-controls",
    title: "The Four Controls",
    description:
      "What the group means by an enterprise standard — four controls that ship in every system, regardless of size, budget, or division.",
    category: "Engineering",
    publishedAt: "2026-10-29",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Why standards are stated",
        paragraphs: [
          "\"Enterprise standard\" appears in nearly every proposal and almost no code review. The group states its standard as four controls instead, because a claim you cannot check is a claim you cannot use.",
          "They ship in the smallest engagement the group takes and the largest. There is no premium tier of diligence — the controls are the definition of done, not a later phase.",
        ],
      },
      {
        heading: "Observability first",
        paragraphs: [
          "Every workflow and model call emits a trace and a cost line. When something runs, you can see what ran, what it cost, and what happened — without asking the team that built it.",
          "This is not instrumentation added after launch. Systems are wired to be observed from the first deploy, because production is where the evidence lives.",
        ],
      },
      {
        heading: "Security and cost, as defaults",
        paragraphs: [
          "Least-privilege access, environment isolation, and audit trails are part of the baseline. Infrastructure and model spend is attributed to the process that incurred it.",
          "The effect is practical: efficiency becomes a decision made with numbers, instead of a surprise discovered in an invoice.",
        ],
      },
      {
        heading: "Built to hand over",
        paragraphs: [
          "Architecture decisions are written down, not held hostage. Documentation, standards, and handover are part of delivery — your team can operate everything the group builds, including the parts that were hard.",
          "A system that cannot be handed over is a dependency. The group builds systems, not dependencies.",
        ],
      },
    ],
  },
  {
    slug: "credentials-you-can-check",
    title: "Credentials You Can Check",
    description:
      "Every credential the group issues can be verified in seconds — why verification ships with the certificate, not after it.",
    category: "Education",
    publishedAt: "2026-10-07",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Paper stopped being proof",
        paragraphs: [
          "A document proves nothing on its own. Anyone can produce something that looks like a certificate; the verification has to live in the record behind the document, not in its design.",
          "So the group treats a credential as a database entry with a printed face — the print is for the wall, the record is for the check.",
        ],
      },
      {
        heading: "How verification works",
        paragraphs: [
          "Every completion issues a credential bound to a public record. An employer, a college, or a recruiter opens the public verification page, enters the credential, and sees the record — no account, no email, no request to the issuing team.",
          "Verification is a property of the system rather than a service someone has to ask for. That distinction is the whole design.",
        ],
      },
      {
        heading: "What it changes",
        paragraphs: [
          "For employers, hiring on demonstrated work stops depending on trust in a PDF: the evidence survives contact with a recruiter's skepticism, because anyone can check it at source.",
          "For participants, the credential is worth more precisely because it can be questioned — a claim that invites verification is a claim that holds.",
        ],
      },
    ],
  },
];

/** Lookup by slug — returns `undefined` for unknown slugs (callers 404). */
export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((insight) => insight.slug === slug);
}

/** Stable, locale-pinned date rendering ("18 November 2026"). UTC keeps the
 *  server-rendered output identical across build and runtime. */
export function formatInsightDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
