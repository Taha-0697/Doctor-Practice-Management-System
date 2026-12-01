import { db, admissions, patients, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";
import { ADM_COLS } from "./admissionActions";

export async function listAdmissions(
  claims: AuthClaims,
  hospitalId: string,
  area?: string,
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  await checkHospitalAccess(claims, hospitalId);
  const cond = [eq(admissions.hospitalId, hospitalId)];
  if (area) cond.push(eq(admissions.area, area));
  return db
    .select(ADM_COLS)
    .from(admissions)
    .leftJoin(patients, eq(admissions.patientId, patients.id))
    .where(and(...cond));
}

export async function createAdmission(
  claims: AuthClaims,
  hospitalId: string,
  input: {
    patientId: string;
    area: string;
    bed?: string;
    triageLevel?: string;
    diagnosis?: string;
  },
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  await checkHospitalAccess(claims, hospitalId);
  const [adm] = await db
    .insert(admissions)
    .values({ ...input, hospitalId })
    .returning();
  return adm;
}
