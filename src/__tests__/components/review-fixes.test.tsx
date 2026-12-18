// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import HomePage from "@/app/(marketing)/page";
import { DIVISIONS } from "@/data/divisions";
import { SHRIBHUTI_MARK_PATH } from "@/components/layout/logo";

const ROOT = path.resolve(__dirname, "..", "..", "..");

function read(relative: string): string {
  return readFileSync(path.join(ROOT, relative), "utf8");
}

describe("review fixes — readability and identity", () => {
  it("keeps body copy at 16px and labels at 12px or larger", () => {
    expect(read("src/styles/tokens.css")).toContain("--text-body-sm: 1rem");
    expect(read("src/styles/typography.css")).toContain("font-size: var(--text-overline)");

    const marketing = read("src/components/sections/hero.tsx");
    expect(marketing).not.toMatch(/text-\[0\.(5625|625|6875)rem\]/);
    expect(read("src/components/sections/divisions-index.tsx")).not.toMatch(
      /text-\[0\.(5625|625|6875)rem\]/,
    );
  });

  it("uses the continuous infinity path in the homepage plate", () => {
    const { container } = render(<HomePage />);
    const paths = Array.from(container.querySelectorAll("path")).map((path) =>
      path.getAttribute("d"),
    );
    expect(paths).toContain(SHRIBHUTI_MARK_PATH);
  });

  it("renders the proof stats once and carries no founding year", () => {
    render(<HomePage />);
    expect(screen.getAllByText("Divisions")).toHaveLength(1);
    expect(screen.queryByText("Founded")).toBeNull();
    expect(screen.queryByText("2024")).toBeNull();
  });

  it("offers the internship pillar and application CTA", () => {
    const internships = DIVISIONS.find((division) => division.key === "internships");
    expect(internships?.name).toBe("Shribhuti Internships");
    expect(internships?.cta).toBe("Apply for an internship");
    expect(internships?.href).toBe("/internships");
  });
});
