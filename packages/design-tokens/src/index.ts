export const colorTokens = {
  "brand-primary": "#155EEF",
  "brand-soft": "#EEF4FF",
  canvas: "#F7F7F5",
  surface: "#FFFFFF",
  ink: "#101828",
  "text-secondary": "#667085",
  border: "#E4E7EC",
  success: "#2F9E44",
  warning: "#D97706",
  danger: "#D92D20",
} as const;

export const colors = {
  brandPrimary: colorTokens["brand-primary"],
  brandSoft: colorTokens["brand-soft"],
  canvas: colorTokens.canvas,
  surface: colorTokens.surface,
  ink: colorTokens.ink,
  textSecondary: colorTokens["text-secondary"],
  border: colorTokens.border,
  success: colorTokens.success,
  warning: colorTokens.warning,
  danger: colorTokens.danger,
} as const;

/**
 * Numeric spacing values work in React Native and can be converted to px on web.
 * The scale follows the 4 px base grid and uses 8 px as its usual rhythm.
 */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const;

export const radii = {
  card: 22,
  collection: 16,
  control: 12,
  thumbnail: 10,
  pill: 9999,
} as const;

export const motion = {
  duration: {
    brief: 150,
    standard: 220,
    panel: 300,
    panelMin: 280,
    panelMax: 320,
  },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    emphasized: "cubic-bezier(0.2, 0, 0, 1)",
  },
  reducedMotionDuration: 0,
} as const;

export const typography = {
  fontFamily: "Manrope",
  fallbackFontFamily:
    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  web: {
    display: { fontSize: 48, lineHeight: 56, fontWeight: 700 },
    h1: { fontSize: 36, lineHeight: 44, fontWeight: 700 },
    h2: { fontSize: 26, lineHeight: 34, fontWeight: 700 },
    h3: { fontSize: 20, lineHeight: 28, fontWeight: 600 },
    body: { fontSize: 16, lineHeight: 24, fontWeight: 400 },
    bodyMedium: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
    small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: 500 },
  },
  mobile: {
    display: { fontSize: 36, lineHeight: 42, fontWeight: 700 },
    h1: { fontSize: 30, lineHeight: 36, fontWeight: 700 },
    h2: { fontSize: 24, lineHeight: 30, fontWeight: 700 },
    h3: { fontSize: 18, lineHeight: 24, fontWeight: 600 },
    body: { fontSize: 16, lineHeight: 22, fontWeight: 400 },
    bodyMedium: { fontSize: 16, lineHeight: 22, fontWeight: 500 },
    small: { fontSize: 13, lineHeight: 18, fontWeight: 500 },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: 500 },
  },
  numericFontVariant: ["tabular-nums"] as ["tabular-nums"],
} as const;

export const shadows = {
  surface: {
    color: "#101828",
    offsetX: 0,
    offsetY: 1,
    blurRadius: 3,
    spreadRadius: 0,
    opacity: 0.08,
  },
} as const;

export const designTokens = {
  colorTokens,
  colors,
  spacing,
  radii,
  motion,
  typography,
  shadows,
} as const;

export type DesignTokens = typeof designTokens;

export const tokens = designTokens;

export default designTokens;
