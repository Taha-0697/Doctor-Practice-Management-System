import { db, appointments, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";
import { buildApptPatch } from "./apptPatch";

type Patch = {
  startsAt?: string;
  status?: string;
  feeAmount?: number;
  discountAmount?: number;
};

export async function updateAppointment(
  claims: AuthClaims,
  id: string,
  input: Patch,
) {
  const [cur] = await db
    .select()
    .from(appointments)
    .where(
      and(eq(appointments.id, id), eq(appointments.doctorId, claims.doctorId!)),
    );
  if (!cur) throw new Error("Appointment not found");
  await checkHospitalAccess(claims, cur.hospitalId);
  const patch = await buildApptPatch(cur, input);
  const [row] = await db
    .update(appointments)
    .set(patch)
    .where(eq(appointments.id, id))
    .returning();
  await writeAuditLog({
    userId: claims.userId,
    action: "update_appointment",
    entity: "appointments",
    entityId: id,
  });
  return row;
}
