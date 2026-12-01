import { useState } from "react";
import {
  toSignupHosp,
  type INITIAL_REG_FORM,
  type SignupHosp,
} from "@/hooks/registerDefaults";

export function useSignupHospitals(
  form: typeof INITIAL_REG_FORM,
  clearHosp: () => void,
  setErr: (e: string) => void,
) {
  const [hospitalIds, setHospitalIds] = useState<string[]>([]);
  const [extraHosps, setExtraHosps] = useState<SignupHosp[]>([]);
  const toggleHosp = (id: string) =>
    setHospitalIds((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    );
  const removeHosp = (name: string) =>
    setExtraHosps((p) => p.filter((h) => h.hospitalName !== name));
  const addMoreHosp = () => {
    const n = form.hospitalName.trim();
    if (!n) return;
    if (
      extraHosps.some((h) => h.hospitalName.toLowerCase() === n.toLowerCase())
    ) {
      setErr(`${n} is already added.`);
      return;
    }
    setErr("");
    setExtraHosps((p) => [...p, toSignupHosp(form)]);
    clearHosp();
  };
  return { hospitalIds, toggleHosp, extraHosps, addMoreHosp, removeHosp };
}
