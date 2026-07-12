import { demoItems } from "@mythings/demo-data";
import { colors, radii, spacing, typography } from "@mythings/design-tokens";
import { formatMoney } from "@mythings/domain";
import {
  AppButton,
  AppCard,
  AppDivider,
  AppScreen,
  AppSectionHeader,
  AppText,
  DemoLabel,
  EmptyState,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useLocalSearchParams, useRouter } from "expo-router";
import ArrowLeft from "lucide-react-native/icons/arrow-left";
import CalendarDays from "lucide-react-native/icons/calendar-days";
import Clock3 from "lucide-react-native/icons/clock-3";
import MapPin from "lucide-react-native/icons/map-pin";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import Tag from "lucide-react-native/icons/tag";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { ItemGlyph } from "../../src/components/item-glyph";
import {
  conditionLabels,
  formatShortDate,
  statusLabels,
} from "../../src/lib/mobile-view-model";
import { useDemoInventory } from "../../src/state/demo-inventory";

export function generateStaticParams(): { readonly id: string }[] {
  return demoItems.map((item) => ({ id: item.id }));
}

export default function ItemDetailScreen() {
  const router = useRouter();
  const returnToVault = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/vault");
  };
  const params = useLocalSearchParams<{ readonly id: string }>();
  const itemId = Array.isArray(params.id) ? params.id[0] : params.id;
  const { items } = useDemoInventory();
  const item = items.find((candidate) => candidate.id === itemId);

  if (item === undefined) {
    return (
      <AppScreen
        contentContainerStyle={styles.missingScreen}
        edges={["top", "bottom", "left", "right"]}
      >
        <BackButton onPress={returnToVault} />
        <EmptyState
          action={
            <AppButton onPress={() => router.replace("/vault")} variant="secondary">
              Volver a la bóveda
            </AppButton>
          }
          description="Puede que el registro local se haya restablecido o que el enlace no exista."
          title="Objeto no encontrado"
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={["top", "bottom", "left", "right"]}>
      <View style={styles.topbar}>
        <BackButton onPress={returnToVault} />
        <DemoLabel />
      </View>

      <View style={styles.hero}>
        <ItemGlyph category={item.category} size={96} />
        <View style={styles.heroCopy}>
          <View style={styles.privatePill}>
            <ShieldCheck color={colors.brandPrimary} size={15} strokeWidth={2} />
            <AppText tone="brand" variant="caption">
              Ficha privada
            </AppText>
          </View>
          <AppText variant="h1">{item.name}</AppText>
          <AppText tone="secondary" variant="small">
            {[item.brand, item.model, item.category]
              .filter((part): part is string => part !== undefined)
              .join(" · ")}
          </AppText>
        </View>
      </View>

      <AppCard style={styles.valueCard} tone="brand">
        <AppText tone="inverse" variant="caption">
          VALOR ACTUAL MANUAL
        </AppText>
        <AppText style={styles.value} tone="inverse" variant="display">
          {formatMoney(item.currentValueMinor, item.currency)}
        </AppText>
        <AppText style={styles.valueNote} tone="inverse" variant="caption">
          Dato de demostración. No es una tasación profesional ni garantiza un precio de
          venta.
        </AppText>
      </AppCard>

      <View style={styles.openMetrics}>
        <DetailMetric label="Situación" value={statusLabels[item.status]} />
        <View style={styles.metricDivider} />
        <DetailMetric label="Estado" value={conditionLabels[item.condition]} />
      </View>

      {item.loan === undefined ? null : (
        <AppCard style={styles.loanCard} tone="warm">
          <View style={styles.cardIconWarning}>
            <Clock3 color={colors.warning} size={21} strokeWidth={2} />
          </View>
          <View style={styles.cardCopy}>
            <AppText variant="h3">Prestado a {item.loan.borrowerName}</AppText>
            <AppText tone="secondary" variant="small">
              Desde {formatShortDate(item.loan.startsAt)}
              {item.loan.dueAt === undefined
                ? ""
                : ` · devolución ${formatShortDate(item.loan.dueAt)}`}
            </AppText>
          </View>
        </AppCard>
      )}

      {item.warranty === undefined ? null : (
        <AppCard style={styles.warrantyCard} tone="soft">
          <View style={styles.cardIconBrand}>
            <ShieldCheck color={colors.brandPrimary} size={21} strokeWidth={2} />
          </View>
          <View style={styles.cardCopy}>
            <AppText variant="h3">Garantía registrada</AppText>
            <AppText tone="secondary" variant="small">
              {item.warranty.provider} · hasta {formatShortDate(item.warranty.expiresAt)}
            </AppText>
            {item.warranty.reference === undefined ? null : (
              <AppText tone="brand" variant="caption">
                {item.warranty.reference}
              </AppText>
            )}
          </View>
        </AppCard>
      )}

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Solo para ti" title="Detalles guardados" />
        <AppCard style={styles.detailCard}>
          <DetailRow
            icon={<Tag color={colors.brandPrimary} size={19} strokeWidth={2} />}
            label="Categoría"
            value={item.category}
          />
          <AppDivider inset={48} />
          <DetailRow
            icon={<MapPin color={colors.brandPrimary} size={19} strokeWidth={2} />}
            label="Ubicación privada"
            value={item.location ?? "No indicada"}
          />
          <AppDivider inset={48} />
          <DetailRow
            icon={<CalendarDays color={colors.brandPrimary} size={19} strokeWidth={2} />}
            label="Añadido"
            value={formatShortDate(item.createdAt)}
          />
        </AppCard>
      </View>

      {item.notes === undefined ? null : (
        <View style={styles.section}>
          <AppSectionHeader eyebrow="Privado" title="Notas" />
          <AppCard>
            <AppText tone="secondary" variant="small">
              {item.notes}
            </AppText>
          </AppCard>
        </View>
      )}

      <InlineNotice>
        Esta ficha separa tus datos privados de cualquier futura representación pública.
        Aquí no hay ningún campo publicado.
      </InlineNotice>

      <AppButton onPress={() => router.replace("/vault")} variant="secondary">
        Volver a la bóveda
      </AppButton>
    </AppScreen>
  );
}

