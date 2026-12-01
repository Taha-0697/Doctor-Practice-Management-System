import { db, appointments, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { bookAppointment } from "../appointment/bookAppointment";

export async function scheduleFollowUp(
  claims: AuthClaims,
  appointmentId: string | undefined,
  patientId: string,
  followUpDate: string,
) {
  if (!appointmentId) return;
  const [appt] = await db
    .select()
    .from(appointments)
    .where(eq(appointments.id, appointmentId));
  if (!appt) return;
  await bookAppointment(claims, {
    hospitalId: appt.hospitalId,
    patientId,
    startsAt: `${followUpDate}T10:00:00.000Z`,
    confirmExtra: true,
    discountAmount: 0,
    promoPercent: 0,
  }).catch(() => null);
}
