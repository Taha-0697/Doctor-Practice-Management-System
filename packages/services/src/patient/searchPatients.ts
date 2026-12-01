import { db, patients, and, eq, ilike, or } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { maskNic } from "./maskNic";

export async function searchPatients(
  claims: AuthClaims,
  query: string,
  ip?: string,
) {
  if (
    (claims.role !== "doctor" && claims.role !== "assistant") ||
    !claims.doctorId
  ) {
    throw new Error("Forbidden: no patient access");
  }
  const p = `%${query.trim()}%`;
  const cond = or(
    ilike(patients.name, p),
    ilike(patients.nic, p),
    ilike(patients.mobile, p),
    ilike(patients.recordNumber, p),
  );
  const rows = await db
    .select()
    .from(patients)
    .where(and(eq(patients.doctorId, claims.doctorId), cond))
    .limit(25);
  await writeAuditLog({
    userId: claims.userId,
    action: "search",
    entity: "patients",
    entityId: query,
    ip,
  });
  if (claims.role === "assistant") {
    return rows.map((r) => ({
      id: r.id,
      recordNumber: r.recordNumber,
      name: r.name,
      nic: maskNic(r.nic),
      mobile: r.mobile,
      dob: r.dob,
    }));
  }
  return rows;
}
