// @vitest-environment jsdom
/**
 * G13 (Phase 10) — automated axe suite.
 *
 * The audit found Lighthouse's warn-level accessibility score to be the only
 * automated a11y check (§3.10). This suite runs axe-core directly against the
 * interactive surfaces in jsdom on every `npm test`:
 *
 *  - the header in all three states (closed, mega panel open, drawer open),
 *  - the footer, the contact form, and a data-driven FAQ block.
 *
 * It also pins the F-P3-2 focus-management fixes with real focus assertions:
 * ArrowDown into the mega panel, Escape restoring the trigger, and the
 * drawer's focus trap.
 *
 * Rules disabled: `color-contrast` only — jsdom cannot compute rendered
 * colours, and contrast stays covered by the Lighthouse budget, which Phase
 * 10 promoted from warn to error (G9).
 */
import { beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import axe, { type AxeResults, type RunOptions } from "axe-core";

// Header, footer, and the contact form read route state from next/navigation.
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ContactForm } from "@/app/(marketing)/contact/contact-form";
import { ApplicationForm } from "@/app/(marketing)/internships/application-form";
import { FAQBlock } from "@/components/sections/faq-block";
import { CONTACT_FAQ } from "@/data/faq";

const AXE_OPTIONS: RunOptions = {
  runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
  rules: {
    // jsdom has no rendered colours; contrast is enforced by the Lighthouse
    // budget (error-level since Phase 10).
    "color-contrast": { enabled: false },
  },
};

async function expectNoViolations(container: Element): Promise<void> {
  const results: AxeResults = await axe.run(container, AXE_OPTIONS);
  const summary = results.violations.map(
    (violation) =>
      `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help} → ` +
      violation.nodes.map((node) => node.target.join(" ")).join("; "),
  );
  expect(summary).toEqual([]);
}

function renderHeader() {
  return render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>,
  );
}

/** The focused element, narrowed — the repo bans non-null assertions. */
function activeElement(): Element {
  const el = document.activeElement;
  if (!el) throw new Error("expected a focused element");
  return el;
}

beforeAll(() => {
  // ThemeProvider observes the system preference; jsdom ships no matchMedia.
  if (typeof window.matchMedia !== "function") {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }),
    });
  }
  // jsdom (non-visual mode) may not provide rAF; the header schedules focus
  // moves and scroll measurements through it.
  if (typeof window.requestAnimationFrame !== "function") {
    Object.defineProperty(window, "requestAnimationFrame", {
      writable: true,
      value: (callback: FrameRequestCallback): number => {
        const handle = setTimeout(() => {
          callback(Date.now());
        }, 0);
        return handle as unknown as number;
      },
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      writable: true,
      value: (handle: number): void => {
        clearTimeout(handle);
      },
    });
  }
});

describe("axe — static surfaces", () => {
  it("header (closed) has no WCAG violations", async () => {
    const { container } = renderHeader();
    await expectNoViolations(container);
  }, 20000);

  it("header with the mega panel open has no WCAG violations", async () => {
    const { container } = renderHeader();
    fireEvent.click(screen.getByRole("button", { name: "The Group" }));
    expect(document.getElementById("mega-the-group-panel")).not.toBeNull();
    await expectNoViolations(container);
  }, 20000);

  it("header with the mobile drawer open has no WCAG violations", async () => {
    const { container } = renderHeader();
    const hamburger = screen.getAllByLabelText("Open menu")[0];
    if (!hamburger) throw new Error("hamburger missing");
    fireEvent.click(hamburger);
    expect(screen.getByRole("dialog", { name: "Site navigation" })).toBeTruthy();
    await expectNoViolations(container);
  }, 20000);

  it("footer has no WCAG violations", async () => {
    const { container } = render(
      <ThemeProvider>
        <Footer />
      </ThemeProvider>,
    );
    await expectNoViolations(container);
  }, 20000);

  it("contact form has no WCAG violations", async () => {
    const { container } = render(<ContactForm />);
    await expectNoViolations(container);
  }, 20000);

  it("application form has no WCAG violations", async () => {
    const { container } = render(<ApplicationForm />);
    await expectNoViolations(container);
  }, 20000);

  it("FAQ block has no WCAG violations", async () => {
    const { container } = render(<FAQBlock title="Before you write." items={CONTACT_FAQ} />);
    await expectNoViolations(container);
  }, 20000);
});

