import { db, users, doctors, assistants, hospitals, appointments, doctorReviews, sql } from "@dpms/db";
import { listOnboardedDoctors } from "./onboardedDoctors";

export async function getAdminStats() {
  const [[u], [d], [a], [h], [ap], [r]] = await Promise.all([
    db.select({ c: sql<number>`count(*)::int` }).from(users),
    db.select({ c: sql<number>`count(*)::int` }).from(doctors),
    db.select({ c: sql<number>`count(*)::int` }).from(assistants),
    db.select({ c: sql<number>`count(*)::int` }).from(hospitals),
    db.select({ c: sql<number>`count(*)::int` }).from(appointments),
    db.select({ c: sql<number>`count(*)::int` }).from(doctorReviews),
  ]);
  const onboarded = await listOnboardedDoctors();
  return { counts: { users: u.c, doctors: d.c, assistants: a.c, hospitals: h.c, appointments: ap.c, reviews: r.c }, onboarded };
}
