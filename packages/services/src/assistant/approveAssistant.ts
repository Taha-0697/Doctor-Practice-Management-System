import { and, db, assistants, assistantHospitals, users, eq } from "@dpms/db";

export async function approveAssistant(
  doctorId: string,
  assistantId: string,
  input: { payType: string; payAmount: number; hospitalIds: string[] },
) {
  const [existing] = await db
    .select()
    .from(assistants)
    .where(
      and(eq(assistants.id, assistantId), eq(assistants.doctorId, doctorId)),
    );
  if (!existing) throw new Error("Assistant not found");

  await db
    .update(users)
    .set({ isActive: true })
    .where(eq(users.id, existing.userId));
  const [updated] = await db
    .update(assistants)
    .set({ isActive: true, payType: input.payType, payAmount: input.payAmount })
    .where(eq(assistants.id, assistantId))
    .returning();

  for (const hospitalId of input.hospitalIds) {
    await db
      .insert(assistantHospitals)
      .values({ assistantId, hospitalId })
      .onConflictDoNothing();
  }
  return updated;
}
