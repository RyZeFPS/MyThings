import { demoSpaces } from "@mythings/demo-data";
import { colors, radii, spacing } from "@mythings/design-tokens";
import {
  AppButton,
  AppCard,
  AppDivider,
  AppScreen,
  AppSectionHeader,
  AppText,
  DemoLabel,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import {
  Building2,
  Check,
  ChevronRight,
  FileLock2,
  RotateCcw,
  ShieldCheck,
  UserRound,
} from "lucide-react-native";
import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { useDemoInventory } from "../../src/state/demo-inventory";

export default function ProfileScreen() {
  const router = useRouter();
  const { resetDemo } = useDemoInventory();
  const [didReset, setDidReset] = useState(false);
  const personalSpace = demoSpaces.find((space) => space.type === "personal");
  const businessSpace = demoSpaces.find((space) => space.type === "business");

  const handleReset = () => {
    resetDemo();
    setDidReset(true);
  };

  return (
    <AppScreen>
      <DemoLabel />
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <AppText tone="inverse" variant="h2">
            AG
          </AppText>
        </View>
        <View style={styles.profileCopy}>
          <AppText variant="h1">Alex García</AppText>
          <AppText tone="secondary" variant="small">
            Perfil local del prototipo · sin cuenta ni autenticación
          </AppText>
        </View>
      </View>

      <AppCard style={styles.privacyCard} tone="soft">
        <ShieldCheck color={colors.brandPrimary} size={26} strokeWidth={2} />
        <View style={styles.privacyCopy}>
          <AppText variant="h3">Tu bóveda sigue privada</AppText>
          <AppText tone="secondary" variant="small">
            No hay publicaciones activas, conexiones externas ni datos enviados desde esta
            demostración.
          </AppText>
        </View>
      </AppCard>

      <View style={styles.section}>
        <AppSectionHeader
          eyebrow="Selector de espacio"
          title="Trabaja con el contexto correcto"
        />
        <View style={styles.spaces}>
          <View
            accessibilityLabel="Espacio personal seleccionado"
            style={[styles.spaceRow, styles.selectedSpace]}
          >
            <View style={[styles.spaceIcon, styles.personalIcon]}>
              <UserRound color={colors.brandPrimary} size={21} strokeWidth={2} />
            </View>
            <View style={styles.spaceCopy}>
              <AppText variant="bodyMedium">
                {personalSpace?.name ?? "Espacio personal"}
              </AppText>
              <AppText tone="secondary" variant="caption">
                Personal · seleccionado
              </AppText>
            </View>
            <View style={styles.checkBadge}>
              <Check color={colors.surface} size={15} strokeWidth={2.5} />
            </View>
          </View>
          <AppDivider inset={64} />
          <Pressable
            accessibilityHint="Abre la vista empresarial de solo lectura"
            accessibilityRole="button"
            onPress={() => router.push("/business")}
            style={({ pressed }) => [
              styles.spaceRow,
              pressed ? styles.pressed : undefined,
            ]}
          >
            <View style={[styles.spaceIcon, styles.businessIcon]}>
              <Building2 color="#6941C6" size={21} strokeWidth={2} />
            </View>
            <View style={styles.spaceCopy}>
              <AppText variant="bodyMedium">
                {businessSpace?.name ?? "Espacio de empresa"}
              </AppText>
              <AppText tone="secondary" variant="caption">
                Empresa · {businessSpace?.memberCount ?? 0} miembros · solo lectura
              </AppText>
            </View>
            <ChevronRight color={colors.textSecondary} size={20} strokeWidth={2} />
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Privacidad" title="Qué permanece protegido" />
        <AppCard style={styles.settingsCard}>
          <InfoRow
            description="No existe un escaparate publicado"
            icon={<ShieldCheck color={colors.brandPrimary} size={20} strokeWidth={2} />}
            label="Objetos privados"
          />
          <AppDivider inset={48} />
          <InfoRow
            description="Sin archivos reales en esta demo"
            icon={<FileLock2 color={colors.brandPrimary} size={20} strokeWidth={2} />}
            label="Documentos privados"
          />
        </AppCard>
      </View>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Prototipo" title="Datos locales del dispositivo" />
        {didReset ? (
          <InlineNotice tone="success">
            Los datos de demostración se han restablecido.
          </InlineNotice>
        ) : null}
        <AppButton
          leading={<RotateCcw color={colors.ink} size={18} strokeWidth={2} />}
          onPress={handleReset}
          variant="secondary"
        >
          Restablecer datos de demostración
        </AppButton>
        <AppText tone="secondary" variant="caption">
          Se eliminan únicamente los objetos añadidos localmente y vuelve el conjunto
          inicial.
        </AppText>
      </View>
    </AppScreen>
  );
}

function InfoRow({
  description,
  icon,
  label,
}: {
  readonly description: string;
  readonly icon: ReactNode;
  readonly label: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoCopy}>
        <AppText variant="bodyMedium">{label}</AppText>
        <AppText tone="secondary" variant="caption">
          {description}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[4],
  },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.ink,
    borderRadius: 34,
    height: 68,
    justifyContent: "center",
    width: 68,
  },
  profileCopy: {
    flex: 1,
    gap: spacing[1],
  },
  privacyCard: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing[3],
  },
  privacyCopy: {
    flex: 1,
    gap: spacing[2],
  },
  section: {
    gap: spacing[4],
  },
  spaces: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.collection,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  spaceRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 76,
    padding: spacing[4],
  },
  selectedSpace: {
    backgroundColor: colors.brandSoft,
  },
  pressed: {
    backgroundColor: "#F9FAFB",
  },
  spaceIcon: {
    alignItems: "center",
    borderRadius: radii.control,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  personalIcon: {
    backgroundColor: "#DCE8FF",
  },
  businessIcon: {
    backgroundColor: "#F4EBFF",
  },
  spaceCopy: {
    flex: 1,
    gap: spacing[1],
  },
  checkBadge: {
    alignItems: "center",
    backgroundColor: colors.brandPrimary,
    borderRadius: 12,
    height: 24,
    justifyContent: "center",
    width: 24,
  },
  settingsCard: {
    padding: 0,
  },
  infoRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 72,
    padding: spacing[4],
  },
  infoIcon: {
    alignItems: "center",
    backgroundColor: colors.brandSoft,
    borderRadius: radii.control,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  infoCopy: {
    flex: 1,
    gap: spacing[1],
  },
});
