"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

import { formatMoney } from "@mythings/domain";
import { Card } from "@mythings/ui-web";

type RangeId = "1m" | "6m" | "1y";

const ranges = {
  "1m": {
    label: "1M",
    points: [0.982, 0.987, 0.981, 0.991, 1],
    dates: ["14 jun", "21 jun", "28 jun", "5 jul", "11 jul"],
  },
  "6m": {
    label: "6M",
    points: [0.932, 0.947, 0.958, 0.953, 0.973, 0.988, 1],
    dates: ["11 feb", "11 mar", "11 abr", "11 may", "11 jun", "1 jul", "11 jul"],
  },
  "1y": {
    label: "1A",
    points: [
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
} as const;

const chartWidth = 640;
const chartHeight = 184;
const chartPadding = 10;

function useAnimatedValue(target: number): number {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedMotionFrame = window.requestAnimationFrame(() => {
        valueRef.current = target;
        setValue(target);
      });
      return () => window.cancelAnimationFrame(reducedMotionFrame);
    }

    const from = valueRef.current;
    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / 850, 1);
      const eased = 1 - (1 - progress) ** 3;
      const nextValue = Math.round(from + (target - from) * eased);
      valueRef.current = nextValue;
      setValue(nextValue);

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

export function PortfolioOverview({
  activeLoanCount,
  activeWarrantyCount,
  currency,
  itemCount,
  totalValueMinor,
}: {
  readonly activeLoanCount: number;
  readonly activeWarrantyCount: number;
  readonly currency: string;
  readonly itemCount: number;
  readonly totalValueMinor: number;
}) {
  const [range, setRange] = useState<RangeId>("1y");
  const activeRange = ranges[range];
  const [selectedIndex, setSelectedIndex] = useState(activeRange.points.length - 1);

  const points = useMemo(() => {
    const values = activeRange.points.map((factor) =>
      Math.round(totalValueMinor * factor),
    );
    const min = Math.min(...values);
    const max = Math.max(...values);
    const visualPadding = Math.max((max - min) * 0.18, totalValueMinor * 0.01);
    const lowerBound = min - visualPadding;
    const upperBound = max + visualPadding;
    const drawableWidth = chartWidth - chartPadding * 2;
    const drawableHeight = chartHeight - chartPadding * 2;

    return values.map((value, index) => ({
      date: activeRange.dates[index] ?? "",
      value,
      x: chartPadding + (index / Math.max(values.length - 1, 1)) * drawableWidth,
      y:
        chartPadding +
        ((upperBound - value) / Math.max(upperBound - lowerBound, 1)) * drawableHeight,
    }));
  }, [activeRange, totalValueMinor]);

  const selectedPoint = points[Math.min(selectedIndex, points.length - 1)] ?? points[0];
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${points.at(-1)?.x ?? chartWidth} ${chartHeight} L ${points[0]?.x ?? 0} ${chartHeight} Z`;
  const change =
    ((points.at(-1)?.value ?? 0) / Math.max(points[0]?.value ?? 1, 1) - 1) * 100;

  const selectRange = (nextRange: RangeId) => {
    setRange(nextRange);
    setSelectedIndex(ranges[nextRange].points.length - 1);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = Math.min(Math.max(event.clientX - bounds.left, 0), bounds.width);
    const nextIndex = Math.round(
      (relativeX / Math.max(bounds.width, 1)) * (points.length - 1),
    );
    setSelectedIndex((current) => (current === nextIndex ? current : nextIndex));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    setSelectedIndex((current) =>
      event.key === "ArrowLeft"
        ? Math.max(current - 1, 0)
        : Math.min(current + 1, points.length - 1),
    );
  };

  return (
    <Card className="ui-enter relative overflow-hidden p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-[0_14px_35px_rgb(16_24_40_/_8%)] sm:p-7">
      <div className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-muted">
                Tu patrimonio físico estimado
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-brand">
                <LockKeyhole aria-hidden className="size-3" /> Privado
              </span>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Valor actual
            </p>
            <AnimatedMoney currency={currency} target={totalValueMinor} />
            <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-success">
              <span className="grid size-6 place-items-center rounded-full bg-success/10">
                <ArrowUpRight aria-hidden className="size-3.5" />
              </span>
              +{change.toLocaleString("es-ES", { maximumFractionDigits: 1 })}% en{" "}
              {activeRange.label}
            </div>
          </div>

          <div
            className="inline-flex rounded-full border border-line bg-white/80 p-1 shadow-sm"
            aria-label="Periodo de la gráfica"
          >
            {(Object.keys(ranges) as RangeId[]).map((rangeId) => (
              <button
                key={rangeId}
                type="button"
                aria-pressed={range === rangeId}
                onClick={() => selectRange(rangeId)}
                className={`min-h-8 rounded-full px-3 text-xs font-bold transition-[background-color,color,transform] duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-brand ${
                  range === rangeId
                    ? "bg-ink text-white"
                    : "text-muted hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {ranges[rangeId].label}
              </button>
            ))}
          </div>
        </div>

        <div
          role="img"
          tabIndex={0}
          aria-label={`Evolución simulada del patrimonio durante ${activeRange.label}. Usa las flechas izquierda y derecha para consultar cada punto.`}
          onKeyDown={handleKeyDown}
          onPointerLeave={() => setSelectedIndex(points.length - 1)}
          onPointerMove={handlePointerMove}
          className="relative mt-7 overflow-hidden rounded-collection border border-brand/10 bg-[linear-gradient(180deg,rgb(238_244_255_/_0.85),rgb(255_255_255_/_0.7))] px-2 pt-8 outline-none transition-[border-color,box-shadow] duration-200 hover:border-brand/20 hover:shadow-inner focus-visible:ring-2 focus-visible:ring-brand/35"
        >
          {selectedPoint ? (
            <div
              className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/15 bg-white px-2.5 py-1 text-[11px] font-bold text-ink shadow-sm transition-[left] duration-150"
              style={{
                left: `clamp(4.75rem, ${(selectedPoint.x / chartWidth) * 100}%, calc(100% - 4.75rem))`,
              }}
            >
              {selectedPoint.date} · {formatMoney(selectedPoint.value, currency)}
            </div>
          ) : null}
          <svg
            key={range}
            aria-hidden
            className="h-40 w-full overflow-visible"
            preserveAspectRatio="none"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          >
            <defs>
              <linearGradient id="portfolio-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#155EEF" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#155EEF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((ratio) => (
              <line
                key={ratio}
                x1="0"
                x2={chartWidth}
                y1={chartHeight * ratio}
                y2={chartHeight * ratio}
                stroke="#DCE4F2"
                strokeDasharray="4 7"
                strokeWidth="1"
              />
            ))}
            <path
              className="portfolio-chart-area"
              d={areaPath}
              fill="url(#portfolio-area)"
            />
            <path
              className="portfolio-chart-line"
              d={linePath}
              fill="none"
              pathLength="1"
              stroke="#155EEF"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
            />
            {selectedPoint ? (
              <>
                <line
                  x1={selectedPoint.x}
                  x2={selectedPoint.x}
                  y1={selectedPoint.y}
                  y2={chartHeight}
                  stroke="#155EEF"
                  strokeDasharray="4 5"
                  strokeOpacity="0.45"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx={selectedPoint.x}
                  cy={selectedPoint.y}
                  fill="white"
                  r="7"
                  stroke="#155EEF"
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            ) : null}
          </svg>
          <div className="flex items-center justify-between px-2 pb-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">
            <span>{points[0]?.date}</span>
            <span>{points.at(-1)?.date}</span>
          </div>
        </div>

        {selectedPoint ? (
          <p aria-atomic="true" aria-live="polite" className="sr-only">
            Punto seleccionado: {selectedPoint.date},{" "}
            {formatMoney(selectedPoint.value, currency)}
          </p>
        ) : null}

        <p className="mt-3 text-[11px] leading-5 text-muted">
          Histórico simulado a partir de valores manuales · no es una tasación.
        </p>

        <div className="mt-5 grid grid-cols-3 divide-x divide-line border-t border-line pt-5">
          <Metric label="objetos" value={itemCount} className="pr-3" />
          <Metric label="garantías" value={activeWarrantyCount} className="px-3" />
          <Metric label="préstamos" value={activeLoanCount} className="pl-3" />
        </div>
      </div>
    </Card>
  );
}

function AnimatedMoney({ currency, target }: { currency: string; target: number }) {
  const animatedValue = useAnimatedValue(target);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {formatMoney(target, currency)}
      </p>
      <p
        aria-hidden
        data-testid="portfolio-value"
        className="mt-1 text-4xl font-bold tabular-nums tracking-[-0.055em] text-ink sm:text-5xl"
      >
        {formatMoney(animatedValue, currency)}
      </p>
    </>
  );
}

function Metric({
  className,
  label,
  value,
}: {
  readonly className: string;
  readonly label: string;
  readonly value: number;
}) {
  return (
    <div className={className}>
      <p className="text-xl font-bold tabular-nums sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs font-semibold text-muted">{label}</p>
    </div>
  );
}
