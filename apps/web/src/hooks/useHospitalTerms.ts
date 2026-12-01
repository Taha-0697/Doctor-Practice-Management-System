import { useState } from "react";
import { apiFetch } from "@dpms/api-client";

export const HOSPITAL_SPLITS = [
  ["percentage", "Per Patient (%)"],
  ["fixed", "Per Patient Fixed (PKR)"],
  ["monthly", "Monthly Fixed (PKR)"],
  ["annual", "Annual Fixed (PKR)"],
  ["lumpsum", "Lumpsum (PKR)"],
] as const;

export function useHospitalTerms(hospitals: Array<Record<string, unknown>>) {
  const [f, setF] = useState({
    hospitalId: "",
    fee: "1500",
    splitType: "percentage",
    split: "30",
    max: "20",
  });
  const [saved, setSaved] = useState("");
  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const id = f.hospitalId || String(hospitals[0]?.id ?? "");
    if (!id) return;
    const splitValue =
      f.splitType === "percentage" ? Number(f.split) : Number(f.split) * 100;
    await apiFetch(`/api/hospitals/${id}/terms`, {
      method: "PUT",
      body: JSON.stringify({
        fee: Number(f.fee) * 100,
        splitType: f.splitType,
        splitValue,
        dailyMax: Number(f.max),
      }),
    });
    setSaved("Terms & hospital arrangement updated!");
  }

  return { f, set, saved, save };
}
