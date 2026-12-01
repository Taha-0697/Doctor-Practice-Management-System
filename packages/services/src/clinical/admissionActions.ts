import { db, admissions, patients, progressNotes, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export const ADM_COLS = {
  id: admissions.id,
  patientId: admissions.patientId,
  patientName: patients.name,
  recordNumber: patients.recordNumber,
  bed: admissions.bed,
  triageLevel: admissions.triageLevel,
  diagnosis: admissions.diagnosis,
  status: admissions.status,
  area: admissions.area,
};

export async function addProgressNote(
  claims: AuthClaims,
  admissionId: string,
  note: string,
  vitals?: Record<string, string>,
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [row] = await db
    .insert(progressNotes)
    .values({ admissionId, note, vitals, writtenBy: claims.userId })
    .returning();
  return row;
}

export async function dischargeAdmission(
  claims: AuthClaims,
  admissionId: string,
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [row] = await db
    .update(admissions)
    .set({ status: "discharged", dischargedAt: new Date() })
    .where(eq(admissions.id, admissionId))
    .returning();
  return row;
}
