import { colors, radii, spacing, typography } from "@mythings/design-tokens";
import { formatMoney } from "@mythings/domain";
import { AppCard, AppText, Metric } from "@mythings/ui-mobile";
import ArrowUpRight from "lucide-react-native/icons/arrow-up-right";
import LockKeyhole from "lucide-react-native/icons/lock-keyhole";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeSyntheticEvent,
  type NativeTouchEvent,
  type PointerEvent,
} from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from "react-native-svg";

import { useReducedMotion } from "../hooks/use-reduced-motion";
import {
  createAreaPath,
  createPortfolioChartPoints,
  createSmoothLinePath,
  nearestPortfolioPointIndex,
  portfolioChange,
  portfolioRangeIds,
  portfolioRanges,
  type PortfolioRangeId,
} from "../lib/portfolio-chart";

const chartHeight = 112;
const defaultChartWidth = 304;

export interface PortfolioOverviewCardProps {
  readonly activeLoanCount: number;
  readonly activeWarrantyCount: number;
  readonly currency: string;
  readonly itemCount: number;
  readonly totalValueMinor: number;
}

export function PortfolioOverviewCard({
  activeLoanCount,
  activeWarrantyCount,
  currency,
  itemCount,
  totalValueMinor,
}: PortfolioOverviewCardProps) {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useState<PortfolioRangeId>("1y");
  const [chartWidth, setChartWidth] = useState(defaultChartWidth);
  const activeRange = portfolioRanges[range];
  const points = useMemo(
    () => createPortfolioChartPoints(totalValueMinor, range, chartWidth, chartHeight),
    [chartWidth, range, totalValueMinor],
  );
  const [selectedIndex, setSelectedIndex] = useState(points.length - 1);
  const selectedPoint = points[Math.min(selectedIndex, points.length - 1)] ?? points[0];
  const linePath = useMemo(() => createSmoothLinePath(points), [points]);
  const areaPath = useMemo(
    () => createAreaPath(linePath, points, chartHeight),
    [linePath, points],
  );
  const change = portfolioChange(points);
  const reveal = useRef(new Animated.Value(0)).current;
  const touchOrigin = useRef<{ readonly pageX: number; readonly pageY: number } | null>(
    null,
  );

  useEffect(() => {
    setSelectedIndex(points.length - 1);
    reveal.stopAnimation();

    if (reduceMotion) {
      reveal.setValue(1);
      return;
    }

    reveal.setValue(0);
    const animation = Animated.timing(reveal, {
      duration: 360,
      toValue: 1,
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start();

    return () => animation.stop();
  }, [points.length, range, reduceMotion, reveal]);

  const selectRange = (nextRange: PortfolioRangeId) => {
    setRange(nextRange);
    setSelectedIndex(portfolioRanges[nextRange].factors.length - 1);
  };

  const selectPointAt = (locationX: number) => {
    const nextIndex = nearestPortfolioPointIndex(locationX, chartWidth, points.length);
    setSelectedIndex((current) => (current === nextIndex ? current : nextIndex));
  };

  const handleChartLayout = (event: LayoutChangeEvent) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0 && Math.abs(nextWidth - chartWidth) > 1) setChartWidth(nextWidth);
  };

  const handleTouchStart = (event: NativeSyntheticEvent<NativeTouchEvent>) => {
    touchOrigin.current = {
      pageX: event.nativeEvent.pageX,
      pageY: event.nativeEvent.pageY,
    };
    selectPointAt(event.nativeEvent.locationX);
  };

  const handleTouchMove = (event: NativeSyntheticEvent<NativeTouchEvent>) => {
    const origin = touchOrigin.current;
    if (origin === null) return;

    const horizontalDistance = Math.abs(event.nativeEvent.pageX - origin.pageX);
    const verticalDistance = Math.abs(event.nativeEvent.pageY - origin.pageY);
    if (horizontalDistance >= verticalDistance)
      selectPointAt(event.nativeEvent.locationX);
  };

  const handlePointer = (event: PointerEvent) => {
    selectPointAt(event.nativeEvent.offsetX);
  };

  const adjustSelectedPoint = (direction: -1 | 1) => {
    setSelectedIndex((current) =>
      Math.min(Math.max(current + direction, 0), points.length - 1),
    );
  };

  const tooltipLeft = Math.min(
    Math.max((selectedPoint?.x ?? chartWidth) - 58, 6),
    Math.max(chartWidth - 122, 6),
  );

  return (
    <AppCard style={styles.card}>
      <View style={[styles.ambientGlow, styles.ignorePointerEvents]} />

      <View style={styles.content}>
        <View style={styles.topline}>
          <AppText style={styles.eyebrow} tone="secondary" variant="small">
            Tu patrimonio físico estimado
          </AppText>
          <View style={styles.privateBadge}>
            <LockKeyhole color={colors.brandPrimary} size={13} strokeWidth={2.2} />
            <AppText style={styles.badgeText} tone="brand" variant="caption">
              Privado
            </AppText>
          </View>
        </View>

        <View style={styles.valueAndRange}>
          <View
            accessible
            accessibilityLabel={`Valor actual ${formatMoney(totalValueMinor, currency)}`}
            style={styles.valueBlock}
          >
            <AppText accessible={false} tone="secondary" variant="caption">
              VALOR ACTUAL
            </AppText>
            <AnimatedPortfolioValue
              currency={currency}
              reduceMotion={reduceMotion}
              target={totalValueMinor}
            />
            <View style={styles.changeRow}>
              <View style={styles.changeIcon}>
                <ArrowUpRight color={colors.success} size={13} strokeWidth={2.4} />
              </View>
              <AppText style={styles.changeText} tone="success" variant="caption">
                +{change.toLocaleString("es-ES", { maximumFractionDigits: 1 })}% en{" "}
                {activeRange.label}
              </AppText>
            </View>
          </View>

          <View accessibilityLabel="Periodo de la gráfica" style={styles.rangeSelector}>
            {portfolioRangeIds.map((rangeId) => {
              const selected = rangeId === range;
              return (
                <Pressable
                  accessibilityLabel={`Periodo ${portfolioRanges[rangeId].label}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  hitSlop={4}
                  key={rangeId}
                  onPress={() => selectRange(rangeId)}
                  style={({ pressed }) => [
                    styles.rangeButton,
                    selected ? styles.rangeButtonSelected : undefined,
                    pressed ? styles.rangeButtonPressed : undefined,
                  ]}
                >
                  <AppText
                    style={styles.rangeLabel}
                    tone={selected ? "inverse" : "secondary"}
                    variant="caption"
                  >
                    {portfolioRanges[rangeId].label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          accessible
          accessibilityActions={[
            { name: "decrement", label: "Dato anterior" },
            { name: "increment", label: "Dato siguiente" },
          ]}
          accessibilityHint="Desliza horizontalmente o usa las acciones de accesibilidad para consultar cada punto"
          accessibilityLabel={
            selectedPoint === undefined
              ? `Evolución simulada durante ${activeRange.label}`
              : `${selectedPoint.date}, ${formatMoney(selectedPoint.value, currency)}`
          }
          accessibilityRole="adjustable"
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === "increment") adjustSelectedPoint(1);
            if (event.nativeEvent.actionName === "decrement") adjustSelectedPoint(-1);
          }}
          onLayout={handleChartLayout}
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          onTouchCancel={() => {
            touchOrigin.current = null;
          }}
          onTouchEnd={() => {
            touchOrigin.current = null;
          }}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
          style={styles.chartPanel}
        >
          {selectedPoint === undefined ? null : (
            <View
              style={[styles.tooltip, styles.ignorePointerEvents, { left: tooltipLeft }]}
            >
              <AppText numberOfLines={1} style={styles.tooltipText} variant="caption">
                {selectedPoint.date} · {formatMoney(selectedPoint.value, currency)}
              </AppText>
            </View>
          )}

          <Animated.View
            style={[
              styles.chartReveal,
              styles.ignorePointerEvents,
              {
                opacity: reveal,
                transform: [
                  {
                    translateY: reveal.interpolate({
                      inputRange: [0, 1],
                      outputRange: [6, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Svg height={chartHeight} width={chartWidth}>
              <Defs>
                <LinearGradient id="mobile-portfolio-area" x1="0" x2="0" y1="0" y2="1">
                  <Stop offset="0" stopColor={colors.brandPrimary} stopOpacity={0.28} />
                  <Stop offset="1" stopColor={colors.brandPrimary} stopOpacity={0.02} />
                </LinearGradient>
              </Defs>
              {[0.25, 0.5, 0.75].map((ratio) => (
                <Line
                  key={ratio}
                  stroke="#D7E1F4"
                  strokeDasharray="4 7"
                  strokeWidth={1}
                  x1={0}
                  x2={chartWidth}
                  y1={chartHeight * ratio}
                  y2={chartHeight * ratio}
                />
              ))}
              <Path d={areaPath} fill="url(#mobile-portfolio-area)" />
              <Path
                d={linePath}
                fill="none"
                stroke={colors.brandPrimary}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
              />
              {selectedPoint === undefined ? null : (
                <>
                  <Line
                    stroke={colors.brandPrimary}
                    strokeDasharray="3 5"
                    strokeOpacity={0.38}
                    strokeWidth={1}
                    x1={selectedPoint.x}
                    x2={selectedPoint.x}
                    y1={selectedPoint.y}
                    y2={chartHeight}
                  />
                  <Circle
                    cx={selectedPoint.x}
                    cy={selectedPoint.y}
                    fill={colors.surface}
                    r={6}
                    stroke={colors.brandPrimary}
                    strokeWidth={3}
                  />
                </>
              )}
            </Svg>
          </Animated.View>

          <View style={[styles.chartDates, styles.ignorePointerEvents]}>
            <AppText tone="secondary" variant="caption">
              {points[0]?.date}
            </AppText>
            <AppText tone="secondary" variant="caption">
              {points.at(-1)?.date}
            </AppText>
          </View>
        </View>

        <AppText tone="secondary" variant="caption">
          Histórico simulado a partir de valores manuales · no es una tasación.
        </AppText>

        <View accessibilityLabel="Resumen de tu bóveda" style={styles.metricsRow}>
          <Metric label="objetos" value={String(itemCount)} />
          <View style={styles.metricDivider} />
          <Metric label="garantías" value={String(activeWarrantyCount)} />
          <View style={styles.metricDivider} />
          <Metric label="préstamos" value={String(activeLoanCount)} />
        </View>
      </View>
    </AppCard>
  );
}

const AnimatedPortfolioValue = memo(function AnimatedPortfolioValue({
  currency,
  reduceMotion,
  target,
}: {
  readonly currency: string;
  readonly reduceMotion: boolean;
  readonly target: number;
}) {
  const animatedValue = useAnimatedNumber(target, reduceMotion);

  return (
    <AppText
      accessible={false}
      adjustsFontSizeToFit
      maxFontSizeMultiplier={1.3}
      minimumFontScale={0.76}
      numberOfLines={1}
      style={styles.totalValue}
      variant="display"
    >
      {formatMoney(animatedValue, currency)}
    </AppText>
  );
});

function useAnimatedNumber(target: number, reduceMotion: boolean): number {
  const animatedValue = useRef(new Animated.Value(reduceMotion ? target : 0)).current;
  const currentValue = useRef(reduceMotion ? target : 0);
  const [displayValue, setDisplayValue] = useState(currentValue.current);

  useEffect(() => {
    animatedValue.stopAnimation();

    if (reduceMotion) {
      currentValue.current = target;
      animatedValue.setValue(target);
      setDisplayValue(target);
      return;
    }

    animatedValue.setValue(currentValue.current);
    const listener = animatedValue.addListener(({ value }) => {
      currentValue.current = value;
      setDisplayValue(Math.round(value));
    });
    const animation = Animated.timing(animatedValue, {
      duration: 780,
      toValue: target,
      useNativeDriver: false,
    });
    animation.start(({ finished }) => {
      if (finished) currentValue.current = target;
    });

    return () => {
      animation.stop();
      animatedValue.removeListener(listener);
    };
  }, [animatedValue, reduceMotion, target]);

  return displayValue;
}

const styles = StyleSheet.create({
  card: {
    gap: 0,
    overflow: "hidden",
    padding: spacing[5],
  },
  ambientGlow: {
    backgroundColor: colors.brandSoft,
    borderRadius: 180,
    height: 260,
    opacity: 0.72,
    position: "absolute",
    right: -130,
    top: -150,
    width: 260,
  },
  content: {
    gap: spacing[4],
  },
  ignorePointerEvents: {
    pointerEvents: "none",
  },
  topline: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[2],
    justifyContent: "space-between",
  },
  eyebrow: {
    flex: 1,
    fontFamily: "Manrope_600SemiBold",
  },
  privateBadge: {
    alignItems: "center",
    backgroundColor: colors.brandSoft,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: spacing[1],
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
  },
  badgeText: {
    fontFamily: "Manrope_600SemiBold",
    fontSize: 10,
    lineHeight: 14,
  },
  valueAndRange: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing[3],
    justifyContent: "space-between",
  },
  valueBlock: {
    flex: 1,
    gap: spacing[1],
  },
  totalValue: {
    fontSize: 34,
    fontVariant: typography.numericFontVariant,
    letterSpacing: -1.4,
    lineHeight: 40,
  },
  changeRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[1],
  },
  changeIcon: {
    alignItems: "center",
    backgroundColor: "#EAF8EE",
    borderRadius: radii.pill,
    height: 22,
    justifyContent: "center",
    width: 22,
  },
  changeText: {
    fontFamily: "Manrope_600SemiBold",
    fontSize: 10,
  },
  rangeSelector: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderColor: colors.border,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    padding: 3,
  },
  rangeButton: {
    alignItems: "center",
    borderRadius: radii.pill,
    justifyContent: "center",
    minHeight: 32,
    minWidth: 35,
    paddingHorizontal: spacing[2],
  },
  rangeButtonSelected: {
    backgroundColor: colors.ink,
  },
  rangeButtonPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.96 }],
  },
  rangeLabel: {
    fontFamily: "Manrope_700Bold",
  },
  chartPanel: {
    backgroundColor: "rgba(238,244,255,0.72)",
    borderColor: "#D6E3FF",
    borderRadius: radii.collection,
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 168,
    overflow: "hidden",
    paddingTop: 36,
  },
  tooltip: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: "#C7D7FE",
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: "center",
    minHeight: 25,
    paddingHorizontal: spacing[2],
    position: "absolute",
    top: 7,
    width: 116,
    zIndex: 2,
  },
  tooltipText: {
    fontFamily: "Manrope_700Bold",
    fontSize: 9,
    lineHeight: 12,
  },
  chartReveal: {
    height: chartHeight,
  },
  chartDates: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: spacing[2],
    paddingHorizontal: spacing[3],
    paddingTop: spacing[1],
  },
  metricsRow: {
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: spacing[3],
    paddingTop: spacing[4],
  },
  metricDivider: {
    alignSelf: "stretch",
    backgroundColor: colors.border,
    width: StyleSheet.hairlineWidth,
  },
});
