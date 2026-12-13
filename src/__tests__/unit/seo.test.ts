import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import { describe, expect, it } from "vitest";

import { buildPageMetadata } from "@/lib/page-metadata";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/site-url";

/**
 * G10 (Phase 11) — canonical and per-route metadata regression net.
 *
 * The root-layout canonical footgun (a `canonical: "/"` in `src/app/layout.tsx`
 * that silently pointed every metadata-less route at the homepage) is guarded
 * here at two levels:
 *  - source level: the layout must not declare a canonical at all;
 *  - route level: every marketing page must export its own metadata, and
 *    `buildPageMetadata` must always emit a per-path canonical.
 *
 * G14 (Phase 12) — English-first acceptance guards live here too: `lang="en"`,
 * pinned `en_US` locale, no hreflang, no i18n runtime.
 */

const repoRoot = path.resolve(__dirname, "..", "..", "..");

function readSource(relPath: string): string {
  return readFileSync(path.join(repoRoot, relPath), "utf8");
}

/** Recursively collect `page.tsx` / `page.tsx` route files under a directory. */
function collectRouteFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      collectRouteFiles(full, acc);
    } else if (entry === "page.tsx") {
      acc.push(full);
    }
  }
  return acc;
}

/** Recursively collect every `.ts` / `.tsx` file under a directory. */
function collectSourceFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      collectSourceFiles(full, acc);
    } else if (/\.(ts|tsx)$/.test(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

describe("root layout canonical (G10)", () => {
  it("declares no canonical of its own", () => {
    const source = readSource("src/app/layout.tsx");
    // Matches an actual `canonical: "…"` property, not the explanatory comment.
    expect(source).not.toMatch(/canonical\s*:\s*["'`]/);
  });

  it("still declares metadataBase so relative canonicals resolve", () => {
    const source = readSource("src/app/layout.tsx");
    expect(source).toContain("metadataBase");
  });
});

describe("every marketing route owns its metadata", () => {
  const routeFiles = collectRouteFiles(path.join(repoRoot, "src", "app", "(marketing)"));

  it("finds the expected route set", () => {
    expect(routeFiles.length).toBeGreaterThanOrEqual(15);
  });

  it.each(routeFiles.map((file) => [path.relative(repoRoot, file), file]))(
    "%s exports metadata or generateMetadata",
    (_rel, file) => {
      const source = readFileSync(file, "utf8");
      const declares = /export\s+(const\s+metadata|async\s+function\s+generateMetadata)/.test(
        source,
      );
      const viaHelper = /buildPageMetadata\s*\(/.test(source);
      expect(declares || viaHelper).toBe(true);
    },
  );
});

/** Narrow `Metadata["robots"]` (`string | Robots`) to its boolean index flag. */
function robotsIndex(meta: Metadata): boolean | undefined {
  const robots = meta.robots;
  if (!robots || typeof robots === "string") return undefined;
  return robots.index;
}

describe("buildPageMetadata", () => {
  it("emits a canonical equal to the route path", () => {
    const meta = buildPageMetadata({ title: "T", description: "D", path: "/technology" });
    expect(meta.alternates?.canonical).toBe("/technology");
  });

  it("defaults to the root path when none is given", () => {
    const meta = buildPageMetadata({ title: "T", description: "D" });
    expect(meta.alternates?.canonical).toBe("/");
  });

  it("emits an absolute OpenGraph URL", () => {
    const meta = buildPageMetadata({ title: "T", description: "D", path: "/about" });
    expect(meta.openGraph?.url).toBe(absoluteUrl("/about"));
  });

  it("indexes by default and honours indexable: false", () => {
    const indexed = buildPageMetadata({ title: "T", description: "D", path: "/about" });
    expect(robotsIndex(indexed)).toBe(true);

    const hidden = buildPageMetadata({
      title: "T",
      description: "D",
      path: "/login",
      indexable: false,
    });
    expect(robotsIndex(hidden)).toBe(false);
    const hiddenRobots = hidden.robots && typeof hidden.robots !== "string" ? hidden.robots : null;
    expect(hiddenRobots?.follow).toBe(false);
  });

  it("uses the title template convention (page — brand)", () => {
    const meta = buildPageMetadata({ title: "Labs", description: "D", path: "/labs" });
    // The helper sets a plain title; the template lives in the root layout.
    expect(meta.title).toBe("Labs");
    expect(readSource("src/app/layout.tsx")).toContain("template");
  });
});

describe("English-first acceptance (G14, Phase 12)", () => {
  it('root element declares lang="en"', () => {
    expect(readSource("src/app/layout.tsx")).toMatch(/<html[^>]*lang="en"/);
  });

  it("site locale is pinned to en_US", () => {
    expect(site.locale).toBe("en_US");
  });

  it("ships no hreflang alternates (single-locale site)", () => {
    const files = collectSourceFiles(path.join(repoRoot, "src")).filter(
      (file) => !file.includes("__tests__"),
    );
    const offenders = files.filter((file) => readFileSync(file, "utf8").includes("hreflang"));
    expect(offenders).toEqual([]);
  });

  it("ships no i18n runtime dependency", () => {
    const pkg = JSON.parse(readSource("package.json")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const i18nLibs = ["next-intl", "react-intl", "@lingui/react", "i18next", "react-i18next"];
    const found = i18nLibs.filter((lib) => lib in deps);
    expect(found).toEqual([]);
  });
});
