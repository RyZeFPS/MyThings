import { describe, expect, it } from "vitest";

import {
  createAreaPath,
  createPortfolioChartPoints,
  createSmoothLinePath,
  nearestPortfolioPointIndex,
  portfolioChange,
} from "../src/lib/portfolio-chart";

describe("portfolio chart", () => {
  it("creates bounded points for the selected range", () => {
    const points = createPortfolioChartPoints(1_248_000, "1m", 320, 112);

    expect(points).toHaveLength(5);
    expect(points[0]?.x).toBe(12);
    expect(points.at(-1)?.x).toBe(308);
    expect(points.every((point) => point.y >= 12 && point.y <= 100)).toBe(true);
    expect(points.at(-1)?.value).toBe(1_248_000);
  });

  it("builds a closed area from the smooth line", () => {
    const points = createPortfolioChartPoints(1_248_000, "6m", 320, 112);
    const line = createSmoothLinePath(points);

    expect(line).toMatch(/^M 12 /);
    expect(line).toContain(" C ");
    expect(createAreaPath(line, points, 112)).toMatch(/L 12 112 Z$/);
  });

  it("selects the nearest point and reports the simulated change", () => {
    const points = createPortfolioChartPoints(1_248_000, "1y", 320, 112);

    expect(nearestPortfolioPointIndex(-20, 320, points.length)).toBe(0);
    expect(nearestPortfolioPointIndex(160, 320, points.length)).toBe(6);
    expect(nearestPortfolioPointIndex(500, 320, points.length)).toBe(11);
    expect(portfolioChange(points)).toBeGreaterThan(14);
  });
});
