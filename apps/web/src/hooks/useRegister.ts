import { useState } from "react";
import { useRouter } from "next/navigation";
import { INITIAL_REG_FORM, submitRegister } from "@/hooks/registerApi";
import { useSignupHospitals } from "@/hooks/useSignupHospitals";

export function useRegister() {
  const router = useRouter();
  const [role, setRole] = useState<"doctor" | "assistant">("doctor");
  const [form, setForm] = useState(INITIAL_REG_FORM);
  const [msg, setMsg] = useState({ error: "", notice: "" });
  const setField = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const clearHosp = () => setForm((p) => ({ ...p, hospitalName: "", hospitalArea: "", hospitalAddress: "", hospitalPhone: "" }));
  const hosps = useSignupHospitals(form, clearHosp, (error) => setMsg({ error, notice: "" }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg({ error: "", notice: "" });
    try {
      const token = await submitRegister(role, form, hosps.hospitalIds, hosps.extraHosps);
      if (token) router.push("/select-hospital");
      else setMsg({ error: "", notice: "Account created! Your Doctor will approve and set salary." });
    } catch (err) {
      setMsg({ error: err instanceof Error ? err.message : "Registration failed", notice: "" });
    }
  };
  return { role, setRole, form, setField, ...hosps, ...msg, submit };
}
