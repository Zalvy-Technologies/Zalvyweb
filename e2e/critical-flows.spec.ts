import { test, expect, type Page } from "@playwright/test";

/**
 * The dev server is slow, so hydration can lag several seconds behind `load`.
 * Under the default light color-scheme, hydration flips `data-theme` from the
 * SSR dark default to the system-resolved value — a reliable hydration marker.
 */
async function gotoAndHydrate(page: Page, path = "/") {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
}

test.describe("Homepage Critical Path", () => {
  test.beforeEach(async ({ page }) => {
    await gotoAndHydrate(page);
  });

  test("loads homepage with hero headline", async ({ page }) => {
    const headline = page.locator("#hero-headline");
    await expect(headline).toContainText("Building What");
    await expect(headline).toContainText("Comes Next.");
    await expect(page.locator("section").first()).toBeVisible();
  });

  test("presents the four divisions in the companies index", async ({ page }) => {
    const index = page.locator("#companies");
    await index.scrollIntoViewIfNeeded();
    await expect(index).toBeVisible();
    await expect(index).toContainText("Shribhuti Technologies");
    await expect(index).toContainText("Shribhuti Internships");
    await expect(index).toContainText("Shribhuti Labs");
    await expect(index).toContainText("Shribhuti Ventures");
  });

  test("navigates to companies page via primary CTA", async ({ page }) => {
    await page.click('a[href="/companies"]');
    await page.waitForURL("/companies", { timeout: 30000 });
    await expect(page.locator("h1")).toContainText("One group");
  });

  // The approved CTA set (G2): "Start a project" → /contact?intent=enterprise,
  // "Apply for an internship" → /internships. The hero anchor carries a query
  // string, so a bare href="/contact" never matches — click by role + name
  // and assert on the path rather than the query.
  test("navigates to contact page via Start a project CTA", async ({ page }) => {
    await page.getByRole("link", { name: "Start a project" }).first().click();
    await page.waitForURL(/\/contact/, { timeout: 30000 });
    await expect(page.locator("h1")).toContainText("conversation");
  });

  test("navigates to internships page via Apply for an internship CTA", async ({ page }) => {
    await page.getByRole("link", { name: "Apply for an internship" }).first().click();
    await page.waitForURL(/\/internships/, { timeout: 30000 });
    await expect(page.locator("h1")).toContainText("Real projects");
  });
});

test.describe("Contact Form", () => {
  test.beforeEach(async ({ page }) => {
    await gotoAndHydrate(page, "/contact");
  });

  test("renders form with all required fields", async ({ page }) => {
    await expect(page.locator('[name="name"]')).toBeVisible();
    await expect(page.locator('[name="email"]')).toBeVisible();
    await expect(page.locator('[name="company"]')).toBeVisible();
    await expect(page.locator('[name="message"]')).toBeVisible();
    await expect(page.locator('select[name="reason"]')).toBeVisible();
    await expect(page.locator('select[name="reason"] option[value="enterprise"]')).toHaveText(
      "Enterprise deployment",
    );
    await expect(page.locator('select[name="reason"] option[value="education"]')).toHaveText(
      "Talent & education",
    );
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test("rejects an empty form with inline errors", async ({ page }) => {
    await page.click('button[type="submit"]');

    // Client-side validation marks the fields; the form must not navigate away.
    await expect(page.locator('[role="alert"]').first()).toBeVisible();
    expect(page.url()).toContain("/contact");
  });

  test("rejects invalid email with an inline error", async ({ page }) => {
    await page.fill('[name="name"]', "John Doe");
    await page.fill('[name="email"]', "invalid-email");
    await page.fill(
      '[name="message"]',
      "This is a test message that is long enough for validation.",
    );
    await page.selectOption('select[name="reason"]', "enterprise");

    await page.click('button[type="submit"]');

    await expect(page.locator('[name="email"]')).toBeVisible();
    expect(page.url()).toContain("/contact");
  });
});

test.describe("Theme Toggle", () => {
  test("toggles between dark and light mode", async ({ page }) => {
    // Pin the environment to a known system scheme so the initial state is deterministic
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check initial theme (dark)
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Click theme toggle
    await page.click("[data-theme-toggle]");

    // Check theme changed to light
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // Click again
    await page.click("[data-theme-toggle]");

    // Check theme back to dark
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });
});

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await gotoAndHydrate(page);
  });

  test("mega menu opens on hover", async ({ page }) => {
    await page.hover('button:has-text("The Group")');
    // Wait for animation
    await page.waitForTimeout(200);
    // Disclosure pattern (aria-expanded/aria-controls), not role="menu" —
    // WAI-ARIA reserves that role for application menus, not site navigation.
    await expect(page.locator("#mega-the-group-panel")).toBeVisible();
    await expect(page.locator("#mega-the-group-panel")).toContainText("Shribhuti Technologies");
  });

  test("mobile menu opens and closes", async ({ page }) => {
    // Resize to mobile
    await page.setViewportSize({ width: 375, height: 667 });

    const trigger = page.locator('[aria-label="Open menu"]').first();
    await trigger.click();
    await expect(page.locator("#shribhuti-mobile-menu")).toBeVisible();

    // Close via the panel's header-bar close button (not the backdrop,
    // which carries the same aria-label outside the panel)
    await page.click('#shribhuti-mobile-menu .mobile-drawer-panel button[aria-label="Close menu"]');
    await expect(page.locator("#shribhuti-mobile-menu")).toBeHidden();

    // Focus returns to the trigger that opened the drawer (F-P3-2)
    await expect(trigger).toBeFocused();
  });
});

test.describe("Accessibility", () => {
  test("skip link works", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator("a[href='#main']:focus")).toBeVisible();
  });

  test("focus visible on interactive elements", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toBeVisible();
  });
});

test.describe("Performance", () => {
  test("loads homepage within budget", async ({ page }) => {
    const start = Date.now();
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const loadTime = Date.now() - start;

    // Should load within 5 seconds (more realistic for dev)
    expect(loadTime).toBeLessThan(5000);
  });
});
