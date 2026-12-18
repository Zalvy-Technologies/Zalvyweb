import { readFileSync } from "node:fs";
import path from "node:path";

import { expect, test, type Page } from "@playwright/test";

import { THEME_STORAGE_KEY } from "../src/lib/theme";

const axeSource = readFileSync(path.join(process.cwd(), "node_modules", "axe-core", "axe.min.js"), "utf8");

/** Every public route, including each published insight and the utility layer. */
const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/companies",
  "/technology",
  "/internships",
  "/brand",
  "/labs",
  "/ventures",
  "/insights",
  "/insights/capability-compounds",
  "/insights/the-four-controls",
  "/insights/credentials-you-can-check",
  "/contact",
  "/verify",
  "/login",
  "/legal/privacy",
  "/legal/terms",
  "/legal/dpa",
] as const;

const THEMES = ["light", "dark", "high-contrast"] as const;

/**
 * Admin console routes. The suite runs them unauthenticated: the admin tree
 * ships as a self-contained mock-data dashboard with no session gate (the
 * repo has no auth session library), so no test credentials are required —
 * and scanning them is exactly the point: an internal surface still has to
 * meet WCAG AA.
 */
const ADMIN_ROUTES = [
  "/admin",
  "/admin/activity",
  "/admin/ai",
  "/admin/analytics",
  "/admin/applications",
  "/admin/audit-logs",
  "/admin/blog",
  "/admin/certificates",
  "/admin/email-templates",
  "/admin/logs",
  "/admin/notifications",
  "/admin/projects",
  "/admin/roles",
  "/admin/settings",
  "/admin/users",
] as const;

interface AxeViolation {
  id: string;
  impact: string | null;
  nodes: { target: string[] }[];
}

interface AxeResults {
  violations: AxeViolation[];
}

/**
 * Trigger every IntersectionObserver reveal, then return to the top. axe scans
 * the whole document (including off-screen content), so this captures the real
 * post-scroll state instead of only auditing the initial viewport.
 */
async function settleFullPage(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const pause = () => new Promise((resolve) => setTimeout(resolve, 60));
    const step = Math.max(window.innerHeight * 0.75, 400);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await pause();
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await pause();
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
}

for (const route of [...PUBLIC_ROUTES, ...ADMIN_ROUTES]) {
  for (const theme of THEMES) {
    test(`${route} — ${theme} — full-page WCAG AA`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.addInitScript({ content: axeSource });
      await page.addInitScript(
        ({ key, value }) => {
          try {
            window.localStorage.setItem(key, value);
          } catch {
            // The explicit data-theme assignment below remains authoritative.
          }
        },
        { key: THEME_STORAGE_KEY, value: theme },
      );
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      await settleFullPage(page);

      const results = await page.evaluate(async (): Promise<AxeResults> => {
        const axe = (
          window as unknown as {
            axe: {
              run: (
                context: Document,
                options: { runOnly: { type: string; values: string[] } },
              ) => Promise<AxeResults>;
            };
          }
        ).axe;
        return axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
          },
        });
      });

      const violations = results.violations.map(
        (violation) =>
          `${violation.id} [${violation.impact ?? "unknown"}] — ${violation.nodes
            .map((node) => node.target.join(" "))
            .join(" | ")}`,
      );
      expect(violations).toEqual([]);
    });
  }
}
