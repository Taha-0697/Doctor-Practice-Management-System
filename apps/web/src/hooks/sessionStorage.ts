import { configureApiClient } from "@dpms/api-client";

export const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
export const isIdle = () =>
  Boolean(localStorage.getItem("dpms_token")) &&
  Date.now() - Number(localStorage.getItem("dpms_last_active") ?? 0) >
    IDLE_TIMEOUT_MS;

export function saveSession(token: string, role = "doctor") {
  localStorage.setItem("dpms_token", token);
  localStorage.setItem("dpms_role", role);
  localStorage.setItem("dpms_last_active", String(Date.now()));
  configureApiClient({
    token,
    hospitalId: localStorage.getItem("dpms_hospital_id") ?? "",
  });
}

export function saveHospitalChoice(id: string, name: string) {
  configureApiClient({ hospitalId: id });
  localStorage.setItem("dpms_hospital_id", id);
  localStorage.setItem("dpms_hospital_name", name);
}

export function clearSession() {
  localStorage.removeItem("dpms_token");
  localStorage.removeItem("dpms_role");
  localStorage.removeItem("dpms_last_active");
  configureApiClient({ token: "" });
}
