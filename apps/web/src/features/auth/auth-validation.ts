export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

export type AuthAction = "magic-link" | "password" | "register" | "reset" | "update";

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function normalizeDisplayName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function validateEmail(value: string) {
  const email = normalizeEmail(value);

  if (email.length === 0) return "Escribe tu correo electrónico.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Escribe un correo electrónico válido.";
  }

  return null;
}

export function validateDisplayName(value: string) {
  const displayName = normalizeDisplayName(value);

  if (displayName.length < 2) return "Escribe un nombre de al menos 2 caracteres.";
  if (displayName.length > 80) return "El nombre no puede superar los 80 caracteres.";

  return null;
}

export function validatePassword(value: string) {
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  if (value.length > MAX_PASSWORD_LENGTH) {
    return `La contraseña no puede superar los ${MAX_PASSWORD_LENGTH} caracteres.`;
  }

  return null;
}

export function validatePasswordConfirmation(password: string, confirmation: string) {
  if (confirmation.length === 0) return "Repite la contraseña.";
  if (password !== confirmation) return "Las contraseñas no coinciden.";

  return null;
}

export function getAuthErrorMessage(
  action: AuthAction,
  code: string | undefined,
): string {
  if (code === "over_request_rate_limit" || code === "over_email_send_rate_limit") {
    return "Has hecho demasiados intentos. Espera unos minutos y vuelve a probar.";
  }

  if (code === "weak_password") {
    return "La contraseña no cumple los requisitos de seguridad del servicio.";
  }

  if (code === "same_password") {
    return "La nueva contraseña debe ser diferente de la anterior.";
  }

  if (code === "email_not_confirmed") {
    return "Confirma primero tu correo desde el mensaje que te enviamos.";
  }

  if (code === "invalid_credentials" && action === "password") {
    return "El correo o la contraseña no son correctos.";
  }

  if (code === "signup_disabled" && action === "register") {
    return "El registro está desactivado temporalmente.";
  }

  const fallbackMessages: Record<AuthAction, string> = {
    "magic-link": "No se pudo solicitar el enlace. Inténtalo de nuevo en unos minutos.",
    password: "No se pudo iniciar sesión. Inténtalo de nuevo.",
    register: "No se pudo completar el registro. Inténtalo de nuevo.",
    reset: "No se pudo solicitar la recuperación. Inténtalo de nuevo.",
    update: "No se pudo guardar la nueva contraseña. Inténtalo de nuevo.",
  };

  return fallbackMessages[action];
}

export function isPrivateRegistrationError(code: string | undefined) {
  return code === "email_exists" || code === "user_already_exists";
}

export function isPrivateRecoveryError(code: string | undefined) {
  return code === "user_not_found" || code === "email_address_not_authorized";
}
