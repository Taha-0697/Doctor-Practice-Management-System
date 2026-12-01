import { db, medicines, patients, visits, eq, inArray } from "@dpms/db";
import { checkAllergies } from "./checkAllergies";

export async function checkRxAllergies(patientId: string, medIds: string[]) {
  const [patient] = await db
    .select()
    .from(patients)
    .where(eq(patients.id, patientId));
  const medRows = await db
    .select()
    .from(medicines)
    .where(inArray(medicines.id, medIds));
  return checkAllergies(patient?.allergies, medRows);
}

export async function ensureVisitId(input: {
  visitId?: string;
  patientId: string;
  appointmentId?: string;
  diagnosis?: string;
  notes?: string;
}) {
  if (input.visitId) return input.visitId;
  const [v] = await db
    .insert(visits)
    .values({
      patientId: input.patientId,
      appointmentId: input.appointmentId ?? null,
      diagnosis: input.diagnosis ?? "Consultation",
      notes: input.notes ?? null,
    })
    .returning();
  return v.id;
}

