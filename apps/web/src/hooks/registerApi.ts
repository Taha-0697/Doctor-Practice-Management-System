import { apiFetch } from "@dpms/api-client";
import { buildDoctorBody } from "@/hooks/buildDoctorBody";
import { INITIAL_REG_FORM, type SignupHosp } from "@/hooks/registerDefaults";
import { saveSession } from "@/hooks/useSessionGuard";

export { INITIAL_REG_FORM, type SignupHosp };

export async function submitRegister(
  role: "doctor" | "assistant",
  f: typeof INITIAL_REG_FORM,
  hospitalIds: string[] = [],
  extraHosps: SignupHosp[] = [],
) {
  if (role === "assistant") {
    const body = { fullName: f.fullName, password: f.password, email: f.email || undefined, phone: f.phone || undefined, doctorId: f.doctorId, hospitalIds };
    await apiFetch("/api/auth/register-assistant", { method: "POST", body: JSON.stringify(body) });
    return null;
  }
  const res = await apiFetch<{ token: string }>("/api/auth/register", { method: "POST", body: JSON.stringify(buildDoctorBody(f, extraHosps)) });
  saveSession(res.token, "doctor");
  return res.token;
}
