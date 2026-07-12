import { spacing } from "@mythings/design-tokens";
import {
  getAuthErrorMessage,
  isPrivateRecoveryError,
  normalizeEmail,
  validateEmail,
} from "@mythings/schemas";
import {
  AppButton,
  AppScreen,
  AppText,
  AppTextField,
  InlineNotice,
} from "@mythings/ui-mobile";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { mobileSupabase } from "../src/lib/supabase";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [warning, setWarning] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit() {
    const validationError = validateEmail(email);
    if (validationError !== null) {
      setMessage(validationError);
      setWarning(true);
      return;
    }
    if (mobileSupabase === null) return;

    setPending(true);
    const { error } = await mobileSupabase.auth.resetPasswordForEmail(
      normalizeEmail(email),
      {
        redirectTo: Linking.createURL("update-password"),
      },
    );
    setPending(false);
    if (error !== null && !isPrivateRecoveryError(error.code)) {
      setMessage(getAuthErrorMessage("reset", error.code));
      setWarning(true);
      return;
    }
    setMessage(
      "Si existe una cuenta para ese correo, recibirás un enlace para crear una contraseña.",
    );
    setWarning(false);
  }

  return (
    <AppScreen
      contentContainerStyle={styles.screen}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.heading}>
        <AppText tone="brand" variant="caption">
          RECUPERAR ACCESO
        </AppText>
        <AppText variant="h1">Crea una nueva contraseña</AppText>
        <AppText tone="secondary" variant="small">
          También sirve si hasta ahora entrabas únicamente mediante enlaces por correo.
        </AppText>
      </View>
      <AppTextField
        autoCapitalize="none"
        autoComplete="email"
        editable={!pending}
        keyboardType="email-address"
        label="Correo electrónico"
        onChangeText={setEmail}
        placeholder="tu@email.com"
        value={email}
      />
      {message === null ? null : (
        <InlineNotice tone={warning ? "warning" : "success"}>{message}</InlineNotice>
      )}
      <AppButton loading={pending} onPress={() => void submit()}>
        Enviar enlace de recuperación
      </AppButton>
      <AppButton onPress={() => router.back()} variant="ghost">
        Volver a iniciar sesión
      </AppButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing[5], justifyContent: "center", minHeight: "100%" },
  heading: { gap: spacing[2] },
});
