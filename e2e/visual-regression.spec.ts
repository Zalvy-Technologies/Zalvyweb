import { test, expect, type Page } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 667 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
  { name: "ultrawide", width: 1920, height: 1080 },
];

const PAGES = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/companies", name: "companies" },
  { path: "/technology", name: "technology" },
  { path: "/internships", name: "internships" },
  { path: "/brand", name: "brand" },
  { path: "/labs", name: "labs" },
  { path: "/ventures", name: "ventures" },
  { path: "/contact", name: "contact" },
  { path: "/verify", name: "verify" },
];

const SCREENSHOT_OPTIONS = {
  fullPage: true,
  threshold: 0.1,
  maxDiffPixels: 1000,
  animations: "disabled",
  caret: "hide",
  // Full-page comparisons at 1440/1920px can exceed Playwright's 5s default.
  timeout: 15_000,
} as const;

const ELEMENT_SCREENSHOT_OPTIONS = {
  threshold: 0.1,
  animations: "disabled",
  caret: "hide",
  timeout: 15_000,
} as const;

// Static pixels, not animation timing: one device scale and reduced motion in
// every project. The rendered layout/colors are identical; only motion is off.
test.use({ contextOptions: { reducedMotion: "reduce" }, deviceScaleFactor: 1 });
test.describe.configure({ retries: 0 });

/**
 * Deterministic full-page capture: suppress the persisted consent notice,
 * hydrate, load fonts, scroll through every reveal/lazy section in steps,
 * return to the top, and require all reveal/busy states to have settled.
 */
async function settlePage(page: Page, path: string) {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem("shribhuti-cookie-consent", "essential");
    } catch {
      // The test still masks no content if storage is unavailable.
    }
  });
  await page.goto(path, { waitUntil: "networkidle", timeout: 45_000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const pause = () => new Promise((resolve) => setTimeout(resolve, 80));
    const step = Math.max(window.innerHeight * 0.75, 400);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await pause();
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await pause();
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(
    () =>
      document.querySelectorAll('[aria-busy="true"], [data-reveal="pending"], [data-reveal="out"]')
        .length === 0,
    undefined,
    { timeout: 20_000 },
  );
  await page.waitForLoadState("networkidle", { timeout: 15_000 });
}

test.describe("Visual Regression Tests", () => {
  test.setTimeout(90_000);

  for (const viewport of VIEWPORTS) {
    for (const page of PAGES) {
      test(`${page.name} @ ${viewport.name}`, async ({ page: pageObj }) => {
        await pageObj.setViewportSize({ width: viewport.width, height: viewport.height });
        await settlePage(pageObj, page.path);

        await expect(pageObj).toHaveScreenshot(
          `${page.name}-${viewport.name}.png`,
          SCREENSHOT_OPTIONS,
        );
      });
    }
  }

  test.describe("Dark/Light Theme Consistency", () => {
    test("homepage dark theme", async ({ page }) => {
      await page.emulateMedia({ colorScheme: "dark" });
      await settlePage(page, "/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await expect(page).toHaveScreenshot("homepage-dark.png", SCREENSHOT_OPTIONS);
    });

    test("homepage light theme", async ({ page }) => {
      await page.emulateMedia({ colorScheme: "light" });
      await settlePage(page, "/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await expect(page).toHaveScreenshot("homepage-light.png", SCREENSHOT_OPTIONS);
    });
  });

  test.describe("Component States", () => {
    test("button variants", async ({ page }) => {
      await settlePage(page, "/");

      const primary = page.locator('a[href^="/contact"]').first();
      await expect(primary).toBeVisible();
      await expect(primary).toHaveScreenshot("button-primary.png", ELEMENT_SCREENSHOT_OPTIONS);

      const secondary = page.locator('a[href="/companies"]').first();
      await expect(secondary).toBeVisible();
      await expect(secondary).toHaveScreenshot("button-secondary.png", ELEMENT_SCREENSHOT_OPTIONS);
    });

    test("division card state", async ({ page }) => {
      await settlePage(page, "/companies");

      const card = page.locator('#divisions a[href$="technology"]').first();
      await expect(card).toBeVisible();
      await expect(card).toHaveScreenshot("glass-card.png", ELEMENT_SCREENSHOT_OPTIONS);
    });

    test("hero section", async ({ page }) => {
      await settlePage(page, "/");

      const hero = page.locator("section").first();
      await expect(hero).toBeVisible();
      await expect(hero).toHaveScreenshot("hero-section.png", {
        ...ELEMENT_SCREENSHOT_OPTIONS,
        threshold: 0.15,
      });
    });
  });
});
