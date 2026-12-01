import { db, hospitals, assistantHospitals, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function checkHospitalAccess(claims: AuthClaims, hospitalId: string) {
  if (!claims.doctorId) throw new Error("Forbidden: missing doctor scope");
  const [hosp] = await db
    .select()
    .from(hospitals)
    .where(and(eq(hospitals.id, hospitalId), eq(hospitals.doctorId, claims.doctorId)));
  if (!hosp) throw new Error("Forbidden: hospital not found for doctor");

  if (claims.role === "assistant" && claims.assistantId) {
    const [link] = await db
      .select()
      .from(assistantHospitals)
      .where(
        and(
          eq(assistantHospitals.assistantId, claims.assistantId),
          eq(assistantHospitals.hospitalId, hospitalId)
        )
      );
    if (!link) throw new Error("Forbidden: assistant not assigned to this hospital");
  }
  return hosp;
}

