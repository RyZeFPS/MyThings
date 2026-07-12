import { demoBusinessItems, demoSpaces } from "@mythings/demo-data";
import { colors, radii, spacing, typography } from "@mythings/design-tokens";
import {
  BUSINESS_SPACE_ID,
  calculatePortfolioSummary,
  formatMoney,
} from "@mythings/domain";
import {
  AppButton,
  AppCard,
  AppDivider,
  AppScreen,
  AppText,
  DemoLabel,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import ArrowLeft from "lucide-react-native/icons/arrow-left";
import Building2 from "lucide-react-native/icons/building-2";
import MapPin from "lucide-react-native/icons/map-pin";
import UsersRound from "lucide-react-native/icons/users-round";
import Wrench from "lucide-react-native/icons/wrench";
import { Pressable, StyleSheet, View } from "react-native";

import { statusLabels } from "../src/lib/mobile-view-model";
import { useAuthSession } from "../src/state/auth-session";

export default function BusinessScreen() {
  const router = useRouter();
  const { account, changeActiveSpace, configured } = useAuthSession();
  const demoSpace = demoSpaces.find((candidate) => candidate.id === BUSINESS_SPACE_ID);
  const space =
    account?.spaces.find(
      (candidate) =>
        candidate.id === account.activeSpaceId &&
        (candidate.kind === "business" || candidate.kind === "team"),
    ) ??
    account?.spaces.find(
      (candidate) => candidate.kind === "business" || candidate.kind === "team",
    );
  const summary = calculatePortfolioSummary(
    demoBusinessItems,
    BUSINESS_SPACE_ID,
    new Date("2026-07-11T12:00:00.000Z"),
  );
  const locations = new Set(
    demoBusinessItems.map((item) => item.location).filter(Boolean),
  ).size;
  const maintenanceCount = demoBusinessItems.filter(
    (item) => item.status === "maintenance",
  ).length;

  async function returnToPersonalSpace() {
    const personalSpace = account?.spaces.find(
      (candidate) => candidate.kind === "personal",
    );
    if (personalSpace !== undefined) await changeActiveSpace(personalSpace.id);
    router.replace("/profile");
  }

  if (configured && account === null) {
    return (
      <AppScreen scroll={false}>
        <View style={styles.loadingState}>
          <AppText tone="secondary" variant="small">
            Cargando el espacio empresarial…
          </AppText>
        </View>
      </AppScreen>
    );
  }

  if (configured && space === undefined) {
    return (
      <AppScreen edges={["top", "bottom", "left", "right"]}>
        <InlineNotice tone="warning">
          Aún no tienes un espacio empresarial activo.
        </InlineNotice>
        <AppButton onPress={() => router.replace("/spaces/new")}>Crear empresa</AppButton>
        <AppButton onPress={() => router.replace("/profile")} variant="ghost">
          Volver al perfil
        </AppButton>
      </AppScreen>
    );
  }

  return (
    <AppScreen
      contentContainerStyle={styles.screen}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.topbar}>
        <Pressable
          accessibilityLabel="Volver al perfil"
          accessibilityRole="button"
          onPress={() => void returnToPersonalSpace()}
          style={({ pressed }) => [
            styles.backButton,
            pressed ? styles.pressed : undefined,
          ]}
        >
          <ArrowLeft color={colors.ink} size={22} strokeWidth={2} />
        </Pressable>
        <DemoLabel />
      </View>

      <View style={styles.businessHeader}>
        <View style={styles.businessIcon}>
          <Building2 color="#6941C6" size={28} strokeWidth={2} />
        </View>
        <View style={styles.headerCopy}>
          <AppText tone="secondary" variant="caption">
            ESPACIO {space?.kind === "team" ? "EQUIPO" : "EMPRESA"} · DATOS DEMO
          </AppText>
          <AppText variant="h1">
            {space?.name ?? demoSpace?.name ?? "Norte Studio"}
          </AppText>
          <AppText tone="secondary" variant="small">
            Inventario operativo más denso, con la misma identidad visual y sin mezclar el
            espacio personal.
          </AppText>
        </View>
      </View>

      <InlineNotice>
        Vista estática de demostración. No ejecuta asignaciones, mantenimiento ni cambios
        de permisos.
      </InlineNotice>

      <View style={styles.metricGrid}>
        <BusinessMetric label="Activos" value={String(summary.itemCount)} />
        <BusinessMetric
          label="Valor manual"
          value={formatMoney(summary.totalValueMinor, summary.currency)}
        />
        <BusinessMetric label="Ubicaciones" value={String(locations)} />
        <BusinessMetric
          label="En mantenimiento"
          value={String(maintenanceCount)}
          tone="attention"
        />
      </View>

      <View style={styles.contextStrip}>
        <View style={styles.contextItem}>
          <UsersRound color={colors.textSecondary} size={17} strokeWidth={2} />
          <AppText variant="caption">{space?.role ?? "owner"}</AppText>
        </View>
        <View style={styles.contextDivider} />
        <View style={styles.contextItem}>
          <MapPin color={colors.textSecondary} size={17} strokeWidth={2} />
          <AppText variant="caption">{locations} ubicaciones</AppText>
        </View>
        <View style={styles.contextDivider} />
        <View style={styles.contextItem}>
          <Wrench color={colors.textSecondary} size={17} strokeWidth={2} />
          <AppText variant="caption">{maintenanceCount} revisión</AppText>
        </View>
      </View>

      <View style={styles.inventorySection}>
        <View style={styles.sectionTitleRow}>
          <View>
            <AppText variant="h3">Inventario operativo</AppText>
            <AppText tone="secondary" variant="caption">
              Ordenado para revisión rápida
            </AppText>
          </View>
          <View style={styles.readOnlyPill}>
            <AppText tone="secondary" variant="caption">
              Solo lectura
            </AppText>
          </View>
        </View>

        <AppCard style={styles.tableCard}>
          <View style={styles.tableHeader}>
            <AppText style={styles.assetColumn} tone="secondary" variant="caption">
              ACTIVO
            </AppText>
            <AppText style={styles.locationColumn} tone="secondary" variant="caption">
              UBICACIÓN
            </AppText>
            <AppText style={styles.valueColumn} tone="secondary" variant="caption">
              VALOR
            </AppText>
          </View>
          <AppDivider />
          {demoBusinessItems.map((item, index) => (
            <View key={item.id}>
              <View style={styles.tableRow}>
                <View style={styles.assetColumn}>
                  <AppText numberOfLines={1} variant="small">
                    {item.name}
                  </AppText>
                  <View style={styles.statusLine}>
                    <View
                      style={[
                        styles.statusDot,
                        {
                          backgroundColor:
                            item.status === "maintenance"
                              ? colors.warning
                              : colors.success,
                        },
                      ]}
                    />
                    <AppText numberOfLines={1} tone="secondary" variant="caption">
                      {statusLabels[item.status]}
                    </AppText>
                  </View>
                </View>
                <AppText
                  numberOfLines={2}
                  style={styles.locationColumn}
                  tone="secondary"
                  variant="caption"
                >
                  {item.location ?? "Sin asignar"}
                </AppText>
                <AppText
                  style={[styles.valueColumn, styles.tableValue]}
                  variant="caption"
                >
                  {formatMoney(item.currentValueMinor, item.currency)}
                </AppText>
              </View>
              {index === demoBusinessItems.length - 1 ? null : <AppDivider />}
            </View>
          ))}
        </AppCard>
      </View>

      <AppButton onPress={() => void returnToPersonalSpace()} variant="secondary">
        Volver al espacio personal
      </AppButton>
    </AppScreen>
  );
}

