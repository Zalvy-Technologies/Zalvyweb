import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  DEFAULT_CONTACT_HREF,
  DEFAULT_STAGE,
  stageForPath,
  withIntent,
  type FunnelIntent,
} from "@/config/funnel";

/**
 * Phase 6 — stage-aware CTA routing (audit §6.3, G12).
 *
 * The site has one conversion endpoint and no new funnel. These tests pin the
 * three properties that make the existing CTAs stage-aware:
 *
 *   1. every route resolves to the intended lead stage (the header reads it);
 *   2. every `/contact` link in the source carries an `?intent=` that the
 *      contact form can actually preselect (server enum ∩ form options);
 *   3. nothing ships a bare `/contact` href anymore.
 */

const SRC = fileURLToPath(new URL("../..", import.meta.url));

function read(relativePath: string): string {
  return readFileSync(join(SRC, relativePath), "utf8");
}

/** Every `.ts`/`.tsx` file under `src/`, excluding the tests themselves. */
function walkSource(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "__tests__") walkSource(full, out);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

/** Every lead intent referenced anywhere in `src/`: page hrefs + stage map. */
function collectEmittedIntents(): Set<string> {
  const found = new Set<string>();
  for (const file of walkSource(SRC)) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/\?intent=([a-z]+)/g)) {
      if (match[1]) found.add(match[1]);
    }
    for (const match of source.matchAll(/\bintent: "([a-z]+)"/g)) {
      if (match[1]) found.add(match[1]);
    }
  }
  return found;
}

describe("funnel — stage routing", () => {
  const cases: [pathname: string, intent: FunnelIntent][] = [
    // Group-level stages fall back to the default.
    ["/", "partnership"],
    ["/about", "partnership"],
    ["/companies", "partnership"],
    ["/insights", "partnership"],
    ["/insights/the-long-view", "partnership"],
    ["/verify", "partnership"],
    ["/contact", "partnership"],
    ["/legal/privacy", "partnership"],
    ["/not-a-route", "partnership"],
    // Division stages match their prefix, at any depth.
    ["/technology", "enterprise"],
    ["/technology/engagement-model", "enterprise"],
    ["/internships", "education"],
    ["/internships/apply", "education"],
    ["/labs", "partnership"],
    ["/ventures", "ventures"],
    ["/ventures/criteria", "ventures"],
    // Boundary safety: a longer unknown route must not borrow a stage.
    ["/technologyx", "partnership"],
    ["/labs-and-ventures", "partnership"],
  ];

  it.each(cases)("resolves %s → %s", (pathname, intent) => {
    expect(stageForPath(pathname).intent).toBe(intent);
  });

  it("falls back to the group stage rather than throwing", () => {
    expect(stageForPath("")).toEqual(DEFAULT_STAGE);
  });
});

describe("funnel — withIntent", () => {
  it("appends the intent to a bare /contact href", () => {
    expect(withIntent("/contact", "enterprise")).toBe("/contact?intent=enterprise");
  });

  it("merges with an existing query string", () => {
    expect(withIntent("/contact?ref=email", "ventures")).toBe(
      "/contact?ref=email&intent=ventures",
    );
  });

  it("never overwrites an intent that is already present", () => {
    expect(withIntent("/contact?intent=media", "enterprise")).toBe("/contact?intent=media");
  });

  it("leaves non-contact hrefs untouched, including prefix lookalikes", () => {
    expect(withIntent("/companies", "enterprise")).toBe("/companies");
    expect(withIntent("/contacting", "media")).toBe("/contacting");
    expect(withIntent("https://example.com/contact", "media")).toBe(
      "https://example.com/contact",
    );
  });

  it("defaults to the group-stage intent", () => {
    expect(DEFAULT_CONTACT_HREF).toBe("/contact?intent=partnership");
  });
});

describe("funnel — intent parity with the server and the form", () => {
  it("emits only intents the leads API validates", () => {
    const route = read("app/api/v1/leads/route.ts");
    const enumBlock = /z\.enum\(\[([^\]]+)\]\)/.exec(route);
    expect(enumBlock, "leads route z.enum([...]) not found").toBeTruthy();
    const serverIntents = new Set(
      [...(enumBlock?.[1] ?? "").matchAll(/"([a-z]+)"/g)].map((m) => m[1]),
    );
    for (const intent of collectEmittedIntents()) {
      expect(serverIntents.has(intent), `intent "${intent}" rejected by the API`).toBe(true);
    }
  });

  it("emits only intents the contact form can preselect", () => {
    const form = read("app/(marketing)/contact/contact-form.tsx");
    const formOptions = new Set(
      [...form.matchAll(/value: "([a-z]+)"/g)].map((m) => m[1]),
    );
    expect(formOptions.size, "contact form reason options not found").toBeGreaterThan(0);
    for (const intent of collectEmittedIntents()) {
      expect(formOptions.has(intent), `no form option for intent "${intent}"`).toBe(true);
    }
  });
});

describe("funnel — source wiring", () => {
  it("ships no bare /contact href in any component or page", () => {
    const bare: string[] = [];
    for (const file of walkSource(SRC)) {
      if (!file.endsWith(".tsx")) continue;
      const source = readFileSync(file, "utf8");
      if (/(?:href|Href)="\/contact"/.test(source)) {
        bare.push(file.slice(SRC.length).replaceAll("\\", "/"));
      }
    }
    expect(bare).toEqual([]);
  });

  it("routes the header CTA through the stage map on both surfaces", () => {
    const header = read("components/layout/header.tsx");
    // Desktop header and mobile drawer each wrap their navCtas link.
    expect(header.match(/withIntent\(cta\.href/g)?.length).toBe(2);
    expect(header).toContain("stageForPath(pathname)");
  });

  it("offers distinct business-project and student-internship paths", () => {
    for (const file of ["components/sections/group-cta.tsx", "components/sections/hero.tsx"]) {
      const source = read(file);
      expect(source).toContain("Start a project");
      expect(source).toContain("/contact?intent=enterprise");
      expect(source).toContain("Apply for an internship");
      expect(source).toContain("/internships");
    }
  });

  it("routes footer conversion links through the stage map", () => {
    const footer = read("components/layout/footer.tsx");
    expect(footer).toContain("isContactHref(item.href)");
    expect(footer).toContain("StageLink");
  });
});
