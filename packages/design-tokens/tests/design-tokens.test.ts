import { describe, expect, it } from "vitest";

import { colors, designTokens, motion, radii, spacing, typography } from "../src/index";

describe("design tokens", () => {
  it("keeps the README brand palette exact", () => {
    expect(colors).toEqual({
      brandPrimary: "#155EEF",
      brandSoft: "#EEF4FF",
      canvas: "#F7F7F5",
      surface: "#FFFFFF",
      ink: "#101828",
      textSecondary: "#667085",
      border: "#E4E7EC",
      success: "#2F9E44",
      warning: "#D97706",
      danger: "#D92D20",
    });
  });

  it("uses the documented geometry and motion", () => {
    expect(spacing[1]).toBe(4);
    expect(spacing[2]).toBe(8);
    expect(radii).toMatchObject({ card: 22, collection: 16, control: 12, thumbnail: 10 });
    expect(motion.duration).toEqual({
      brief: 150,
      standard: 220,
      panel: 300,
      panelMin: 280,
      panelMax: 320,
    });
  });

  it("uses Manrope and only the four approved weights", () => {
    expect(typography.fontFamily).toBe("Manrope");
    expect(Object.values(typography.fontWeights)).toEqual([400, 500, 600, 700]);
    expect(typography.web.display).toEqual({
      fontSize: 48,
      lineHeight: 56,
      fontWeight: 700,
    });
    expect(designTokens.typography.mobile.h1).toEqual({
      fontSize: 30,
      lineHeight: 36,
      fontWeight: 700,
    });
  });
});
