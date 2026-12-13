// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { CookieBanner } from "@/components/ui/cookie-banner";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("CookieBanner", () => {
  it("stays out of the initial LCP window and appears on deliberate interaction", () => {
    render(<CookieBanner />);
    expect(screen.queryByRole("region", { name: "Cookie Privacy Preferences" })).toBeNull();

    fireEvent.pointerDown(document);
    expect(screen.getByRole("region", { name: "Cookie Privacy Preferences" })).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Essential Only" }));
    expect(screen.queryByRole("region", { name: "Cookie Privacy Preferences" })).toBeNull();
    expect(window.localStorage.getItem("shribhuti-cookie-consent")).toBe("essential");
  });

  it("does not reappear after consent is stored", () => {
    window.localStorage.setItem("shribhuti-cookie-consent", "accepted");
    render(<CookieBanner />);
    fireEvent.pointerDown(document);
    expect(screen.queryByRole("region", { name: "Cookie Privacy Preferences" })).toBeNull();
  });
});
