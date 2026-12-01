import { db, hospitalTimings } from "@dpms/db";

export async function setupHospitalTimings(
  hospitalId: string,
  weekdays: number[] = [1, 2, 3, 4, 5],
  startTime = "17:00",
  endTime = "21:00",
) {
  for (const weekday of weekdays) {
    await db.insert(hospitalTimings).values({ hospitalId, weekday, startTime, endTime });
  }
}

