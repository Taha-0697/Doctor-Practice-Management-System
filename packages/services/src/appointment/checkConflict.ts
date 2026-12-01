import { db, appointments, and, eq, gte, lt, ne } from "@dpms/db";

export async function checkConflict(
  doctorId: string,
  hospitalId: string,
  startsAt: Date,
  patientId?: string,
) {
  const others = await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.doctorId, doctorId),
        eq(appointments.startsAt, startsAt),
        ne(appointments.hospitalId, hospitalId),
        ne(appointments.status, "cancelled"),
      ),
    );
  if (others.length > 0)
    throw new Error(
      "Doctor is already booked at another hospital at this time",
    );

  if (patientId) {
    const start = new Date(startsAt);
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 1);
    const dup = await db
      .select()
      .from(appointments)
      .where(
        and(
          eq(appointments.hospitalId, hospitalId),
          eq(appointments.patientId, patientId),
          ne(appointments.status, "cancelled"),
          gte(appointments.startsAt, start),
          lt(appointments.startsAt, end),
        ),
      );
    if (dup.length > 0)
      throw new Error(
        "Patient already has an appointment today at this hospital",
      );
  }
}
