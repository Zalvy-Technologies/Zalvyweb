/**
 * Motion budget guard (G4.5).
 *
 * The Phase 1 audit found three compositing-hostile patterns in motion.css:
 * the default reveal animating `filter: blur()`, the pulse ring animating
 * `box-shadow`, and infinite keyframes running on properties that force full
 * repaints. G4 fixed those; this test is what keeps them fixed:
 *
 *  1. Every @keyframes may animate only `transform` / `opacity`, except an
 *     explicit, justified allowlist (skeleton sheen, SVG signature draw).
 *  2. Components may not inline `[animation:…]` utilities — the animation
 *     budget lives in motion.css where this test can see it.
 *  3. Every infinite animation must be gated behind prefers-reduced-motion
 *     (the global base.css rule plus the explicit motion.css opt-out list).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const repoRoot = resolve(__dirname, "..", "..", "..");
const motionCss = readFileSync(join(repoRoot, "src/styles/motion.css"), "utf8");
/** Comments may name banned properties freely — scan the live sheet only. */
const sheet = motionCss.replace(/\/\*[\s\S]*?\*\//g, "");

/** The motion budget: compositable properties only. */
const ALLOWED = new Set(["transform", "opacity"]);

/**
 * Keyframes allowed to animate something else, with the reason it earned the
 * exception. Adding an entry here is a deliberate, reviewable act.
 */
const EXCEPTIONS: Record<string, { props: string[]; reason: string }> = {
  "shribhuti-shimmer": {
    props: ["background-position"],
    reason: "skeleton sheen on a 1px loading bar (loading.tsx), load-time only",
  },
  "shribhuti-logo-draw": {
    props: ["stroke-dashoffset"],
    reason: "hero signature: one SVG path, drawn once",
  },
};

/** Parse `@keyframes name { … }` blocks into their animated properties. */
function extractKeyframes(css: string): Map<string, string[]> {
  const result = new Map<string, string[]>();
  const opener = /@keyframes\s+([\w-]+)\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = opener.exec(css)) !== null) {
    // Brace-match the whole at-rule body (keyframe steps nest one level).
    let depth = 1;
    let i = opener.lastIndex;
    while (i < css.length && depth > 0) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}") depth--;
      i++;
    }
    const body = css.slice(opener.lastIndex, i - 1);
    const props = Array.from(body.matchAll(/(?:^|[;{])\s*([a-zA-Z-]+)\s*:/g), (m) => String(m[1]));
    result.set(String(match[1]), props);
  }
  return result;
}

describe("motion budget — keyframes", () => {
  it("animates only transform/opacity outside the justified allowlist", () => {
    const keyframes = extractKeyframes(sheet);
    expect(keyframes.size).toBeGreaterThan(15);

    const violations: string[] = [];
    for (const [name, props] of keyframes) {
      const allowed = new Set([...ALLOWED, ...(EXCEPTIONS[name]?.props ?? [])]);
      for (const prop of props) {
        if (!allowed.has(prop)) {
          const reason = EXCEPTIONS[name]?.reason;
          violations.push(
            `${name} animates ${prop}${reason ? ` (allowlisted as: ${reason})` : ""}`,
          );
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("never declares filter or box-shadow anywhere in the motion sheet", () => {
    // Both were animated during the audit (blur-in, pulse-ring) and both were
    // removed; a static reintroduction is the first step back to the same bug.
    expect(sheet).not.toMatch(/filter\s*:/);
    expect(sheet).not.toMatch(/box-shadow\s*:/);
  });
});

describe("motion budget — where animations are declared", () => {
  it("keeps inline [animation:…] utilities out of components", () => {
    const roots = ["src/components", "src/app"];
    const offenders: string[] = [];
    function walk(dir: string): void {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.tsx?$/.test(entry.name) && readFileSync(full, "utf8").includes("[animation:")) {
          offenders.push(full);
        }
      }
    }
    for (const root of roots) walk(join(repoRoot, root));
    expect(offenders).toEqual([]);
  });

  it("gates every infinite animation behind prefers-reduced-motion", () => {
    const reducedIdx = sheet.indexOf("@media (prefers-reduced-motion");
    expect(reducedIdx).toBeGreaterThan(-1);
    const reducedBlock = sheet.slice(reducedIdx);

    // Utility blocks whose animation runs forever: `.name { animation: … infinite; }`
    const infinite = Array.from(
      sheet.matchAll(/^(\.[\w-]+(?:::after)?)\s*\{[^}]*\banimation\s*:[^;}]*\binfinite[^;}]*;/gm),
      (m) => String(m[1]),
    );
    expect(infinite.length).toBeGreaterThan(3);

    const ungated = infinite.filter((selector) => !reducedBlock.includes(selector));
    expect(ungated).toEqual([]);
  });
});
