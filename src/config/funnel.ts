/**
 * `funnel` — stage-aware routing for the site's existing CTAs.
 *
 * Phase 6 (audit §6.3, G12): every conversion path still ends at `/contact`.
 * No newsletter, no subscription, no new funnel — what changes is what the
 * reader carries with them. Each marketing stage resolves to one lead intent,
 * and every `/contact` link emitted from that stage appends `?intent=<stage>`
 * so the contact form arrives with the topic already selected.
 *
 * `FunnelIntent` mirrors the server's allow-list
 * (`src/app/api/v1/leads/route.ts` → `z.enum([...])`, values documented in
 * `src/server/dtos/lead.dto.ts`). `funnel.test.ts` proves the two stay in
 * sync, that every emitted intent has a matching form option, and that no
 * marketing page ships a bare `/contact` link.
 */

/** Lead intents this config is allowed to emit. */
export type FunnelIntent = "enterprise" | "partnership" | "education" | "ventures" | "media";

export interface Stage {
  /** Lead intent carried to `/contact` from this stage. */
  intent: FunnelIntent;
}

/**
 * Group-level stages — `/`, `/about`, `/companies`, `/insights`, `/verify`,
 * `/legal/*`, `/contact` itself, and anything unmapped — resolve here.
 */
export const DEFAULT_STAGE: Stage = { intent: "partnership" };

/**
 * Division stages, matched by route prefix (longest match wins, boundary-safe:
 * `/technology` does not match `/technologyx`).
 *
 * | Route | Intent | Reader's stage |
 * |---|---|---|
 * | `/technology` | `enterprise` | evaluating a deployment |
 * | `/internships` | `education` | participant, applicant, or institution |
 * | `/labs` | `partnership` | research collaboration or prototype commission |
 * | `/ventures` | `ventures` | venture idea, market, or investment |
 */
const STAGES: Record<string, Stage> = {
  "/technology": { intent: "enterprise" },
  "/education": { intent: "education" },
  "/internships": { intent: "education" },
  "/labs": { intent: "partnership" },
  "/ventures": { intent: "ventures" },
};

/** Resolve the stage for a pathname. Unknown paths fall back to the group stage. */
export function stageForPath(pathname: string): Stage {
  let match: Stage = DEFAULT_STAGE;
  let matchLength = -1;
  for (const [prefix, stage] of Object.entries(STAGES)) {
    const hit = pathname === prefix || pathname.startsWith(`${prefix}/`);
    if (hit && prefix.length > matchLength) {
      match = stage;
      matchLength = prefix.length;
    }
  }
  return match;
}

/** True when a href targets the conversion endpoint (with or without query). */
export function isContactHref(href: string): boolean {
  return href === "/contact" || href.startsWith("/contact?");
}

/**
 * Append `?intent=` to a `/contact` href. Non-contact hrefs pass through
 * untouched, and a link that already carries an intent is left alone.
 */
export function withIntent(href: string, intent: FunnelIntent): string {
  if (!isContactHref(href) || href.includes("intent=")) return href;
  return `${href}${href.includes("?") ? "&" : "?"}intent=${intent}`;
}

/**
 * The `/contact` href used by components rendered without a page-level stage
 * (`GroupCta` defaults, the homepage hero). Carries the group-stage intent.
 */
export const DEFAULT_CONTACT_HREF = withIntent("/contact", DEFAULT_STAGE.intent);
