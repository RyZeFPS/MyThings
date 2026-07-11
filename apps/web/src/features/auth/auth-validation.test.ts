import { describe, expect, it } from "vitest";

import {
  getAuthErrorMessage,
  isPrivateRecoveryError,
  isPrivateRegistrationError,
  normalizeDisplayName,
  normalizeEmail,
  validateDisplayName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
} from "./auth-validation";

describe("auth validation", () => {
  it("normalizes emails before sending them to Supabase", () => {
    expect(normalizeEmail("  Alex@Example.COM ")).toBe("alex@example.com");
  });

  it("normalizes repeated spaces in display names", () => {
    expect(normalizeDisplayName("  Alex   García  ")).toBe("Alex García");
  });

  it("rejects malformed emails", () => {
    expect(validateEmail("alex@localhost")).toBe("Escribe un correo electrónico válido.");
    expect(validateEmail("alex@example.com")).toBeNull();
  });

  it("enforces the profile display-name limits", () => {
    expect(validateDisplayName("A")).toBe("Escribe un nombre de al menos 2 caracteres.");
    expect(validateDisplayName("Alex García")).toBeNull();
    expect(validateDisplayName("a".repeat(81))).toBe(
      "El nombre no puede superar los 80 caracteres.",
    );
  });

  it("enforces the password length limits", () => {
    expect(validatePassword("short")).toBe(
      "La contraseña debe tener al menos 8 caracteres.",
    );
    expect(validatePassword("correct horse battery staple")).toBeNull();
    expect(validatePassword("a".repeat(129))).toBe(
      "La contraseña no puede superar los 128 caracteres.",
    );
  });

  it("requires matching password confirmation", () => {
    expect(validatePasswordConfirmation("password", "")).toBe("Repite la contraseña.");
    expect(validatePasswordConfirmation("password", "different")).toBe(
      "Las contraseñas no coinciden.",
    );
    expect(validatePasswordConfirmation("password", "password")).toBeNull();
  });

  it("translates known Supabase errors without exposing implementation details", () => {
    expect(getAuthErrorMessage("password", "invalid_credentials")).toBe(
      "El correo o la contraseña no son correctos.",
    );
    expect(getAuthErrorMessage("update", "same_password")).toBe(
      "La nueva contraseña debe ser diferente de la anterior.",
    );
    expect(getAuthErrorMessage("reset", "unknown_server_error")).toBe(
      "No se pudo solicitar la recuperación. Inténtalo de nuevo.",
    );
  });

  it("identifies errors that must not disclose account existence", () => {
    expect(isPrivateRegistrationError("user_already_exists")).toBe(true);
    expect(isPrivateRegistrationError("weak_password")).toBe(false);
    expect(isPrivateRecoveryError("user_not_found")).toBe(true);
    expect(isPrivateRecoveryError("over_email_send_rate_limit")).toBe(false);
  });
});
