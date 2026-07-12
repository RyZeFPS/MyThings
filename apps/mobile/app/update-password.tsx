import { spacing } from "@mythings/design-tokens";
import {
  getAuthErrorMessage,
  validatePassword,
  validatePasswordConfirmation,
} from "@mythings/schemas";
import {
  AppButton,
  AppScreen,
  AppText,
  AppTextField,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { mobileSupabase } from "../src/lib/supabase";
import { useAuthSession } from "../src/state/auth-session";

export default function UpdatePasswordScreen() {
  const router = useRouter();
  const { recoveryReady, session, setRecoveryReady } = useAuthSession();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit() {
    const validationError =
      validatePassword(password) ?? validatePasswordConfirmation(password, confirmation);
    if (validationError !== null) {
      setMessage(validationError);
      return;
    }
    if (mobileSupabase === null || session === null || !recoveryReady) {
      setMessage("Abre primero un enlace de recuperación válido.");
      return;
    }

    setPending(true);
    const { error } = await mobileSupabase.auth.updateUser({ password });
    if (error !== null) {
      setPending(false);
      setMessage(getAuthErrorMessage("update", error.code));
      return;
    }
    await mobileSupabase.auth.signOut({ scope: "global" });
    setRecoveryReady(false);
    router.replace("/auth");
  }

  if (session === null || !recoveryReady) {
    return (
      <AppScreen
        contentContainerStyle={styles.screen}
        edges={["top", "bottom", "left", "right"]}
      >
        <InlineNotice tone="warning">
          El enlace de recuperación no es válido o ha caducado.
        </InlineNotice>
        <AppButton onPress={() => router.replace("/forgot-password")} variant="secondary">
          Solicitar otro enlace
        </AppButton>
      </AppScreen>
    );
  }

  return (
    <AppScreen
      contentContainerStyle={styles.screen}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.heading}>
        <AppText tone="brand" variant="caption">
          ENLACE VERIFICADO
        </AppText>
        <AppText variant="h1">Elige tu nueva contraseña</AppText>
        <AppText tone="secondary" variant="small">
          Al guardarla cerraremos las demás sesiones.
        </AppText>
      </View>
      <AppTextField
        autoComplete="new-password"
        editable={!pending}
        hint="Mínimo 8 caracteres."
        label="Nueva contraseña"
        maxLength={128}
        onChangeText={setPassword}
        secureTextEntry
        value={password}
      />
      <AppTextField
        autoComplete="new-password"
        editable={!pending}
        label="Repite la contraseña"
        maxLength={128}
        onChangeText={setConfirmation}
        secureTextEntry
        value={confirmation}
      />
      {message === null ? null : <InlineNotice tone="warning">{message}</InlineNotice>}
      <AppButton loading={pending} onPress={() => void submit()}>
        Guardar nueva contraseña
      </AppButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing[5], justifyContent: "center", minHeight: "100%" },
  heading: { gap: spacing[2] },
});
