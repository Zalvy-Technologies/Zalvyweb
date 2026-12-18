import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

/**
 * G3 legibility floor: no brand-facing surface renders text below 12px.
 *
 * The audit behind this test measured 0 rendered glyphs under 12px across all
 * 18 public routes at 1440px and 375px viewports (before: 66 sub-12px source
 * literals — 56 of them in the admin console, 10 on public surfaces). This
 * test holds the floor at source level so it cannot regress.
 *
 * Scope: everything under src/ except the authenticated admin console (dense
 * internal data UI, deliberately allowed 10–11px), API routes, and tests.
 * `em`-relative sizes are skipped — they cannot be resolved statically and
 * are audited in the rendered-size pass instead.
 */

const repoRoot = path.resolve(__dirname, "..", "..", "..");
const FLOOR_PX = 12;

const SKIP_DIRS = new Set(["admin", "api", "__tests__", "node_modules"]);

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      collectSourceFiles(full, out);
    } else if (/\.(tsx|ts)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function toPx(value: number, unit: string): number {
  if (unit === "px") return value;
  if (unit === "rem") return value * 16;
  return Number.NaN;
}

describe("typography legibility floor (G3)", () => {
  it("no public source file sets a font size below 12px", () => {
    const files = collectSourceFiles(path.join(repoRoot, "src"));
    // Guard against a silently broken directory walk.
    expect(files.length).toBeGreaterThan(50);

    const offenders: string[] = [];
    for (const file of files) {
      const source = readFileSync(file, "utf8");
      const re = /text-\[(?:length:)?(\d+(?:\.\d+)?)(px|rem|em)\]/g;
      for (const match of source.matchAll(re)) {
        const value = match[1];
        const unit = match[2];
        if (!value || !unit) continue;
        const px = toPx(Number(value), unit);
        if (!Number.isNaN(px) && px < FLOOR_PX) {
          offenders.push(`${path.relative(repoRoot, file)}: ${match[0]}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it("keeps the wordmark's GROUP descriptor at or above the floor", () => {
    // The header lockup renders SHRIBHUTI GROUP on every page; the descriptor
    // is the smallest type in the identity and must not fall under 12px.
    const logo = readFileSync(path.join(repoRoot, "src", "components", "layout", "logo.tsx"), "utf8");
    const descriptorRe = /GROUP[\s\S]{0,200}?text-\[(?:length:)?(\d+(?:\.\d+)?)(px|rem)\]/;
    const descriptor = descriptorRe.exec(logo);
    if (descriptor?.[1] && descriptor[2]) {
      const px = toPx(Number(descriptor[1]), descriptor[2]);
      expect(Number.isNaN(px) || px >= FLOOR_PX).toBe(true);
    }
    // The shipped default is a scale utility, not an arbitrary literal.
    expect(logo).not.toMatch(/text-\[(?:length:)?(?:0\.[0-6]\d*|1[01](?:\.\d+)?)px\]/);
  });
});