function BackButton({ onPress }: { readonly onPress: () => void }) {
  return (
    <Pressable
      accessibilityLabel="Volver"
      accessibilityRole="button"
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : undefined]}
    >
      <ArrowLeft color={colors.ink} size={22} strokeWidth={2} />
    </Pressable>
  );
}

function DetailMetric({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <View style={styles.metric}>
      <AppText variant="bodyMedium">{value}</AppText>
      <AppText tone="secondary" variant="caption">
        {label}
      </AppText>
    </View>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>{icon}</View>
      <View style={styles.detailCopy}>
        <AppText tone="secondary" variant="caption">
          {label}
        </AppText>
        <AppText variant="small">{value}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  missingScreen: {
    flexGrow: 1,
  },
  topbar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backButton: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  pressed: {
    opacity: 0.65,
  },
  hero: {
    gap: spacing[5],
  },
  heroCopy: {
    gap: spacing[2],
  },
  privatePill: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.brandSoft,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: spacing[1],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  valueCard: {
    borderColor: "#4277F5",
    gap: spacing[2],
  },
  value: {
    fontVariant: typography.numericFontVariant,
  },
  valueNote: {
    opacity: 0.82,
  },
  openMetrics: {
    flexDirection: "row",
    gap: spacing[4],
    paddingHorizontal: spacing[1],
  },
  metricDivider: {
    backgroundColor: colors.border,
    width: StyleSheet.hairlineWidth,
  },
  metric: {
    flex: 1,
    gap: spacing[1],
  },
  loanCard: {
    alignItems: "flex-start",
    borderColor: "#FEDF89",
    flexDirection: "row",
    gap: spacing[3],
  },
  warrantyCard: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing[3],
  },
  cardIconWarning: {
    alignItems: "center",
    backgroundColor: "#FEF0C7",
    borderRadius: radii.control,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  cardIconBrand: {
    alignItems: "center",
    backgroundColor: "#DCE8FF",
    borderRadius: radii.control,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  cardCopy: {
    flex: 1,
    gap: spacing[2],
  },
  section: {
    gap: spacing[4],
  },
  detailCard: {
    padding: 0,
  },
  detailRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 70,
    padding: spacing[4],
  },
  detailIcon: {
    alignItems: "center",
    backgroundColor: colors.brandSoft,
    borderRadius: radii.control,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  detailCopy: {
    flex: 1,
    gap: spacing[1],
  },
});
