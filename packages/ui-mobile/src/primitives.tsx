import { colors, radii, shadows, spacing, typography } from "@mythings/design-tokens";
import { forwardRef, type ReactNode } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type PressableProps,
  type ScrollViewProps,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

export type TextVariant = keyof typeof typography.mobile;
export type TextTone =
  "default" | "secondary" | "brand" | "success" | "warning" | "danger" | "inverse";

const textColors: Record<TextTone, string> = {
  default: colors.ink,
  secondary: colors.textSecondary,
  brand: colors.brandPrimary,
  success: colors.success,
  warning: colors.warning,
  danger: colors.danger,
  inverse: colors.surface,
};

const fontFamilies: Record<number, string> = {
  400: "Manrope_400Regular",
  500: "Manrope_500Medium",
  600: "Manrope_600SemiBold",
  700: "Manrope_700Bold",
};

export interface AppTextProps extends TextProps {
  readonly variant?: TextVariant;
  readonly tone?: TextTone;
  readonly children: ReactNode;
}

export function AppText({
  variant = "body",
  tone = "default",
  style,
  children,
  ...props
}: AppTextProps) {
  const type = typography.mobile[variant];
  const fontFamily = fontFamilies[type.fontWeight] ?? fontFamilies[400];

  return (
    <Text
      {...props}
      allowFontScaling
      style={[
        {
          color: textColors[tone],
          fontFamily,
          fontSize: type.fontSize,
          lineHeight: type.lineHeight,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export interface AppScreenProps extends Omit<ScrollViewProps, "contentContainerStyle"> {
  readonly children: ReactNode;
  readonly contentContainerStyle?: StyleProp<ViewStyle>;
  readonly edges?: readonly Edge[];
  readonly scroll?: boolean;
}

export function AppScreen({
  children,
  contentContainerStyle,
  edges = ["top", "left", "right"],
  scroll = true,
  ...scrollProps
}: AppScreenProps) {
  const content = scroll ? (
    <ScrollView
      {...scrollProps}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.screenContent, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.screenContent, styles.screenStatic, contentContainerStyle]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={[...edges]} style={styles.safeArea}>
      {content}
    </SafeAreaView>
  );
}

export interface AppCardProps {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
  readonly tone?: "surface" | "brand" | "soft" | "warm";
}

const cardBackgrounds: Record<NonNullable<AppCardProps["tone"]>, string> = {
  surface: colors.surface,
  brand: colors.brandPrimary,
  soft: colors.brandSoft,
  warm: "#FFF8ED",
};

export function AppCard({ children, style, tone = "surface" }: AppCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: cardBackgrounds[tone] }, style]}>
      {children}
    </View>
  );
}

export interface AppButtonProps extends Omit<PressableProps, "children" | "style"> {
  readonly children: ReactNode;
  readonly variant?: "primary" | "secondary" | "ghost" | "danger";
  readonly loading?: boolean;
  readonly leading?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}

const buttonStyles = {
  primary: { backgroundColor: colors.brandPrimary, borderColor: colors.brandPrimary },
  secondary: { backgroundColor: colors.surface, borderColor: colors.border },
  ghost: { backgroundColor: "transparent", borderColor: "transparent" },
  danger: { backgroundColor: colors.surface, borderColor: "#FECACA" },
} satisfies Record<NonNullable<AppButtonProps["variant"]>, ViewStyle>;

const buttonTextTones: Record<NonNullable<AppButtonProps["variant"]>, TextTone> = {
  primary: "inverse",
  secondary: "default",
  ghost: "brand",
  danger: "danger",
};

export function AppButton({
  children,
  disabled,
  leading,
  loading = false,
  style,
  variant = "primary",
  ...props
}: AppButtonProps) {
  const isDisabled = disabled === true || loading;

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        buttonStyles[variant],
        pressed && !isDisabled ? styles.buttonPressed : undefined,
        isDisabled ? styles.buttonDisabled : undefined,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? colors.surface : colors.brandPrimary}
        />
      ) : (
        leading
      )}
      <AppText style={styles.buttonLabel} tone={buttonTextTones[variant]} variant="small">
        {children}
      </AppText>
    </Pressable>
  );
}

export interface AppPillProps extends Omit<PressableProps, "children" | "style"> {
  readonly children: ReactNode;
  readonly selected?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}

export function AppPill({ children, selected = false, style, ...props }: AppPillProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.pill,
        selected ? styles.pillSelected : undefined,
        pressed ? styles.pillPressed : undefined,
        style,
      ]}
    >
      <AppText tone={selected ? "brand" : "secondary"} variant="small">
        {children}
      </AppText>
    </Pressable>
  );
}

export interface AppTextFieldProps extends TextInputProps {
  readonly containerStyle?: StyleProp<ViewStyle>;
  readonly error?: string | undefined;
  readonly label: string;
  readonly hint?: string | undefined;
}