describe("keyboard — mega panel (F-P3-2)", () => {
  it("ArrowDown opens the panel and lands focus on its first link", async () => {
    renderHeader();
    const trigger = screen.getByRole("button", { name: "The Group" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    await waitFor(() => {
      const panel = document.getElementById("mega-the-group-panel");
      expect(panel).not.toBeNull();
      const firstLink = panel?.querySelector<HTMLAnchorElement>("a[href]");
      expect(firstLink).toBeTruthy();
      expect(document.activeElement).toBe(firstLink);
    });

    // Escape closes the panel and returns focus to the trigger that opened it.
    fireEvent.keyDown(activeElement(), { key: "Escape" });
    await waitFor(() => {
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(document.activeElement).toBe(trigger);
    });
  });

  it("Enter toggles the panel while focus stays on the trigger", () => {
    renderHeader();
    const trigger = screen.getByRole("button", { name: "The Group" });
    trigger.focus();

    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(trigger);

    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
  });

  it("ArrowDown/ArrowUp roam the open panel's links and wrap at the ends", async () => {
    renderHeader();
    const trigger = screen.getByRole("button", { name: "The Group" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    await waitFor(() => {
      expect(document.getElementById("mega-the-group-panel")).not.toBeNull();
    });
    const panel = document.getElementById("mega-the-group-panel");
    if (!panel) throw new Error("panel missing");
    const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>("a[href]"));
    expect(links.length).toBeGreaterThan(2);
    const first = links[0];
    const second = links[1];
    const last = links[links.length - 1];
    if (!first || !second || !last) throw new Error("panel links missing");

    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(second, { key: "ArrowUp" });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first, { key: "ArrowUp" });
    expect(document.activeElement).toBe(last);
    fireEvent.keyDown(last, { key: "ArrowDown" });
    expect(document.activeElement).toBe(first);
  });
});

describe("keyboard — mobile drawer focus trap (F-P3-2)", () => {
  it("moves initial focus into the dialog and traps Tab both directions", async () => {
    renderHeader();
    const hamburger = screen.getAllByLabelText("Open menu")[0];
    if (!hamburger) throw new Error("hamburger missing");
    fireEvent.click(hamburger);

    const dialog = await screen.findByRole("dialog", { name: "Site navigation" });
    await waitFor(() => {
      expect(document.activeElement).toBe(dialog);
    });

    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([tabindex="-1"]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    );
    expect(focusables.length).toBeGreaterThan(2);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) throw new Error("drawer focusables missing");

    // Forward from the last focusable wraps to the first.
    last.focus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(document.activeElement).toBe(first);

    // Backward from the first focusable wraps to the last.
    fireEvent.keyDown(dialog, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(last);

    // From the dialog itself, Tab enters the cycle instead of escaping it.
    dialog.focus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(document.activeElement).toBe(first);
  });

  it("Escape closes the drawer and returns focus to the hamburger", async () => {
    renderHeader();
    const hamburger = screen.getAllByLabelText("Open menu")[0];
    if (!hamburger) throw new Error("hamburger missing");
    fireEvent.click(hamburger);
    const dialog = await screen.findByRole("dialog", { name: "Site navigation" });
    await waitFor(() => {
      expect(document.activeElement).toBe(dialog);
    });

    fireEvent.keyDown(activeElement(), { key: "Escape" });
    await waitFor(() => {
      expect(hamburger.getAttribute("aria-expanded")).toBe("false");
      expect(document.activeElement).toBe(hamburger);
    });
  });
});
