import { describe, expect, it } from "vitest";

import { opticalStrokeWidth } from "@/components/layout/logo";

/**
 * G1 legibility floor: at 16px the standard stroke (5/120) renders at 0.67px,
 * which breaks the loop into hairlines. The optical floor keeps the rendered
 * stroke at or above ~1.4px for every size under 24px, and changes nothing
 * at or above the standard 24px minimum.
 */
describe("optical stroke floor (16px legibility)", () => {
  it("keeps the rendered stroke legible at 16px", () => {
    const stroke = opticalStrokeWidth(16, 5);
    expect((stroke / 120) * 16).toBeGreaterThanOrEqual(1.4);
  });

  it("keeps the rendered stroke legible across the sub-24px range", () => {
    for (const size of [16, 18, 20, 22, 23]) {
      const stroke = opticalStrokeWidth(size, 5);
      expect((stroke / 120) * size).toBeGreaterThanOrEqual(1.4);
    }
  });

  it("leaves the standard mark untouched at 24px and above", () => {
    expect(opticalStrokeWidth(24, 5)).toBe(5);
    expect(opticalStrokeWidth(30, 5)).toBe(5);
    expect(opticalStrokeWidth(384, 1.25)).toBe(1.25);
  });

  it("never thins an explicitly heavier stroke", () => {
    expect(opticalStrokeWidth(16, 14)).toBe(14);
  });
});
