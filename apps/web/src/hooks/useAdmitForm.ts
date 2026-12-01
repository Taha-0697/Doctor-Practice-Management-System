"use client";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, usePatientsSearch } from "@dpms/api-client";

const INIT = { q: "", pid: "", bed: "", triage: "Normal", dx: "" };

export function useAdmitForm(area: string) {
  const qc = useQueryClient();
  const [f, setF] = useState(INIT);
  const { data: patients = [] } = usePatientsSearch(f.q);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("patientId"))
      setF((prev) => ({
        ...prev,
        pid: p.get("patientId")!,
        q: p.get("patientName") ?? "",
      }));
  }, []);
  const set = (k: keyof typeof INIT) => (v: string) =>
    setF((p) => ({ ...p, [k]: v }));
  const admit = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/admissions", {
      method: "POST",
      body: JSON.stringify({
        patientId: f.pid,
        area,
        bed: f.bed,
        triageLevel: f.triage,
        diagnosis: f.dx,
      }),
    });
    setF(INIT);
    qc.invalidateQueries({ queryKey: ["admissions", area] });
  };
  return {
    f,
    set,
    patients: patients as Array<{ id: string; name: string; mobile: string }>,
    admit,
    pick: (pid: string, q: string) => setF((p) => ({ ...p, pid, q })),
  };
}
