import { apiFetch } from "@dpms/api-client";
import type { PrescriptionItem } from "@/components/PrescriptionPreview";

export const RX_DEF = {
  dose: "1 Tablet",
  frequency: "2 times/day (BD)",
  everyHours: "12",
  days: "5",
  instructions: "After meal",
};

export function readRxParams() {
  const p = new URLSearchParams(window.location.search);
  const name = p.get("patientName");
  return {
    patientId: p.get("patientId") ?? "",
    appointmentId: p.get("appointmentId") ?? "",
    label: name
      ? `${name} (MR# ${p.get("mr") ?? "-"} | Appt #${p.get("queueNo") ?? "-"})`
      : "",
  };
}

export async function saveRxToApi(params: {
  patientId: string;
  appointmentId: string;
  notes: string;
  items: PrescriptionItem[];
  overrideAllergy: boolean;
}) {
  return apiFetch("/api/prescriptions", {
    method: "POST",
    body: JSON.stringify({
      patientId: params.patientId,
      appointmentId: params.appointmentId || undefined,
      notes: params.notes || undefined,
      overrideAllergy: params.overrideAllergy,
      items: params.items.map((i) => ({
        medicineId: i.id,
        dose: i.dose,
        frequency: i.frequency,
        duration: `${i.days}d`,
        instructions: i.instructions,
      })),
    }),
  });
}
