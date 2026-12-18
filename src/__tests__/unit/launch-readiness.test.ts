// @vitest-environment node
/**
 * Phase 14 (V10) — launch-readiness invariants.
 *
 * Phase 14 consolidated the documentation and removed the pre-rebrand residue
 * from the files that ship. These tests make that consolidation self-defending:
 * a legacy brand string, an undocumented environment variable, an un-bannered
 * historical document, or a drifting documentation index fails the build.
 *
 * The checks are deliberately structural — they read the repository as it is
 * committed, not a mock of it.
 */
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const DOCS = join(ROOT, "docs");

function read(relativePath: string): string {
  return readFileSync(join(ROOT, relativePath), "utf8");
}

/** Every `.md` file in `docs/`. */
function docFiles(): string[] {
  return readdirSync(DOCS).filter((name) => name.endsWith(".md")).sort();
}

/** Every source file under `src/`, plus the Next config. */
function sourceFiles(dir = join(ROOT, "src")): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

/** The pre-rebrand vocabulary, in any casing. */
const LEGACY_BRAND = /\b(zalvy)\b|\b(zlv)-|\b(zal)-/i;

/** Files that ship to a deployment or are read by contributors. */
const OPERATIONAL_FILES = [
  "docker-compose.yml",
  ".env.example",
  "prisma/schema.prisma",
  "CONTRIBUTING.md",
  "README.md",
];

/** Variables the platform sets for us — never part of the operator's contract. */
const PLATFORM_PROVIDED = new Set(["NODE_ENV", "VERCEL"]);

/** The 13 current-canon documents (the V10 phase records are derived below). */
const CURRENT_CANON = [
  "INDEX.md",
  "LAUNCH_CHECKLIST.md",
  "LEGACY_DOCUMENTATION.md",
  "PROOF_COLLECTION_SYSTEM.md",
  "PROOF_GAP.md",
  "SEO_BASELINE.md",
  "SEO_CONTENT_ROADMAP.md",
  "SEO_ROUTE_MATRIX.md",
  "SHRIBHUTI_BRAND_BIBLE.md",
  "SHRIBHUTI_BRAND_STRATEGY.md",
  "SHRIBHUTI_OPERATING_SYSTEM.md",
  "SHRIBHUTI_TECH_STACK.md",
  "V10_ROADMAP.md",
];

/** The two documents of the pre-V10 SHRIBHUTI-era plan series. */
const PRE_V10_PLAN = new Set(["REDESIGN_AUDIT_2026.md", "GROWTH_PLAYBOOK_2026.md"]);

/** The banner that marks a document as historical. */
const HISTORICAL_BANNER = /^> \*\*(Historical document|Legacy document|Superseded)/;

describe("Phase 14 — operational files carry no legacy brand", () => {
  it("has no pre-rebrand vocabulary in the files that ship", () => {
    const offenders: string[] = [];
    for (const file of OPERATIONAL_FILES) {
      if (LEGACY_BRAND.test(read(file))) offenders.push(file);
    }
    for (const file of readdirSync(join(ROOT, "db", "migrations"))) {
      const path = `db/migrations/${file}`;
      if (LEGACY_BRAND.test(read(path))) offenders.push(path);
    }
    expect(offenders).toEqual([]);
  });

  it("names the database after the group", () => {
    const compose = read("docker-compose.yml");
    expect(compose).toContain("POSTGRES_DB: shribhuti");
    expect(compose).toContain("POSTGRES_USER: shribhuti");
    expect(compose).toContain("shribhuti_dev_password");
  });
});

describe("Phase 14 — the environment contract is documented", () => {
  /** Every `process.env.<NAME>` the code reads. */
  function envVarsInUse(): string[] {
    const files = [...sourceFiles(), join(ROOT, "next.config.ts")];
    const found = new Set<string>();
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const match of text.matchAll(/process\.env\.([A-Z][A-Z0-9_]*)/g)) {
        const name = match[1];
        if (name !== undefined && !PLATFORM_PROVIDED.has(name)) found.add(name);
      }
    }
    return [...found].sort();
  }

  it("declares every variable the code reads in .env.example", () => {
    const template = read(".env.example");
    const missing = envVarsInUse().filter((name) => !template.includes(name));
    expect(missing).toEqual([]);
  });

  it("states every template variable in the launch checklist", () => {
    const template = read(".env.example");
    const checklist = read("docs/LAUNCH_CHECKLIST.md");
    const declared = new Set(
      [...template.matchAll(/^#?\s*([A-Z][A-Z0-9_]*)=/gm)]
        .map((match) => match[1])
        .filter((name): name is string => name !== undefined),
    );
    const unstated = [...declared].filter((name) => !checklist.includes(name)).sort();
    expect(unstated).toEqual([]);
  });
});

