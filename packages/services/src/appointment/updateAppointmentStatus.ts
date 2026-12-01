import { db, appointments, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function updateAppointmentStatus(
  claims: AuthClaims,
  appointmentId: string,
  status: string,
) {
  const [updated] = await db
    .update(appointments)
    .set({ status, updatedAt: new Date() })
    .where(
      and(
        eq(appointments.id, appointmentId),
        eq(appointments.doctorId, claims.doctorId!),
      ),
    )
    .returning();
  if (!updated) throw new Error("Appointment not found");
  return updated;
}

