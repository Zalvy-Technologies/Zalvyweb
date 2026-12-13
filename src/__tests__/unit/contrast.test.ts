import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const css = readFileSync(path.resolve(__dirname, "..", "..", "styles", "tokens.css"), "utf8");

type Rgb = readonly [number, number, number];

function themeBlock(theme: "dark" | "light" | "high-contrast"): string {
  const match = new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([^}]*)\\}`).exec(css);
  if (!match?.[1]) throw new Error(`Missing ${theme} token block`);
  return match[1];
}

function token(block: string, name: string): Rgb {
  const match = new RegExp(`--token-${name}:\\s*(\\d+)\\s+(\\d+)\\s+(\\d+)\\s*;`).exec(block);
  if (!match) throw new Error(`Missing RGB token ${name}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function luminance([r, g, b]: Rgb): number {
  const channels = [r, g, b].map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const [red = 0, green = 0, blue = 0] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: Rgb, background: Rgb): number {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe("design tokens — meaningful text contrast", () => {
  it.each(["dark", "light", "high-contrast"] as const)(
    "%s subtle text meets WCAG AA on every neutral surface",
    (theme) => {
      const block = themeBlock(theme);
      const foreground = token(block, "foreground-subtle");
      for (const surface of ["canvas", "surface", "surface-raised", "surface-overlay"]) {
        const background = token(block, surface);
        expect(contrast(foreground, background), `${theme} ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  it("preserves the original faint values for decorative-only use", () => {
    expect(token(themeBlock("dark"), "foreground-decorative")).toEqual([106, 111, 120]);
    expect(token(themeBlock("light"), "foreground-decorative")).toEqual([128, 131, 138]);
  });
});
