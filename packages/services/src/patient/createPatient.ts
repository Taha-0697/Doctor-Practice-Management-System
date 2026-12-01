import { db, patients, and, eq, or } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";

export async function createPatient(
  claims: AuthClaims,
  input: {
    name: string;
    nic: string;
    mobile: string;
    dob?: string;
    gender?: string;
    bloodGroup?: string;
    allergies?: string;
    confirmDuplicate?: boolean;
  },
) {
  if (claims.role === "admin" || !claims.doctorId)
    throw new Error("Forbidden: no patient access");
  if (
    (claims.role !== "doctor" && claims.role !== "assistant") ||
    !claims.doctorId
  )
    throw new Error("Forbidden: no patient access");
  const dupes = await db
    .select()
    .from(patients)
    .where(
      and(
        eq(patients.doctorId, claims.doctorId!),
        or(eq(patients.nic, input.nic), eq(patients.mobile, input.mobile)),
      ),
    );
  if (dupes.length > 0 && !input.confirmDuplicate) {
    return { duplicateWarning: true, matches: dupes };
  }
  const recordNumber = `MR-${Date.now().toString().slice(-6)}`;
  const [created] = await db
    .insert(patients)
    .values({ ...input, doctorId: claims.doctorId!, recordNumber })
    .returning();
  await writeAuditLog({
    userId: claims.userId,
    action: "create",
    entity: "patients",
    entityId: created.id,
  });
  return { duplicateWarning: false, patient: created };
}
