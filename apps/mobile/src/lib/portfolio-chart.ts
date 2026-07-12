export type PortfolioRangeId = "1m" | "6m" | "1y";

export interface PortfolioRange {
  readonly label: string;
  readonly factors: readonly number[];
  readonly dates: readonly string[];
}

export interface PortfolioChartPoint {
  readonly date: string;
  readonly value: number;
  readonly x: number;
  readonly y: number;
}

export const portfolioRanges: Record<PortfolioRangeId, PortfolioRange> = {
  "1m": {
    label: "1M",
    factors: [0.982, 0.987, 0.981, 0.991, 1],
    dates: ["14 jun", "21 jun", "28 jun", "5 jul", "11 jul"],
  },
  "6m": {
    label: "6M",
    factors: [0.932, 0.947, 0.958, 0.953, 0.973, 0.988, 1],
    dates: ["11 feb", "11 mar", "11 abr", "11 may", "11 jun", "1 jul", "11 jul"],
  },
  "1y": {
    label: "1A",
    factors: [
      0.874, 0.892, 0.905, 0.927, 0.919, 0.944, 0.956, 0.973, 0.968, 0.984, 0.992, 1,
    ],
    dates: [
      "ago 2025",
      "sep 2025",
      "oct 2025",
      "nov 2025",
      "dic 2025",
      "ene 2026",
      "feb 2026",
      "mar 2026",
      "abr 2026",
      "may 2026",
      "jun 2026",
      "jul 2026",
    ],
  },
};

export const portfolioRangeIds = Object.keys(portfolioRanges) as PortfolioRangeId[];

export function createPortfolioChartPoints(
  totalValueMinor: number,
  rangeId: PortfolioRangeId,
  width: number,
  height: number,
  padding = 12,
): readonly PortfolioChartPoint[] {
  const range = portfolioRanges[rangeId];
  const values = range.factors.map((factor) => Math.round(totalValueMinor * factor));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const visualPadding = Math.max((max - min) * 0.18, totalValueMinor * 0.01, 1);
  const lowerBound = min - visualPadding;
  const upperBound = max + visualPadding;
  const drawableWidth = Math.max(width - padding * 2, 1);
  const drawableHeight = Math.max(height - padding * 2, 1);

  return values.map((value, index) => ({
    date: range.dates[index] ?? "",
    value,
    x: padding + (index / Math.max(values.length - 1, 1)) * drawableWidth,
    y:
      padding +
      ((upperBound - value) / Math.max(upperBound - lowerBound, 1)) * drawableHeight,
  }));
}

/** Builds a small Catmull-Rom curve without pulling a charting dependency into mobile. */
export function createSmoothLinePath(points: readonly PortfolioChartPoint[]): string {
  const first = points[0];
  if (first === undefined) return "";
  if (points.length === 1) return `M ${first.x} ${first.y}`;

  let path = `M ${first.x} ${first.y}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index] ?? first;
    const previous = points[index - 1] ?? current;
    const next = points[index + 1] ?? current;
    const following = points[index + 2] ?? next;
    const controlOneX = current.x + (next.x - previous.x) / 6;
    const controlOneY = current.y + (next.y - previous.y) / 6;
    const controlTwoX = next.x - (following.x - current.x) / 6;
    const controlTwoY = next.y - (following.y - current.y) / 6;

    path += ` C ${controlOneX} ${controlOneY}, ${controlTwoX} ${controlTwoY}, ${next.x} ${next.y}`;
  }

  return path;
}

export function createAreaPath(
  linePath: string,
  points: readonly PortfolioChartPoint[],
  height: number,
): string {
  const first = points[0];
  const last = points.at(-1);
  if (linePath.length === 0 || first === undefined || last === undefined) return "";

  return `${linePath} L ${last.x} ${height} L ${first.x} ${height} Z`;
}

export function portfolioChange(points: readonly PortfolioChartPoint[]): number {
  const first = points[0]?.value ?? 0;
  const last = points.at(-1)?.value ?? 0;
  return (last / Math.max(first, 1) - 1) * 100;
}

export function nearestPortfolioPointIndex(
  locationX: number,
  width: number,
  pointCount: number,
): number {
  if (pointCount <= 1) return 0;
  const clampedX = Math.min(Math.max(locationX, 0), Math.max(width, 1));
  return Math.round((clampedX / Math.max(width, 1)) * (pointCount - 1));
}
