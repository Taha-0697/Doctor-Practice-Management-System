import { apiFetch } from "@dpms/api-client";
import type { PrescriptionItem } from "@/components/PrescriptionPreview";
import { EMPTY_SOAP, type OpdAppt, type SoapForm } from "./opdTypes";
export { EMPTY_SOAP, type OpdAppt, type SoapForm };

export async function completeOpdVisit(id: string, patientId: string, s: SoapForm, items: PrescriptionItem[]) {
  const vitals = { bp: s.bp, temp: s.temp, pulse: s.pulse, weight: s.weight };
  const payload = { appointmentId: id, patientId, complaints: s.complaints, vitals, diagnosis: s.diagnosis, notes: s.notes, followUpDate: s.followUpDate || undefined };
  const visit = await apiFetch<{ id: string }>("/api/visits", { method: "POST", body: JSON.stringify(payload) });
  if (items.length > 0) {
    const rxItems = items.map((i) => ({ medicineId: i.id, dose: i.dose, frequency: i.frequency, duration: `${i.days}d`, instructions: i.instructions }));
    await apiFetch("/api/prescriptions", { method: "POST", body: JSON.stringify({ visitId: visit.id, patientId, appointmentId: id, notes: s.notes || undefined, items: rxItems }) });
  }
  await apiFetch(`/api/appointments/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: "completed" }) });
}
