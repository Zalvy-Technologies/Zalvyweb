// @vitest-environment jsdom
/**
 * Content & proof integrity — G6.9, the trust gate's regression net.
 *
 * The Phase 1 audit found ungated certification (SOC 2, HIPAA, pen-test),
 * pricing (17% discount, SDK plans), and program claims (8-12 week cohort,
 * Enterprise Employer Portal, $9,800 stipend) shipping in public copy. None
 * of them had an owner artifact, so every one was removed in the
 * "remove/strip" direction. This test is what makes that stick:
 *
 *  1. Source scan — the banned claim phrases must not exist anywhere in
 *     shipped source (tests excluded: this file has to name them).
 *  2. Rendered public output — the key public surfaces must not surface any
 *     of those claims, nor a bare `100%`, as visible text, and must actually
 *     render (a vacuous 0-char render cannot pass).
 *  3. Email copy — stipend amounts render only when the caller supplies one;
 *     no template may fall back to a dollar default.
 *
 * If an owner artifact ever arrives (audit report, BAA, pen-test summary,
 * pricing sheet), the claim may return *cited, dated, and scoped* — and this
 * test is the deliberate tripwire that forces that change to be conscious.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";

import HomePage from "@/app/(marketing)/page";
import InternshipsPage from "@/app/(marketing)/internships/page";
import DpaPage from "@/app/(marketing)/legal/dpa/page";
import PrivacyPage from "@/app/(marketing)/legal/privacy/page";
import TermsPage from "@/app/(marketing)/legal/terms/page";
import { Hero } from "@/components/sections/hero";
import {
  offerLetterTemplate,
  paymentReminderTemplate,
  paymentVerifiedTemplate,
} from "@/lib/email/templates";

const repoRoot = resolve(__dirname, "..", "..", "..");
const srcRoot = join(repoRoot, "src");

const BANNED: { pattern: RegExp; reason: string }[] = [
  { pattern: /SOC\s*2/i, reason: "no SOC 2 audit artifact exists" },
  { pattern: /\bHIPAA\b/i, reason: "no BAA artifact exists" },
  { pattern: /penetration test/i, reason: "no pen-test report exists" },
  { pattern: /Trust Center/i, reason: "no Trust Center exists" },
  { pattern: /\$9,800/, reason: "stipend amounts are owner data, never a default" },
  { pattern: /NEEDS OWNER CONFIRMATION/, reason: "owner TODOs must not ship" },
  {
    pattern: /Credentials verifiable/i,
    reason: "zero credentials issued — no verifiability rate may be claimed",
  },
  { pattern: /background check/i, reason: "no hiring-process artifact exists" },
  { pattern: /Enterprise Employer Portal/, reason: "the portal does not exist" },
  { pattern: /8-12 week/, reason: "program duration is unconfirmed owner data" },
  { pattern: /17% discount/, reason: "pricing terms are unconfirmed" },
];

/** Rendered text additionally bans a bare `100%` — CSS percentages are not copy. */
const BANNED_RENDERED = [
  ...BANNED,
  { pattern: /\b100\s*%/, reason: "no 100% claim may be rendered publicly" },
];

function collectShippedCopy(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "__tests__") collectShippedCopy(full, out);
    } else if (/\.(?:ts|tsx|md|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

/**
 * `Reveal` observes its element with IntersectionObserver; jsdom ships none.
 * The stub resolves every observation as visible (same as qa-sweep).
 */
class StubIntersectionObserver implements IntersectionObserver {
  readonly root: Element | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: readonly number[] = [];
  constructor(private readonly callback: IntersectionObserverCallback) {}
  observe(target: Element): void {
    this.callback(
      [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
      this,
    );
  }
  unobserve(): void {
    /* no bookkeeping needed by the stub */
  }
  disconnect(): void {
    /* no bookkeeping needed by the stub */
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

if (typeof globalThis.IntersectionObserver !== "function") {
  globalThis.IntersectionObserver = StubIntersectionObserver;
}

/** Collapsed visible text of a rendered surface. */
function renderedText(node: ReactElement): string {
  const { container } = render(node);
  return container.textContent.replace(/\s+/g, " ");
}

describe("public copy claims — source scan", () => {
  it("ships no banned claim phrases anywhere in source", () => {
    const files = collectShippedCopy(srcRoot);
    expect(files.length).toBeGreaterThan(50);

    const violations: string[] = [];
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      for (const { pattern, reason } of BANNED) {
        if (pattern.test(content)) violations.push(`${file} → ${reason}`);
      }
    }
    expect(violations).toEqual([]);
  });
});

describe("public copy claims — rendered public output", () => {
  it("renders key public surfaces without banned claims or a bare 100%", () => {
    const surfaces: [string, () => ReactElement][] = [
      ["home page", () => <HomePage />],
      ["hero", () => <Hero />],
      ["internships", () => <InternshipsPage />],
      ["terms", () => <TermsPage />],
      ["privacy", () => <PrivacyPage />],
      ["dpa", () => <DpaPage />],
    ];

    const violations: string[] = [];
    for (const [name, makeSurface] of surfaces) {
      const text = renderedText(makeSurface());
      // A surface that fails to render cannot prove anything — fail loudly.
      // The hero's collapsed text is ~270 chars; full pages run well past 500.
      if (text.length < 200) {
        violations.push(`${name}: rendered only ${String(text.length)} chars`);
        continue;
      }
      for (const { pattern, reason } of BANNED_RENDERED) {
        if (pattern.test(text)) violations.push(`${name} → ${reason}`);
      }
    }
    expect(violations).toEqual([]);
  });

  it("keeps the hero proof register readable after the 100% removal", () => {
    const text = renderedText(<Hero />);
    expect(text).toContain("Divisions");
    expect(text).toContain("04");
    expect(text).toContain("Engineering standard");
    expect(text).not.toMatch(/\b100\s*%/);
  });
});

describe("stipend email copy", () => {
  it("renders no dollar default when the caller supplies no stipend", () => {
    const period = { startDate: "2026-01-05", endDate: "2026-04-05" };
    for (const html of [
      offerLetterTemplate(period),
      paymentReminderTemplate(period),
      paymentVerifiedTemplate(period),
    ]) {
      expect(html).not.toMatch(/\$9,800/);
      expect(html).not.toMatch(/\$\d[\d,]*\/month/);
    }
  });

  it("renders the stipend row only when an amount is supplied", () => {
    const withAmount = offerLetterTemplate({ stipend: "$2,400/month" });
    expect(withAmount).toContain("$2,400/month");
    expect(withAmount).toContain("Stipend");
  });
});
