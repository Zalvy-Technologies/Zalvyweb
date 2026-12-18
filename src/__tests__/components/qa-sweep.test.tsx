// @vitest-environment jsdom
/**
 * Phase 13 QA sweep — regression net for the defects the full-site sweep found.
 *
 * The browser sweep (real Chromium, standalone build) found four issues that the
 * jsdom axe suite cannot see, because jsdom computes no rendered text and no
 * layout:
 *
 *  1. `label-content-name-mismatch` on the header/footer logo links — the
 *     wordmark rendered as one run-together token ("SHRIBHUTIGROUP") that could
 *     not match the link's accessible name.
 *  2. `label-content-name-mismatch` on the hero "group plate" link — an
 *     `aria-label` that omitted the plate's visible proof text.
 *  3. `list` / `listitem` on `/internships` and `/labs` — a `Reveal` wrapper
 *     (`<div>`) sat between `<ul>` and its `<li>` children.
 *  4. Run-together read-out text ("Shribhuti GroupAI + EDUCATION", "04 Divisions01
 *     Engineering standard") — adjacent spans with no whitespace between them.
 *
 * These are asserted structurally here (DOM shape + text content), because the
 * browser sweep is the layer that can actually see them.
 */
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Logo } from "@/components/layout/logo";
import { Hero } from "@/components/sections/hero";
import { Link } from "@/components/ui/link";

/**
 * `Reveal` observes its element with IntersectionObserver; jsdom ships none.
 * The stub resolves every observation as visible, which is what the reveal
 * animation assumes in a real browser.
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

/** Collapsed text of an element, as a screen reader would encounter it. */
function textOf(el: Element): string {
  return el.textContent.replace(/\s+/g, " ").trim();
}

/** The hero keeps one semantic register beneath its decorative brand signature. */
function proofRegister(): HTMLElement {
  const register = document.querySelector<HTMLElement>('dl[aria-label="Group facts"]');
  if (!register) throw new Error("hero proof register missing");
  return register;
}

describe("wordmark lockup (Phase 13 F-1)", () => {
  it("keeps the two wordmark lines as separate words", () => {
    const { container } = render(<Logo />);
    const wordmark = container.querySelector("span.flex.flex-col");
    if (!wordmark) throw new Error("wordmark missing");
    // "SHRIBHUTI" and "GROUP" must not read as one token.
    expect(textOf(wordmark)).toBe("SHRIBHUTI GROUP");
  });

  it("renders the wordmark with a space between the lines", () => {
    const { container } = render(<Logo />);
    const wordmark = container.querySelector("span.flex.flex-col");
    if (!wordmark) throw new Error("wordmark missing");
    // The separator is a whitespace text node, not an element.
    const hasSpaceNode = Array.from(wordmark.childNodes).some(
      (node) => node.nodeType === 3 && (node.nodeValue ?? "").trim() === "",
    );
    expect(hasSpaceNode).toBe(true);
  });
});

describe("hero headline whitespace", () => {
  it("keeps the two display lines as separate words", () => {
    render(<Hero />);
    expect(textOf(screen.getByRole("heading", { level: 1 }))).toBe("Building What Comes Next.");
  });
});

describe("hero brand signature and proof register", () => {
  it("renders the decorative signature with fixed geometry and one draw animation", () => {
    render(<Hero />);
    const svg = document.querySelector(".hero-signature svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("width")).toBe("384");
    expect(svg?.getAttribute("height")).toBe("256");
    expect(svg?.querySelector("path")?.getAttribute("class")).toBe("logo-draw");
  });

  it("keeps one readable instance of each proof value", () => {
    render(<Hero />);
    expect(proofRegister().querySelectorAll(".hero-proof-stat")).toHaveLength(2);
    expect(screen.getAllByText("Divisions")).toHaveLength(1);
    expect(screen.getAllByText("Engineering standard")).toHaveLength(1);
  });

  it("separates the proof items so they do not run together", () => {
    render(<Hero />);
    const name = textOf(proofRegister());
    expect(name).toContain("Divisions 04 Engineering standard 01");
    expect(name).not.toContain("Divisions04");
  });
});

describe("list structure (Phase 13 F-3)", () => {
  it("keeps every <li> a direct child of its list", async () => {
    const { default: InternshipsPage } = await import("@/app/(marketing)/internships/page");
    const { container } = render(<InternshipsPage />);
    const lists = Array.from(container.querySelectorAll("ul, ol")).filter((ul) =>
      ul.querySelector("li"),
    );
    expect(lists.length).toBeGreaterThan(0);
    for (const list of lists) {
      const items = list.querySelectorAll("li");
      const direct = list.querySelectorAll(":scope > li");
      expect(direct.length).toBe(items.length);
    }
  });

  it("keeps every <li> a direct child of its list on /labs", async () => {
    const { default: LabsPage } = await import("@/app/(marketing)/labs/page");
    const { container } = render(<LabsPage />);
    const lists = Array.from(container.querySelectorAll("ul, ol")).filter((ul) =>
      ul.querySelector("li"),
    );
    expect(lists.length).toBeGreaterThan(0);
    for (const list of lists) {
      const items = list.querySelectorAll("li");
      const direct = list.querySelectorAll(":scope > li");
      expect(direct.length).toBe(items.length);
    }
  });
});

describe("screen reader surface (Phase 13)", () => {
  it("exposes the logo link with a name containing the visible wordmark", () => {
    render(
      <Link href="/">
        <Logo />
      </Link>,
    );
    const link = screen.getByRole("link", { name: /SHRIBHUTI GROUP/i });
    expect(link).toBeTruthy();
  });
});