describe("Phase 14 — the documentation index is true", () => {
  it("lists the current-canon documents and they all exist", () => {
    const index = read("docs/INDEX.md");
    for (const name of CURRENT_CANON) {
      expect(docFiles()).toContain(name);
      expect(index).toContain(name);
    }
  });

  it("counts the documentation families exactly as they exist", () => {
    const files = docFiles();
    const index = read("docs/INDEX.md");

    const zalvy = files.filter((name) => name.startsWith("ZALVY_"));
    const oldPhase = files.filter((name) => /^PHASE_\d/.test(name));
    const v10Phase = files.filter((name) => /^V10_PHASE\d/.test(name));
    const plan = files.filter((name) => PRE_V10_PLAN.has(name));

    const canon = new Set([...CURRENT_CANON, ...v10Phase]);
    const snapshot = files.filter(
      (name) => !canon.has(name) && !zalvy.includes(name) && !oldPhase.includes(name) && !plan.includes(name),
    );

    const stated = (pattern: RegExp): number => {
      const value = index.match(pattern)?.[1];
      if (value === undefined) {
        throw new Error(`index does not state a count for ${String(pattern)}`);
      }
      return Number(value);
    };

    expect(stated(/\| `ZALVY_\*\.md` \| (\d+) \|/)).toBe(zalvy.length);
    expect(stated(/\| `PHASE_\*\.md` \(old numbering\) \| (\d+) \|/)).toBe(oldPhase.length);
    expect(stated(/\| Pre-V10 snapshots \| (\d+) \|/)).toBe(snapshot.length);
    expect(stated(/\| Pre-V10 plan series \| (\d+) \|/)).toBe(plan.length);
    expect(stated(/Current canon — (\d+) documents/)).toBe(CURRENT_CANON.length);
    expect(stated(/The V10 programme record — (\d+) documents/)).toBe(v10Phase.length);
    expect(stated(/Historical — (\d+) documents/)).toBe(
      zalvy.length + oldPhase.length + snapshot.length + plan.length,
    );
  });

  it("marks every historical document with a banner", () => {
    const files = docFiles();
    const canon = new Set([
      ...CURRENT_CANON,
      ...files.filter((name) => /^V10_PHASE\d/.test(name)),
    ]);
    const unmarked = files.filter((name) => !canon.has(name)).filter((name) => {
      const text = readFileSync(join(DOCS, name), "utf8");
      return !HISTORICAL_BANNER.test(text.replace(/^\uFEFF/, ""));
    });
    expect(unmarked).toEqual([]);
  });
});

describe("Phase 14 — the launch path is reachable", () => {
  it("points the repository README at the launch checklist", () => {
    expect(read("README.md")).toContain("docs/LAUNCH_CHECKLIST.md");
  });

  it("records the standalone serve procedure in both places it is needed", () => {
    const readme = read("README.md");
    const stack = read("docs/SHRIBHUTI_TECH_STACK.md");
    const checklist = read("docs/LAUNCH_CHECKLIST.md");
    for (const text of [readme, stack, checklist]) {
      expect(text).toContain(".next/static");
      expect(text).toContain("public");
    }
  });

  it("keeps the local env file out of version control", () => {
    const ignore = read(".gitignore");
    expect(ignore.split(/\r?\n/).map((line) => line.trim())).toContain(".env");
  });
});

describe("Phase 14 — the repository is a working tree", () => {
  it("has a docs directory that is not empty", () => {
    expect(statSync(DOCS).isDirectory()).toBe(true);
    expect(docFiles().length).toBeGreaterThan(50);
  });
});
