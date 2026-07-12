import { colors, radii, spacing } from "@mythings/design-tokens";
import { createBusinessSpaceSchema, type BusinessSpaceKind } from "@mythings/schemas";
import {
  AppButton,
  AppScreen,
  AppText,
  AppTextField,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import Building2 from "lucide-react-native/icons/building-2";
import UsersRound from "lucide-react-native/icons/users-round";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { mobileSupabase } from "../../src/lib/supabase";
import { useAuthSession } from "../../src/state/auth-session";

export default function NewSpaceScreen() {
  const router = useRouter();
  const { refreshAccount } = useAuthSession();
  const [name, setName] = useState("");
  const [kind, setKind] = useState<BusinessSpaceKind>("business");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit() {
    const parsed = createBusinessSpaceSchema.safeParse({ kind, name });
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Revisa los datos del espacio.");
      return;
    }
    if (mobileSupabase === null) return;

    setPending(true);
    setMessage(null);
    const { data, error } = await mobileSupabase.rpc("create_space", {
      space_kind: parsed.data.kind,
      space_name: parsed.data.name,
    });
    if (error !== null || typeof data !== "string") {
      setPending(false);
      setMessage("No se pudo crear el espacio. Inténtalo de nuevo.");
      return;
    }

    await refreshAccount();
    router.replace("/business");
  }

  return (
    <AppScreen edges={["top", "bottom", "left", "right"]}>
      <View style={styles.heading}>
        <AppText tone="brand" variant="caption">
          NUEVO ESPACIO
        </AppText>
        <AppText variant="h1">Crea el espacio de tu empresa</AppText>
        <AppText tone="secondary" variant="small">
          Serás propietario y quedará separado de tu espacio personal.
        </AppText>
      </View>

      <AppTextField
        autoCapitalize="words"
        autoComplete="organization"
        editable={!pending}
        label="Nombre del espacio"
        maxLength={100}
        onChangeText={setName}
        placeholder="Ej. Norte Studio"
        value={name}
      />

      <View style={styles.kindSection}>
        <AppText variant="small">Tipo de espacio</AppText>
        <View style={styles.kindGrid}>
          <KindOption
            icon={<Building2 color={colors.brandPrimary} size={22} />}
            label="Empresa"
            onPress={() => setKind("business")}
            selected={kind === "business"}
          />
          <KindOption
            icon={<UsersRound color={colors.brandPrimary} size={22} />}
            label="Equipo"
            onPress={() => setKind("team")}
            selected={kind === "team"}
          />
        </View>
      </View>

      {message === null ? null : <InlineNotice tone="warning">{message}</InlineNotice>}
      <InlineNotice>
        La creación, tu rol de propietario y el cambio de espacio se guardan en una sola
        operación.
      </InlineNotice>
      <AppButton loading={pending} onPress={() => void submit()}>
        Crear espacio empresarial
      </AppButton>
      <AppButton onPress={() => router.back()} variant="ghost">
        Cancelar
      </AppButton>
    </AppScreen>
  );
}

function KindOption({
  icon,
  label,
  onPress,
  selected,
}: {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly onPress: () => void;
  readonly selected: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.kindOption, selected ? styles.kindOptionSelected : undefined]}
    >
      {icon}
      <AppText tone={selected ? "brand" : "secondary"} variant="small">
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heading: { gap: spacing[2] },
  kindSection: { gap: spacing[3] },
  kindGrid: { flexDirection: "row", gap: spacing[3] },
  kindOption: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.collection,
    borderWidth: 1,
    flex: 1,
    gap: spacing[2],
    minHeight: 92,
    justifyContent: "center",
    padding: spacing[3],
  },
  kindOptionSelected: {
    backgroundColor: colors.brandSoft,
    borderColor: colors.brandPrimary,
  },
});
