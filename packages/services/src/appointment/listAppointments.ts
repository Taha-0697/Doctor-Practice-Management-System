import { db, appointments, and, eq, gte, lt } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";

export async function listAppointments(
  claims: AuthClaims,
  hospitalId?: string,
  dateIso?: string
) {
  if (hospitalId) await checkHospitalAccess(claims, hospitalId);
  const conditions = [eq(appointments.doctorId, claims.doctorId!)];
  if (hospitalId) conditions.push(eq(appointments.hospitalId, hospitalId));
  if (dateIso) {
    const start = new Date(dateIso);
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 1);
    conditions.push(gte(appointments.startsAt, start), lt(appointments.startsAt, end));
  }
  return db.select().from(appointments).where(and(...conditions));
}

export async function updateAppointmentStatus(
  claims: AuthClaims,
  appointmentId: string,
  status: string
) {
  const [updated] = await db
    .update(appointments)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(appointments.id, appointmentId), eq(appointments.doctorId, claims.doctorId!)))
    .returning();
  if (!updated) throw new Error("Appointment not found");
  return updated;
}

