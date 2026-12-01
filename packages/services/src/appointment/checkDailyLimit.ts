import { db, appointments, hospitalTerms, and, eq, gte, lt, ne } from "@dpms/db";

export async function checkDailyLimit(hospitalId: string, dateIso: string) {
  const dayStart = new Date(dateIso);
  dayStart.setUTCHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart);
  dayEnd.setUTCDate(dayEnd.getUTCDate() + 1);

  const [terms] = await db
    .select()
    .from(hospitalTerms)
    .where(eq(hospitalTerms.hospitalId, hospitalId));
  const dailyMax = terms?.dailyMax ?? 20;

  const existing = await db
    .select({ id: appointments.id })
    .from(appointments)
    .where(
      and(
        eq(appointments.hospitalId, hospitalId),
        gte(appointments.startsAt, dayStart),
        lt(appointments.startsAt, dayEnd),
        ne(appointments.status, "cancelled")
      )
    );
  const count = existing.length;
  return { count, dailyMax, isOverLimit: count >= dailyMax };
}

