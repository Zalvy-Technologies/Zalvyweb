import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { navCtas, navCtasFor } from "@/config/navigation";

/**
 * G2 — CTA label discipline.
 *
 * Brand truth: the group engages through exactly two labels — "Start a project"
 * and "Apply for an internship" — everywhere an engagement CTA appears (header
 * tail, mobile drawer, page closers, footer Engage). Explore links ("Our
 * Companies", "Credential Verification") are navigation, not CTAs.
 *
 * The header is contextual: on `/internships` the reader is an applicant, so
 * the tail offers the application path instead of the group path.
 */

const repoRoot = path.resolve(__dirname, "..", "..", "..");

const APPROVED = new Set(["Start a project", "Apply for an internship"]);

const BANNED = [
  "Partner With Us",
  "Talk to us",
  "Get in touch",
  "Book a call",
  "Hire us",
  "Work with us",
  "Let's talk",
];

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

describe("G2 — CTA label discipline", () => {
  it("emits only approved engagement labels from the header cluster", () => {
    expect(navCtas.length).toBeGreaterThan(0);
    for (const cta of navCtas) {
      expect(APPROVED.has(cta.label), `"${cta.label}" is not an approved CTA label`).toBe(true);
    }
  });

  it("offers the application path on /internships and the project path elsewhere", () => {
    expect(navCtasFor("/internships")).toEqual([
      { label: "Apply for an internship", href: "#apply", variant: "primary" },
    ]);
    expect(navCtasFor("/internships/faq")).toEqual(navCtasFor("/internships"));
    for (const route of ["/", "/technology", "/labs", "/ventures", "/about", "/contact"]) {
      expect(navCtasFor(route), route).toEqual(navCtas);
      const [cta] = navCtasFor(route);
      expect(cta?.label, route).toBe("Start a project");
    }
  });

  it("no banned CTA label survives in public source", () => {
    const offenders: string[] = [];
    for (const file of collectSourceFiles(path.join(repoRoot, "src"))) {
      const source = readFileSync(file, "utf8");
      for (const label of BANNED) {
        if (source.includes(label)) {
          offenders.push(`${path.relative(repoRoot, file)}: "${label}"`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
