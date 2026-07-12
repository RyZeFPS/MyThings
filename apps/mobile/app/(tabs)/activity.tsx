import { demoActivities } from "@mythings/demo-data";
import { colors, radii, spacing } from "@mythings/design-tokens";
import {
  AppCard,
  AppDivider,
  AppScreen,
  AppSectionHeader,
  AppText,
  InlineNotice,
  Metric,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import ArrowLeftRight from "lucide-react-native/icons/arrow-left-right";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import Clock3 from "lucide-react-native/icons/clock-3";
import PackagePlus from "lucide-react-native/icons/package-plus";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import Wrench from "lucide-react-native/icons/wrench";
import { Pressable, StyleSheet, View } from "react-native";

import { PageHeading } from "../../src/components/page-heading";
import { formatShortDate } from "../../src/lib/mobile-view-model";

import type { Activity, ActivityType } from "@mythings/domain";

export default function ActivityScreen() {
  const router = useRouter();

  return (
    <AppScreen>
      <PageHeading
        description="Un historial legible de los cambios autorizados en tu espacio personal."
        title="Actividad"
      />

      <View style={styles.metrics}>
        <Metric label="eventos recientes" value={String(demoActivities.length)} />
        <View style={styles.metricDivider} />
        <Metric label="requiere atención" value="1" />
        <View style={styles.metricDivider} />
        <Metric label="sin revisar" value="0" />
      </View>

      <InlineNotice>
        Historial de demostración. Una actividad describe un evento; por sí sola no prueba
        propiedad.
      </InlineNotice>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Julio de 2026" title="Últimos movimientos" />
        <AppCard style={styles.activityCard}>
          {demoActivities.map((activity, index) => (
            <View key={activity.id}>
              <ActivityEntry
                activity={activity}
                onPress={
                  activity.itemId === undefined
                    ? undefined
                    : () =>
                        router.push({
                          pathname: "/item/[id]",
                          params: { id: activity.itemId as string },
                        })
                }
              />
              {index === demoActivities.length - 1 ? null : <AppDivider inset={52} />}
            </View>
          ))}
        </AppCard>
      </View>

      <AppCard style={styles.auditCard} tone="soft">
        <ShieldCheck color={colors.brandPrimary} size={22} strokeWidth={2} />
        <View style={styles.auditCopy}>
          <AppText variant="bodyMedium">Historial separado de lo público</AppText>
          <AppText tone="secondary" variant="caption">
            Estas entradas permanecen dentro del espacio de demostración y no forman un
            perfil público.
          </AppText>
        </View>
      </AppCard>
    </AppScreen>
  );
}

function ActivityEntry({
  activity,
  onPress,
}: {
  readonly activity: Activity;
  readonly onPress?: (() => void) | undefined;
}) {
  const content = (
    <>
      <View
        style={[styles.iconBox, { backgroundColor: activityBackground(activity.type) }]}
      >
        <ActivityIcon type={activity.type} />
      </View>
      <View style={styles.entryCopy}>
        <View style={styles.entryTopline}>
          <AppText style={styles.entryTitle} variant="bodyMedium">
            {activity.title}
          </AppText>
          <AppText tone="secondary" variant="caption">
            {formatShortDate(activity.occurredAt)}
          </AppText>
        </View>
        <AppText tone="secondary" variant="caption">
          {activity.description}
        </AppText>
        <AppText style={styles.itemName} tone="brand" variant="caption">
          {activity.itemName}
        </AppText>
      </View>
      {onPress === undefined ? null : (
        <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
      )}
    </>
  );

  if (onPress === undefined) {
    return <View style={styles.entry}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityHint="Abre el objeto relacionado"
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.entry, pressed ? styles.pressed : undefined]}
    >
      {content}
    </Pressable>
  );
}

function ActivityIcon({ type }: { readonly type: ActivityType }) {
  const iconProps = { color: colors.brandPrimary, size: 19, strokeWidth: 2 } as const;

  switch (type) {
    case "item_created":
      return <PackagePlus {...iconProps} />;
    case "loan_started":
    case "loan_due":
    case "loan_returned":
      return <Clock3 {...iconProps} />;
    case "maintenance_completed":
      return <Wrench {...iconProps} />;
    case "transfer_completed":
      return <ArrowLeftRight {...iconProps} />;
    case "warranty_expiring":
      return <ShieldCheck {...iconProps} />;
  }
}

function activityBackground(type: ActivityType): string {
  return type === "loan_due"
    ? "#FFF3D6"
    : type === "transfer_completed"
      ? "#E8F7F0"
      : colors.brandSoft;
}

const styles = StyleSheet.create({
  metrics: {
    flexDirection: "row",
    gap: spacing[3],
  },
  metricDivider: {
    backgroundColor: colors.border,
    width: StyleSheet.hairlineWidth,
  },
  section: {
    gap: spacing[4],
  },
  activityCard: {
    overflow: "hidden",
    padding: 0,
  },
  entry: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 106,
    padding: spacing[4],
  },
  pressed: {
    backgroundColor: colors.brandSoft,
  },
  iconBox: {
    alignItems: "center",
    borderRadius: radii.control,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  entryCopy: {
    flex: 1,
    gap: spacing[1],
  },
  entryTopline: {
    alignItems: "baseline",
    flexDirection: "row",
    gap: spacing[2],
  },
  entryTitle: {
    flex: 1,
  },
  itemName: {
    marginTop: spacing[1],
  },
  auditCard: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing[3],
  },
  auditCopy: {
    flex: 1,
    gap: spacing[1],
  },
});
