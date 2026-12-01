import { db, admissions, progressNotes, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";

export async function listAdmissions(claims: AuthClaims, hospitalId: string, area?: string) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  await checkHospitalAccess(claims, hospitalId);
  const cond = [eq(admissions.hospitalId, hospitalId)];
  if (area) cond.push(eq(admissions.area, area));
  return db.select().from(admissions).where(and(...cond));
}

export async function createAdmission(
  claims: AuthClaims,
  hospitalId: string,
  input: { patientId: string; area: string; bed?: string; triageLevel?: string; diagnosis?: string }
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  await checkHospitalAccess(claims, hospitalId);
  const [adm] = await db.insert(admissions).values({ ...input, hospitalId }).returning();
  return adm;
}

export async function addProgressNote(
  claims: AuthClaims,
  admissionId: string,
  note: string,
  vitals?: Record<string, string>
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [row] = await db
    .insert(progressNotes)
    .values({ admissionId, note, vitals, writtenBy: claims.userId })
    .returning();
  return row;
}

export async function dischargeAdmission(claims: AuthClaims, admissionId: string) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [row] = await db
    .update(admissions)
    .set({ status: "discharged", dischargedAt: new Date() })
    .where(eq(admissions.id, admissionId))
    .returning();
  return row;
}

