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
import Building2 from "lucide-react-native/icons/building-2";
import Check from "lucide-react-native/icons/check";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import FileLock2 from "lucide-react-native/icons/file-lock";
import LogOut from "lucide-react-native/icons/log-out";
import Plus from "lucide-react-native/icons/plus";
import RotateCcw from "lucide-react-native/icons/rotate-ccw";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import UserRound from "lucide-react-native/icons/user-round";
import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { useAuthSession } from "../../src/state/auth-session";
import { useDemoInventory } from "../../src/state/demo-inventory";

export default function ProfileScreen() {
  const router = useRouter();
  const { resetDemo } = useDemoInventory();
  const {
    account,
    accountLoading,
    authError,
    changeActiveSpace,
    configured,
    refreshAccount,
    signOut,
  } = useAuthSession();
  const [didReset, setDidReset] = useState(false);
  const [spaceError, setSpaceError] = useState<string | null>(null);

  async function selectSpace(spaceId: string) {
    try {
      const space = await changeActiveSpace(spaceId);
      setSpaceError(null);
      if (space.kind === "business" || space.kind === "team") router.push("/business");
    } catch {
      setSpaceError("No se pudo cambiar de espacio.");
    }
  }

  if (configured && account === null) {
    return (
      <AppScreen scroll={false}>
        <View style={styles.loadingState}>
          {authError === null ? (
            <AppText tone="secondary" variant="small">
              Cargando tu cuenta y tus espacios…
            </AppText>
          ) : (
            <>
              <InlineNotice tone="warning">{authError}</InlineNotice>
              <AppButton onPress={() => void refreshAccount()} variant="secondary">
                Volver a intentar
              </AppButton>
            </>
          )}
        </View>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <DemoLabel />
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <AppText tone="inverse" variant="h2">
            {account?.initials ?? "AG"}
          </AppText>
        </View>
        <View style={styles.profileCopy}>
          <AppText variant="h1">{account?.displayName ?? "Alex García"}</AppText>
          <AppText tone="secondary" variant="small">
            {configured
              ? "Cuenta sincronizada · espacios protegidos por RLS"
              : "Perfil local del prototipo"}
          </AppText>
        </View>
      </View>

      <AppCard style={styles.privacyCard} tone="soft">
        <ShieldCheck color={colors.brandPrimary} size={26} strokeWidth={2} />
        <View style={styles.privacyCopy}>
          <AppText variant="h3">Tu bóveda sigue privada</AppText>
          <AppText tone="secondary" variant="small">
            La cuenta y los espacios son reales. Los objetos continúan marcados como
            demostración hasta el siguiente hito.
          </AppText>
        </View>
      </AppCard>

      <View style={styles.section}>
        <AppSectionHeader
          eyebrow="Selector de espacio"
          title="Trabaja con el contexto correcto"
        />
        {spaceError === null ? null : (
          <InlineNotice tone="warning">{spaceError}</InlineNotice>
        )}
        <View style={styles.spaces}>
          {account !== null
            ? account.spaces.map((space, index) => (
                <View key={space.id}>
                  {index === 0 ? null : <AppDivider inset={64} />}
                  <SpaceRow
                    active={space.id === account.activeSpaceId}
                    kind={space.kind}
                    label={space.name}
                    onPress={() => void selectSpace(space.id)}
                    subtitle={`${space.kind === "personal" ? "Personal" : space.kind === "team" ? "Equipo" : "Empresa"} · ${space.role}`}
                  />
                </View>
              ))
            : demoSpaces.slice(0, 2).map((space, index) => (
                <View key={space.id}>
                  {index === 0 ? null : <AppDivider inset={64} />}
                  <SpaceRow
                    active={space.type === "personal"}
                    kind={space.type}
                    label={space.name}
                    onPress={() => space.type === "business" && router.push("/business")}
                    subtitle={`${space.type === "personal" ? "Personal" : "Empresa"} · demostración`}
                  />
                </View>
              ))}
        </View>
        {accountLoading ? (
          <AppText tone="secondary" variant="caption">
            Actualizando espacios…
          </AppText>
        ) : null}
        {configured ? (
          <AppButton
            leading={<Plus color={colors.ink} size={18} />}
            onPress={() => router.push("/spaces/new")}
            variant="secondary"
          >
            Crear empresa o equipo
          </AppButton>
        ) : null}
      </View>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Privacidad" title="Qué permanece protegido" />
        <AppCard style={styles.settingsCard}>
          <InfoRow
            description="No existe un escaparate publicado"
            icon={<ShieldCheck color={colors.brandPrimary} size={20} />}
            label="Objetos privados"
          />
          <AppDivider inset={48} />
          <InfoRow
            description="Sin archivos reales en esta demo"
            icon={<FileLock2 color={colors.brandPrimary} size={20} />}
            label="Documentos privados"
          />
        </AppCard>
      </View>

      <View style={styles.section}>
        <AppSectionHeader eyebrow="Demostración" title="Datos locales del dispositivo" />
        {didReset ? (
          <InlineNotice tone="success">
            Los datos de demostración se han restablecido.
          </InlineNotice>
        ) : null}
        <AppButton
          leading={<RotateCcw color={colors.ink} size={18} />}
          onPress={() => {
            resetDemo();
            setDidReset(true);
          }}
          variant="secondary"
        >
          Restablecer datos de demostración
        </AppButton>
      </View>

      {configured ? (
        <AppButton
          leading={<LogOut color={colors.danger} size={18} />}
          onPress={() => void signOut()}
          variant="danger"
        >
          Cerrar sesión
        </AppButton>
      ) : null}
    </AppScreen>
  );
}

function SpaceRow({
  active,
  kind,
  label,
  onPress,
  subtitle,
}: {
  readonly active: boolean;
  readonly kind: string;
  readonly label: string;
  readonly onPress: () => void;
  readonly subtitle: string;
}) {
  const personal = kind === "personal";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.spaceRow,
        active ? styles.selectedSpace : undefined,
        pressed ? styles.pressed : undefined,
      ]}
    >
      <View
        style={[styles.spaceIcon, personal ? styles.personalIcon : styles.businessIcon]}
      >
        {personal ? (
          <UserRound color={colors.brandPrimary} size={21} />
        ) : (
          <Building2 color="#6941C6" size={21} />
        )}
      </View>
      <View style={styles.spaceCopy}>
        <AppText variant="bodyMedium">{label}</AppText>
        <AppText tone="secondary" variant="caption">
          {subtitle}
        </AppText>
      </View>
      {active ? (
        <View style={styles.checkBadge}>
          <Check color={colors.surface} size={15} strokeWidth={2.5} />
        </View>
      ) : (
        <ChevronRight color={colors.textSecondary} size={20} />
      )}
    </Pressable>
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
  loadingState: {
    alignItems: "center",
    flex: 1,
    gap: spacing[4],
    justifyContent: "center",
  },
  profileHeader: { alignItems: "center", flexDirection: "row", gap: spacing[4] },
  avatar: {
    alignItems: "center",
    backgroundColor: colors.ink,
    borderRadius: 34,
    height: 68,
    justifyContent: "center",
    width: 68,
  },
  profileCopy: { flex: 1, gap: spacing[1] },
  privacyCard: { alignItems: "flex-start", flexDirection: "row", gap: spacing[3] },
  privacyCopy: { flex: 1, gap: spacing[2] },
  section: { gap: spacing[4] },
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
  selectedSpace: { backgroundColor: colors.brandSoft },
  pressed: { opacity: 0.7 },
  spaceIcon: {
    alignItems: "center",
    borderRadius: radii.control,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  personalIcon: { backgroundColor: "#DCE8FF" },
  businessIcon: { backgroundColor: "#F4EBFF" },
  spaceCopy: { flex: 1, gap: spacing[1] },
  checkBadge: {
    alignItems: "center",
    backgroundColor: colors.brandPrimary,
    borderRadius: 12,
    height: 24,
    justifyContent: "center",
    width: 24,
  },
  settingsCard: { padding: 0 },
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
  infoCopy: { flex: 1, gap: spacing[1] },
});