function BusinessMetric({
  label,
  tone = "default",
  value,
}: {
  readonly label: string;
  readonly tone?: "default" | "attention";
  readonly value: string;
}) {
  return (
    <View
      style={[
        styles.businessMetric,
        tone === "attention" ? styles.attentionMetric : undefined,
      ]}
    >
      <AppText
        style={styles.metricValue}
        tone={tone === "attention" ? "warning" : "default"}
        variant="h3"
      >
        {value}
      </AppText>
      <AppText tone="secondary" variant="caption">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  screen: {
    gap: spacing[5],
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
  businessHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing[4],
  },
  businessIcon: {
    alignItems: "center",
    backgroundColor: "#F4EBFF",
    borderRadius: radii.collection,
    height: 56,
    justifyContent: "center",
    width: 56,
  },
  headerCopy: {
    flex: 1,
    gap: spacing[1],
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
  businessMetric: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.control,
    borderWidth: 1,
    flexBasis: "47%",
    flexGrow: 1,
    gap: spacing[1],
    padding: spacing[3],
  },
  attentionMetric: {
    backgroundColor: "#FFF8ED",
    borderColor: "#FEDF89",
  },
  metricValue: {
    fontVariant: typography.numericFontVariant,
  },
  contextStrip: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[2],
  },
  contextItem: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: spacing[1],
    justifyContent: "center",
  },
  contextDivider: {
    backgroundColor: colors.border,
    height: 24,
    width: StyleSheet.hairlineWidth,
  },
  inventorySection: {
    gap: spacing[3],
  },
  sectionTitleRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  readOnlyPill: {
    backgroundColor: "#F2F4F7",
    borderRadius: radii.pill,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  tableCard: {
    padding: 0,
  },
  tableHeader: {
    flexDirection: "row",
    gap: spacing[2],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  tableRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[2],
    minHeight: 64,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  assetColumn: {
    flex: 1.55,
    gap: 2,
  },
  locationColumn: {
    flex: 0.9,
  },
  valueColumn: {
    flex: 0.72,
    textAlign: "right",
  },
  tableValue: {
    fontFamily: "Manrope_600SemiBold",
    fontVariant: typography.numericFontVariant,
  },
  statusLine: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[1],
  },
  statusDot: {
    borderRadius: 4,
    height: 6,
    width: 6,
  },
});
