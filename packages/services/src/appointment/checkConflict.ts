import { db, appointments, and, eq, ne } from "@dpms/db";

export async function checkConflict(
  doctorId: string,
  hospitalId: string,
  startsAt: Date
) {
  const others = await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.doctorId, doctorId),
        eq(appointments.startsAt, startsAt),
        ne(appointments.hospitalId, hospitalId),
        ne(appointments.status, "cancelled")
      )
    );
  if (others.length > 0) {
    throw new Error("Doctor is already booked at another hospital at this time");
  }
}

