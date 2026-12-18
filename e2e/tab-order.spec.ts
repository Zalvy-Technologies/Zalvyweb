import { expect, test, type Page } from "@playwright/test";

/**
 * G8.3 — full keyboard walk on home, contact, and internships.
 *
 * Tab from the top of the page and assert that:
 *  1. every visible tab-reachable element gets visited (nothing unreachable),
 *  2. focus never traps (no element holds focus across consecutive tabs),
 *  3. every stop is in the `:focus-visible` state with a rendered focus ring —
 *     `base.css` gives all of these elements `box-shadow: var(--focus-ring)`
 *     on `:focus-visible`, so the focused shadow must differ from the same
 *     element's unfocused baseline.
 */

const PAGES = ["/", "/contact", "/internships"] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

interface FocusableSnapshot {
  i: number;
  label: string;
  baseShadow: string;
}

interface StopBody {
  kind: "body";
}
interface StopEl {
  kind: "el";
  idx: number;
  focusVisible: boolean;
  shadow: string;
  hasRect: boolean;
  label: string;
}
type Stop = StopBody | StopEl;

/** Snapshot the tab-reachable set; the walk re-derives indices with the same filter. */
async function snapshotFocusables(page: Page): Promise<FocusableSnapshot[]> {
  return page.evaluate(
    ({ selector }) => {
      const visible = (el: Element): boolean => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        return el.getClientRects().length > 0;
      };
      return Array.from(document.querySelectorAll(selector))
        .filter(visible)
        .map((el, i) => ({
          i,
          label: ((el as HTMLElement).innerText || el.getAttribute("aria-label") || "")
            .trim()
            .replace(/\s+/g, " ")
            .slice(0, 40),
          baseShadow: getComputedStyle(el).boxShadow,
        }));
    },
    { selector: FOCUSABLE_SELECTOR },
  );
}

async function currentStop(page: Page): Promise<Stop> {
  return page.evaluate(
    ({ selector }) => {
      const visible = (el: Element): boolean => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        return el.getClientRects().length > 0;
      };
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body || el === document.documentElement) return { kind: "body" as const };
      const idx = Array.from(document.querySelectorAll(selector)).filter(visible).indexOf(el);
      const cs = getComputedStyle(el);
      return {
        kind: "el" as const,
        idx,
        focusVisible: el.matches(":focus-visible"),
        shadow: cs.boxShadow,
        hasRect: el.getClientRects().length > 0,
        label: ((el as HTMLElement).innerText || el.getAttribute("aria-label") || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 40),
      };
    },
    { selector: FOCUSABLE_SELECTOR },
  );
}

for (const route of PAGES) {
  test(`keyboard walk — ${route} — reachable, visible ring, no trap`, async ({ page }) => {
    test.setTimeout(90_000);

    await page.goto(route);
    await page.waitForLoadState("networkidle");
    // Hydration marker: the theme script flips data-theme from the SSR default
    // once the client bundle is live — same signal critical-flows relies on.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // The focus ring eases in over --duration-quick (140ms); snapshot the
    // unfocused baseline first, then zero out transitions so each stop reads
    // its final computed style instead of racing the interpolation.
    const focusables = await snapshotFocusables(page);
    expect(focusables.length).toBeGreaterThan(5);
    await page.addStyleTag({
      content: "*, *::before, *::after { transition-duration: 0s !important; }",
    });

    const visited = new Set<number>();
    const problems: string[] = [];
    let previousIdx = -1;
    let consecutiveRepeat = 0;
    let sawBody = false;

    const limit = focusables.length + 15;
    for (let step = 0; step < limit; step++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(40);
      const stop = await currentStop(page);

      if (stop.kind === "body") {
        sawBody = true;
        break;
      }
      if (stop.idx === -1) {
        problems.push(`focused element entered the tab order mid-walk: "${stop.label}"`);
        continue;
      }
      if (stop.idx === previousIdx) {
        consecutiveRepeat += 1;
        if (consecutiveRepeat >= 2) {
          problems.push(`focus trapped on "${stop.label}" (3 consecutive tabs)`);
          break;
        }
      } else {
        consecutiveRepeat = 0;
      }
      previousIdx = stop.idx;
      visited.add(stop.idx);

      if (stop.focusVisible !== true) problems.push(`stop ${stop.idx} "${stop.label}" not :focus-visible`);
      if (stop.hasRect !== true) problems.push(`stop ${stop.idx} "${stop.label}" has no layout box`);
      const base = focusables[stop.idx];
      if (base && stop.shadow === base.baseShadow) {
        problems.push(`stop ${stop.idx} "${stop.label}" focus ring not rendered (box-shadow unchanged)`);
      }
    }

    const unvisited = focusables.filter((f) => !visited.has(f.i)).map((f) => `"${f.label}"`);
    if (unvisited.length > 0) {
      problems.push(`${unvisited.length} tab-reachable element(s) never reached: ${unvisited.slice(0, 8).join(", ")}`);
    }
    if (!sawBody && visited.size < focusables.length) {
      problems.push(`walk ended after ${limit} tabs before covering all ${focusables.length} stops`);
    }

    expect(problems, `keyboard walk on ${route}`).toEqual([]);
  });
}
