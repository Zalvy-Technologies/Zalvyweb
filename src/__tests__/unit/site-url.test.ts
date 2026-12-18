import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { validateEnv } from "@/lib/env";
import {
  breadcrumbSchema,
  organizationSchema,
  serviceSchema,
  websiteSchema,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/page-metadata";
import { absoluteUrl, SITE_HOST, SITE_URL } from "@/lib/site-url";

const ROOT = path.resolve(__dirname, "..", "..", "..");

/** Assert that a generated first-party URL uses the configured origin. */
function expectSiteOrigin(value: unknown): void {
  expect(typeof value).toBe("string");
  if (typeof value !== "string") return;
  expect(new URL(value).origin).toBe(SITE_URL);
}

function sourceFiles(dir = path.join(ROOT, "src"), acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry !== "__tests__") sourceFiles(full, acc);
    } else if (/\.tsx?$/.test(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("SITE_URL — one canonical origin", () => {
  it("validates the configured origin and derives root-relative URLs", () => {
    expect(SITE_URL).toBe("https://example.test");
    expect(SITE_HOST).toBe("example.test");
    expect(absoluteUrl("/about")).toBe("https://example.test/about");
    expect(absoluteUrl("/verify?id=SHR-2026-X892")).toBe(
      "https://example.test/verify?id=SHR-2026-X892",
    );
  });

  it("fails closed when production SITE_URL is missing or malformed", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SITE_URL", "");
    expect(() => validateEnv()).toThrow(/SITE_URL/);

    vi.stubEnv("SITE_URL", "https://example.com/path");
    expect(() => validateEnv()).toThrow(/without a path/);

    vi.stubEnv("SITE_URL", "javascript:alert(1)");
    expect(() => validateEnv()).toThrow(/http or https/);
  });

  it("uses SITE_URL for every sitemap and robots URL", () => {
    for (const entry of sitemap()) expectSiteOrigin(entry.url);
    const policy = robots();
    expectSiteOrigin(policy.sitemap);
    expectSiteOrigin(policy.host);
  });

  it("uses SITE_URL for generated metadata", () => {
    const meta = buildPageMetadata({ title: "About", description: "D", path: "/about" });
    expectSiteOrigin(meta.openGraph?.url);
  });

  it("uses SITE_URL for first-party JSON-LD identities and links", () => {
    const organization = organizationSchema();
    expectSiteOrigin(organization.url);
    expectSiteOrigin(organization.logo);
    expectSiteOrigin(organization["@id"]);

    const website = websiteSchema();
    expectSiteOrigin(website.url);
    expectSiteOrigin(website["@id"]);

    const breadcrumbs = breadcrumbSchema([{ name: "Technology", path: "/technology" }]);
    const items = breadcrumbs.itemListElement as { item?: unknown }[];
    expect(items).toHaveLength(1);
    for (const item of items) expectSiteOrigin(item.item);

    const service = serviceSchema({
      slug: "technology",
      path: "/technology#ai-systems",
      name: "AI Systems",
      description: "D",
      serviceType: "AI Systems",
    });
    expectSiteOrigin(service.url);
    expectSiteOrigin(service["@id"]);
  });

  it("has exactly one production SITE_URL assignment", () => {
    const production = readFileSync(path.join(ROOT, ".env.production"), "utf8");
    const assignments = production.match(/^SITE_URL=/gm) ?? [];
    expect(assignments).toHaveLength(1);
    const assignment = /^SITE_URL=(.+)$/m.exec(production);
    expect(assignment).not.toBeNull();
    expect(() => new URL(assignment?.[1] ?? "")).not.toThrow();
  });

  it("contains no hardcoded deployment host in application source", () => {
    const offenders = sourceFiles().filter((file) =>
      /https:\/\/(?:app\.)?(?:shribhuti\.com|zalvyweb\.vercel\.app)/.test(
        readFileSync(file, "utf8"),
      ),
    );
    expect(offenders).toEqual([]);
  });
});
