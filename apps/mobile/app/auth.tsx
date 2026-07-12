import { colors, radii, spacing } from "@mythings/design-tokens";
import {
  getAuthErrorMessage,
  isPrivateRegistrationError,
  normalizeDisplayName,
  normalizeEmail,
  validateDisplayName,
  validateEmail,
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
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import LockKeyhole from "lucide-react-native/icons/lock-keyhole";
import Mail from "lucide-react-native/icons/mail";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { mobileSupabase } from "../src/lib/supabase";

type AuthMode = "login" | "magic" | "register";

export default function AuthScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [messageTone, setMessageTone] = useState<"info" | "warning" | "success">("info");
  const [pending, setPending] = useState(false);

  function chooseMode(nextMode: AuthMode) {
    setMode(nextMode);
    setMessage(null);
  }

  async function submit() {
    if (mobileSupabase === null) {
      setMessage("Supabase no está configurado en esta instalación.");
      setMessageTone("warning");
      return;
    }

    const validationError =
      (mode === "register" ? validateDisplayName(displayName) : null) ??
      validateEmail(email) ??
      (mode === "magic" ? null : validatePassword(password)) ??
      (mode === "register" ? validatePasswordConfirmation(password, confirmation) : null);
    if (validationError !== null) {
      setMessage(validationError);
      setMessageTone("warning");
      return;
    }

    setPending(true);
    setMessage(null);
    const normalizedEmail = normalizeEmail(email);

    if (mode === "login") {
      const { error } = await mobileSupabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      setPending(false);
      if (error !== null) {
        setMessage(getAuthErrorMessage("password", error.code));
        setMessageTone("warning");
        return;
      }
      router.replace("/home");
      return;
    }

    const redirectTo = Linking.createURL("home");
    if (mode === "magic") {
      const { error } = await mobileSupabase.auth.signInWithOtp({
        email: normalizedEmail,
        options: { emailRedirectTo: redirectTo, shouldCreateUser: false },
      });
      setPending(false);
      const rateLimited =
        error?.code === "over_request_rate_limit" ||
        error?.code === "over_email_send_rate_limit";
      setMessage(
        rateLimited
          ? getAuthErrorMessage("magic-link", error?.code)
          : "Si existe una cuenta para ese correo, recibirás un enlace de acceso.",
      );
      setMessageTone(rateLimited ? "warning" : "success");
      return;
    }

    const { data, error } = await mobileSupabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: { display_name: normalizeDisplayName(displayName) },
        emailRedirectTo: redirectTo,
      },
    });
    setPending(false);
    if (error !== null && !isPrivateRegistrationError(error.code)) {
      setMessage(getAuthErrorMessage("register", error.code));
      setMessageTone("warning");
      return;
    }
    if (data.session !== null) {
      router.replace("/home");
      return;
    }
    setMessage(
      "Si el correo puede registrarse, recibirás un mensaje para confirmar la cuenta.",
    );
    setMessageTone("success");
  }

  return (
    <AppScreen
      contentContainerStyle={styles.screen}
      edges={["top", "bottom", "left", "right"]}
    >
      <View style={styles.brandRow}>
        <View style={styles.brandMark}>
          <LockKeyhole color={colors.surface} size={24} strokeWidth={2} />
        </View>
        <AppText variant="h3">MyThings.</AppText>
      </View>

      <View style={styles.heading}>
        <AppText tone="brand" variant="caption">
          ACCESO PRIVADO
        </AppText>
        <AppText variant="h1">Tu espacio, protegido</AppText>
        <AppText tone="secondary" variant="small">
          Entra con contraseña, crea una cuenta o solicita un enlace por correo.
        </AppText>
      </View>

      <View accessibilityRole="tablist" style={styles.modeTabs}>
        <ModeButton
          active={mode === "login"}
          label="Entrar"
          onPress={() => chooseMode("login")}
        />
        <ModeButton
          active={mode === "register"}
          label="Registro"
          onPress={() => chooseMode("register")}
        />
        <ModeButton
          active={mode === "magic"}
          label="Enlace"
          onPress={() => chooseMode("magic")}
        />
      </View>

      <View style={styles.form}>
        {mode === "register" ? (
          <AppTextField
            autoCapitalize="words"
            autoComplete="name"
            editable={!pending}
            label="Nombre"
            maxLength={80}
            onChangeText={setDisplayName}
            placeholder="Alex García"
            value={displayName}
          />
        ) : null}
        <AppTextField
          autoCapitalize="none"
          autoComplete="email"
          editable={!pending}
          inputMode="email"
          keyboardType="email-address"
          label="Correo electrónico"
          maxLength={254}
          onChangeText={setEmail}
          placeholder="tu@email.com"
          value={email}
        />
        {mode === "magic" ? null : (
          <AppTextField
            autoCapitalize="none"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            editable={!pending}
            hint={mode === "register" ? "Mínimo 8 caracteres." : undefined}
            label="Contraseña"
            maxLength={128}
            onChangeText={setPassword}
            secureTextEntry
            value={password}
          />
        )}
        {mode === "register" ? (
          <AppTextField
            autoCapitalize="none"
            autoComplete="new-password"
            editable={!pending}
            label="Repite la contraseña"
            maxLength={128}
            onChangeText={setConfirmation}
            secureTextEntry
            value={confirmation}
          />
        ) : null}

        {mode === "login" ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push("/forgot-password")}
          >
            <AppText style={styles.forgotLink} tone="brand" variant="small">
              He olvidado mi contraseña
            </AppText>
          </Pressable>
        ) : null}

        {message === null ? null : (
          <InlineNotice tone={messageTone}>{message}</InlineNotice>
        )}

        <AppButton
          leading={
            mode === "magic" ? <Mail color={colors.surface} size={18} /> : undefined
          }
          loading={pending}
          onPress={() => void submit()}
        >
          {mode === "login"
            ? "Iniciar sesión"
            : mode === "register"
              ? "Crear cuenta"
              : "Enviar enlace"}
        </AppButton>
      </View>
    </AppScreen>
  );
}

function ModeButton({
  active,
  label,
  onPress,
}: {
  readonly active: boolean;
  readonly label: string;
  readonly onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.modeButton, active ? styles.modeButtonActive : undefined]}
    >
      <AppText tone={active ? "default" : "secondary"} variant="small">
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing[6], justifyContent: "center", minHeight: "100%" },
  brandRow: { alignItems: "center", flexDirection: "row", gap: spacing[3] },
  brandMark: {
    alignItems: "center",
    backgroundColor: colors.ink,
    borderRadius: radii.control,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  heading: { gap: spacing[2] },
  modeTabs: {
    backgroundColor: colors.brandSoft,
    borderRadius: radii.control,
    flexDirection: "row",
    padding: 4,
  },
  modeButton: {
    alignItems: "center",
    borderRadius: radii.control,
    flex: 1,
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: spacing[2],
  },
  modeButtonActive: { backgroundColor: colors.surface },
  form: { gap: spacing[4] },
  forgotLink: { alignSelf: "flex-end" },
});
