import { useState } from "react";

const INIT = {
  fullName: "",
  email: "",
  password: "",
  role: "doctor",
  licenseNo: "",
  doctorId: "",
  docQ: "",
};

export function useAdminUserFormState(
  onCreate: (b: Record<string, unknown>) => Promise<unknown>,
) {
  const [f, setF] = useState(INIT);
  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));
  const patch = (next: Partial<typeof f>) => setF((p) => ({ ...p, ...next }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await onCreate({
      ...f,
      licenseNo: f.licenseNo || undefined,
      doctorId: f.doctorId || undefined,
    });
    setF({ ...INIT, role: f.role });
  }

  return { f, set, patch, submit };
}
