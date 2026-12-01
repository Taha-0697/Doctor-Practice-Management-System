import { and, db, assistants, assistantHospitals, users, eq } from "@dpms/db";

export async function findDoctorAssistant(doctorId: string, assistantId: string) {
  const [existing] = await db.select().from(assistants).where(and(eq(assistants.id, assistantId), eq(assistants.doctorId, doctorId)));
  if (!existing) throw new Error("Assistant not found");
  return existing;
}

export async function setAssistantUserActive(userId: string, isActive: boolean) {
  await db.update(users).set({ isActive }).where(eq(users.id, userId));
}

export async function upsertHospitalPay(assistantId: string, hospitalId: string, payType: string, payAmount: number) {
  const [row] = await db.select().from(assistantHospitals).where(and(eq(assistantHospitals.assistantId, assistantId), eq(assistantHospitals.hospitalId, hospitalId)));
  if (row) await db.update(assistantHospitals).set({ payType, payAmount }).where(eq(assistantHospitals.id, row.id));
  else await db.insert(assistantHospitals).values({ assistantId, hospitalId, payType, payAmount });
}
