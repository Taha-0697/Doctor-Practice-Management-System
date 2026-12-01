import { db, doctors, eq } from "@dpms/db";

export async function getDoctorProfile(doctorId: string) {
  const [doc] = await db.select().from(doctors).where(eq(doctors.id, doctorId));
  return doc ?? null;
}

export async function updateDoctorProfile(
  doctorId: string,
  input: Record<string, unknown>,
) {
  const [doc] = await db
    .update(doctors)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(doctors.id, doctorId))
    .returning();
  return doc;
}
