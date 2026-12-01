import { configureApiClient } from "@dpms/api-client";

export const IDLE_TIMEOUT_MS = 30 * 60 * 1000;

export function saveSession(token: string, role = "doctor") {
  localStorage.setItem("dpms_token", token);
  localStorage.setItem("dpms_role", role);
  localStorage.setItem("dpms_last_active", String(Date.now()));
  configureApiClient({ token });
}

export function clearSession() {
  localStorage.removeItem("dpms_token");
  localStorage.removeItem("dpms_role");
  localStorage.removeItem("dpms_last_active");
  configureApiClient({ token: "" });
}

