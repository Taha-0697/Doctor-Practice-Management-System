import { db, patients, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { fetchTimelineRows } from "./timelineRows";

export async function getPatientTimeline(
  claims: AuthClaims,
  patientId: string,
  ip?: string,
) {
  if (claims.role === "assistant")
    throw new Error("Forbidden: no clinical access");
  const [patient] = await db
    .select()
    .from(patients)
    .where(
      and(eq(patients.id, patientId), eq(patients.doctorId, claims.doctorId!)),
    );
  if (!patient) throw new Error("Patient not found");
  const data = await fetchTimelineRows(patientId);
  await writeAuditLog({
    userId: claims.userId,
    action: "read_timeline",
    entity: "patients",
    entityId: patientId,
    ip,
  });
  return { patient, ...data };
}
