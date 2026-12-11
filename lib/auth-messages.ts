export type AuthAction = "login" | "signup" | "reset" | "update";

const fallbackMessages: Record<AuthAction, string> = {
  login: "No se pudo iniciar sesión. Revisa el correo y la contraseña.",
  signup: "No se pudo crear la cuenta. Comprueba los datos e inténtalo de nuevo.",
  reset: "No se pudo enviar el enlace. Comprueba el correo e inténtalo de nuevo.",
  update: "No se pudo actualizar la contraseña. Inténtalo de nuevo.",
};

export function getAuthErrorMessage(
  error: unknown,
  action: AuthAction,
): string {
  if (!(error instanceof Error)) {
    return fallbackMessages[action];
  }

  const message = error.message.toLocaleLowerCase("en");

  if (
    message.includes("invalid login credentials") ||
    message.includes("invalid credentials")
  ) {
    return "El correo electrónico o la contraseña no son correctos.";
  }
  if (
    message.includes("user already registered") ||
    message.includes("already been registered")
  ) {
    return "Ya existe una cuenta registrada con ese correo electrónico.";
  }
  if (
    message.includes("email not confirmed") ||
    message.includes("email_not_confirmed")
  ) {
    return "Confirma tu correo electrónico antes de iniciar sesión.";
  }
  if (
    message.includes("password should be") ||
    message.includes("password must be") ||
    message.includes("password is too short")
  ) {
    return "La contraseña no cumple los requisitos mínimos.";
  }
  if (
    message.includes("email rate limit") ||
    message.includes("too many requests") ||
    message.includes("rate limit")
  ) {
    return "Se han realizado demasiadas solicitudes. Espera un momento e inténtalo de nuevo.";
  }
  if (message.includes("email") && message.includes("invalid")) {
    return "El formato del correo electrónico no es válido.";
  }

  return fallbackMessages[action];
}