export const AppTextField = forwardRef<TextInput, AppTextFieldProps>(
  function AppTextField({ containerStyle, error, hint, label, style, ...props }, ref) {
    const inputId =
      props.nativeID ?? `field-${label.toLocaleLowerCase("es-ES").replace(/\s+/g, "-")}`;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <View style={[styles.field, containerStyle]}>
        <AppText nativeID={`${inputId}-label`} variant="small">
          {label}
        </AppText>
        <TextInput
          {...props}
          ref={ref}
          accessibilityLabel={label}
          accessibilityLabelledBy={`${inputId}-label`}
          aria-describedby={
            error !== undefined ? errorId : hint !== undefined ? hintId : undefined
          }
          aria-invalid={error !== undefined}
          nativeID={inputId}
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.brandPrimary}
          style={[
            styles.input,
            error !== undefined ? styles.inputError : undefined,
            style,
          ]}
        />
        {error === undefined && hint !== undefined ? (
          <AppText nativeID={hintId} tone="secondary" variant="caption">
            {hint}
          </AppText>
        ) : null}
        {error !== undefined ? (
          <AppText
            accessibilityLiveRegion="polite"
            nativeID={errorId}
            tone="danger"
            variant="caption"
          >
            {error}
          </AppText>
        ) : null}
      </View>
    );
  },
);

export function AppSectionHeader({
  action,
  eyebrow,
  title,
}: {
  readonly action?: ReactNode;
  readonly eyebrow?: string;
  readonly title: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeadingCopy}>
        {eyebrow === undefined ? null : (
          <AppText tone="secondary" variant="caption">
            {eyebrow.toLocaleUpperCase("es-ES")}
          </AppText>
        )}
        <AppText variant="h3">{title}</AppText>
      </View>
      {action}
    </View>
  );
}

export function AppDivider({ inset = 0 }: { readonly inset?: number }) {
  return <View style={[styles.divider, { marginLeft: inset }]} />;
}

export function DemoLabel() {
  return (
    <View style={styles.demoLabel}>
      <View style={styles.demoDot} />
      <AppText tone="secondary" variant="caption">
        Datos de demostración
      </AppText>
    </View>
  );
}

export function InlineNotice({
  children,
  tone = "info",
}: {
  readonly children: ReactNode;
  readonly tone?: "info" | "warning" | "success";
}) {
  const background =
    tone === "warning" ? "#FFF7E6" : tone === "success" ? "#ECFDF3" : colors.brandSoft;
  const border =
    tone === "warning" ? "#FEDF89" : tone === "success" ? "#ABEFC6" : "#C7D7FE";
  const textTone: TextTone =
    tone === "warning" ? "warning" : tone === "success" ? "success" : "brand";

  return (
    <View style={[styles.notice, { backgroundColor: background, borderColor: border }]}>
      <AppText tone={textTone} variant="small">
        {children}
      </AppText>
    </View>
  );
}

export function Metric({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <View style={styles.metric}>
      <AppText style={styles.metricValue} variant="h3">
        {value}
      </AppText>
      <AppText tone="secondary" variant="caption">
        {label}
      </AppText>
    </View>
  );
}

export function EmptyState({
  action,
  description,
  title,
}: {
  readonly action?: ReactNode;
  readonly description: string;
  readonly title: string;
}) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyMark} />
      <AppText style={styles.emptyTitle} variant="h3">
        {title}
      </AppText>
      <AppText style={styles.emptyDescription} tone="secondary" variant="small">
        {description}
      </AppText>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.canvas,
    flex: 1,
  },
  screenContent: {
    gap: spacing[6],
    paddingBottom: spacing[10],
    paddingHorizontal: spacing[5],
    paddingTop: spacing[3],
  },
  screenStatic: {
    flex: 1,
  },
  card: {
    borderColor: colors.border,
    borderRadius: radii.card,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing[5],
    ...(Platform.OS === "web"
      ? { boxShadow: "0 1px 3px rgb(16 24 40 / 8%)" }
      : {
          shadowColor: shadows.surface.color,
          shadowOffset: {
            width: shadows.surface.offsetX,
            height: shadows.surface.offsetY,
          },
          shadowOpacity: shadows.surface.opacity,
          shadowRadius: shadows.surface.blurRadius,
        }),
  },
  button: {
    alignItems: "center",
    borderRadius: radii.control,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing[2],
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  buttonLabel: {
    fontFamily: "Manrope_600SemiBold",
  },
  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  pill: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
  },
  pillSelected: {
    backgroundColor: colors.brandSoft,
    borderColor: "#B2CCFF",
  },
  pillPressed: {
    opacity: 0.72,
  },
  field: {
    gap: spacing[2],
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.control,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: "Manrope_400Regular",
    fontSize: 16,
    lineHeight: 22,
    minHeight: 50,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  inputError: {
    borderColor: colors.danger,
  },
  sectionHeader: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing[4],
    justifyContent: "space-between",
  },
  sectionHeadingCopy: {
    flex: 1,
    gap: spacing[1],
  },
  divider: {
    backgroundColor: colors.border,
    height: StyleSheet.hairlineWidth,
  },
  demoLabel: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#F2F4F7",
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: spacing[2],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  demoDot: {
    backgroundColor: colors.brandPrimary,
    borderRadius: 4,
    height: 6,
    width: 6,
  },
  notice: {
    borderRadius: radii.control,
    borderWidth: 1,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  metric: {
    flex: 1,
    gap: spacing[1],
    minWidth: 72,
  },
  metricValue: {
    fontVariant: typography.numericFontVariant as unknown as TextStyle["fontVariant"],
  },
  emptyState: {
    alignItems: "center",
    gap: spacing[3],
    justifyContent: "center",
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[10],
  },
  emptyMark: {
    backgroundColor: colors.brandSoft,
    borderColor: "#B2CCFF",
    borderRadius: 24,
    borderWidth: 8,
    height: 48,
    width: 48,
  },
  emptyTitle: {
    textAlign: "center",
  },
  emptyDescription: {
    maxWidth: 300,
    textAlign: "center",
  },
});
