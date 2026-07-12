import { demoActivities } from "@mythings/demo-data";
import { colors, radii, spacing } from "@mythings/design-tokens";
import {
  calculatePortfolioSummary,
  formatMoney,
  PERSONAL_SPACE_ID,
  type Activity as DemoActivity,
  type ItemCategory,
} from "@mythings/domain";
import {
  AppButton,
  AppCard,
  AppDivider,
  AppScreen,
  AppSectionHeader,
  AppText,
  DemoLabel,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import Clock3 from "lucide-react-native/icons/clock-3";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import { Pressable, StyleSheet, View } from "react-native";

import { ItemGlyph } from "../../src/components/item-glyph";
import { PortfolioOverviewCard } from "../../src/components/portfolio-overview-card";
import { categoryPalette, formatShortDate } from "../../src/lib/mobile-view-model";
import { useDemoInventory } from "../../src/state/demo-inventory";

export default function HomeScreen() {
  const router = useRouter();
  const { items } = useDemoInventory();
  const summary = calculatePortfolioSummary(
    items,
    PERSONAL_SPACE_ID,
    new Date("2026-07-11T12:00:00.000Z"),
  );
  const recentItems = items.slice(0, 3);

  const openItem = (itemId: string) => {
    router.push({ pathname: "/item/[id]", params: { id: itemId } });
  };

  const openVault = (params?: {
    readonly category?: ItemCategory;
    readonly filter?: string;
  }) => {
    router.push({ pathname: "/vault", params: params ?? {} });
  };

  return (
    <AppScreen>
      <View style={styles.header}>
        <View style={styles.identity}>
          <View style={styles.avatar}>
            <AppText tone="inverse" variant="bodyMedium">
              AG
            </AppText>
          </View>
          <View style={styles.greeting}>
            <AppText tone="secondary" variant="caption">
              Buenos días
            </AppText>
            <AppText variant="h3">Alex</AppText>
          </View>
        </View>
        <Pressable
          accessibilityHint="Abre tu perfil y el resumen de privacidad"
          accessibilityRole="button"
          onPress={() => router.push("/profile")}
          style={({ pressed }) => [
            styles.privacyButton,
            pressed ? styles.pressed : undefined,
          ]}
        >
          <ShieldCheck color={colors.brandPrimary} size={19} strokeWidth={2} />
          <AppText tone="brand" variant="caption">
            Privado
          </AppText>
        </Pressable>
      </View>

      <DemoLabel />

      <PortfolioOverviewCard
        activeLoanCount={summary.activeLoanCount}
        activeWarrantyCount={summary.activeWarrantyCount}
        currency={summary.currency}
        itemCount={summary.itemCount}
        totalValueMinor={summary.totalValueMinor}
      />

      <AppCard style={styles.dormantCard} tone="warm">
        <View style={styles.dormantIcon}>
          <Clock3 color={colors.warning} size={22} strokeWidth={2} />
        </View>
        <View style={styles.dormantCopy}>
          <AppText variant="h3">
            {formatMoney(summary.dormantValueMinor, summary.currency)} poco usados
          </AppText>
          <AppText tone="secondary" variant="small">
            Tres objetos llevan tiempo sin uso declarado. Tú decides qué hacer con ellos.
          </AppText>
        </View>
        <AppButton onPress={() => openVault({ filter: "dormant" })} variant="secondary">
          Ver objetos
        </AppButton>
      </AppCard>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Tu patrimonio" title="Por categorías" />
        <View style={styles.categoryGrid}>
          {summary.categories.map((category) => (
            <CategoryCover
              category={category.category}
              count={category.itemCount}
              key={category.category}
              onPress={() => openVault({ category: category.category })}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <AppSectionHeader
          action={
            <AppButton onPress={() => openVault()} variant="ghost">
              Ver bóveda
            </AppButton>
          }
          eyebrow="Últimos registros"
          title="Añadidos recientemente"
        />
        <View style={styles.openList}>
          {recentItems.map((item, index) => (
            <View key={item.id}>
              <Pressable
                accessibilityRole="button"
                onPress={() => openItem(item.id)}
                style={({ pressed }) => [
                  styles.compactRow,
                  pressed ? styles.pressed : undefined,
                ]}
              >
                <ItemGlyph category={item.category} size={44} />
                <View style={styles.rowCopy}>
                  <AppText numberOfLines={1} variant="bodyMedium">
                    {item.name}
                  </AppText>
                  <AppText tone="secondary" variant="caption">
                    {item.category} · {formatMoney(item.currentValueMinor, item.currency)}
                  </AppText>
                </View>
                <ChevronRight color={colors.textSecondary} size={19} strokeWidth={2} />
              </Pressable>
              {index === recentItems.length - 1 ? null : <AppDivider inset={56} />}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Historial autorizado" title="Actividad reciente" />
        <View style={styles.activityList}>
          {demoActivities.slice(0, 4).map((activity, index) => (
            <View key={activity.id}>
              <ActivityRow activity={activity} onOpenItem={openItem} />
              {index === Math.min(demoActivities.length, 4) - 1 ? null : (
                <AppDivider inset={44} />
              )}
            </View>
          ))}
        </View>
      </View>
    </AppScreen>
  );
}

function CategoryCover({
  category,
  count,
  onPress,
}: {
  readonly category: ItemCategory;
  readonly count: number;
  readonly onPress: () => void;
}) {
  const palette = categoryPalette(category);

  return (
    <Pressable
      accessibilityLabel={`${category}, ${count} objetos`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.categoryCover,
        { backgroundColor: palette.background },
        pressed ? styles.pressed : undefined,
      ]}
    >
      <ItemGlyph category={category} size={38} />
      <View style={styles.categoryCopy}>
        <AppText numberOfLines={1} variant="small">
          {category}
        </AppText>
        <AppText tone="secondary" variant="caption">
          {count} objetos
        </AppText>
      </View>
    </Pressable>
  );
}

function ActivityRow({
  activity,
  onOpenItem,
}: {
  readonly activity: DemoActivity;
  readonly onOpenItem: (itemId: string) => void;
}) {
  const markerColor =
    activity.tone === "positive"
      ? colors.success
      : activity.tone === "attention"
        ? colors.warning
        : colors.brandPrimary;
  const content = (
    <>
      <View style={[styles.activityMarker, { backgroundColor: markerColor }]} />
      <View style={styles.rowCopy}>
        <AppText variant="bodyMedium">{activity.title}</AppText>
        <AppText numberOfLines={2} tone="secondary" variant="caption">
          {activity.itemName} · {formatShortDate(activity.occurredAt)}
        </AppText>
      </View>
      {activity.itemId === undefined ? null : (
        <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
      )}
    </>
  );

  if (activity.itemId === undefined) {
    return <View style={styles.activityRow}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityHint="Abre el objeto relacionado"
      accessibilityRole="button"
      onPress={() => onOpenItem(activity.itemId as string)}
      style={({ pressed }) => [styles.activityRow, pressed ? styles.pressed : undefined]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  identity: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
  },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.ink,
    borderRadius: 24,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  greeting: {
    gap: 1,
  },
  privacyButton: {
    alignItems: "center",
    backgroundColor: colors.brandSoft,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: spacing[2],
    minHeight: 44,
    paddingHorizontal: spacing[3],
  },
  pressed: {
    opacity: 0.7,
  },
  dormantCard: {
    borderColor: "#FEDF89",
    gap: spacing[4],
  },
  dormantIcon: {
    alignItems: "center",
    backgroundColor: "#FEF0C7",
    borderRadius: 20,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  dormantCopy: {
    gap: spacing[2],
  },
  section: {
    gap: spacing[4],
  },
  categoryGrid: {
    flexDirection: "row",
    gap: spacing[2],
  },
  categoryCover: {
    borderRadius: radii.collection,
    flex: 1,
    gap: spacing[4],
    minHeight: 132,
    padding: spacing[3],
  },
  categoryCopy: {
    gap: spacing[1],
    marginTop: "auto",
  },
  openList: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.collection,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  compactRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 68,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  rowCopy: {
    flex: 1,
    gap: spacing[1],
  },
  activityList: {
    gap: 0,
  },
  activityRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 68,
    paddingHorizontal: spacing[1],
    paddingVertical: spacing[3],
  },
  activityMarker: {
    borderColor: colors.canvas,
    borderRadius: 8,
    borderWidth: 4,
    height: 16,
    width: 16,
  },
});
