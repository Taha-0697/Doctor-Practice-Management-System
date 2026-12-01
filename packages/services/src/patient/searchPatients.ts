import { db, patients, and, eq, ilike, inArray, or } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { maskNic } from "./maskNic";
import { getHospitalPatientIds } from "./hospitalPatients";

export async function searchPatients(
  claims: AuthClaims,
  query: string,
  ip?: string,
  hospitalId?: string,
) {
  if (
    (claims.role !== "doctor" && claims.role !== "assistant") ||
    !claims.doctorId
  )
    throw new Error("Forbidden: no patient access");
  const p = `%${query.trim()}%`;
  const conds = [
    eq(patients.doctorId, claims.doctorId),
    or(
      ilike(patients.name, p),
      ilike(patients.nic, p),
      ilike(patients.mobile, p),
      ilike(patients.recordNumber, p),
    ),
  ];
  if (hospitalId && !query.trim()) {
    const ids = await getHospitalPatientIds(hospitalId);
    if (ids.length === 0) return [];
    conds.push(inArray(patients.id, ids));
  }
  const rows = await db
    .select()
    .from(patients)
    .where(and(...conds))
    .limit(25);
  await writeAuditLog({
    userId: claims.userId,
    action: "search",
    entity: "patients",
    entityId: query,
    ip,
  });
  return rows.map((r) => ({ ...r, nic: maskNic(r.nic) }));
}
