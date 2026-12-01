import { db, users, assistants, assistantHospitals } from "@dpms/db";
import type { RegisterAssistantInput } from "@dpms/schemas";
import { hashPassword } from "./password";

export async function registerAssistant(input: RegisterAssistantInput) {
  const [user] = await db
    .insert(users)
    .values({ email: input.email ?? null, phone: input.phone ?? null, passwordHash: hashPassword(input.password), role: "assistant", isActive: false })
    .returning();

  const [assistant] = await db
    .insert(assistants)
    .values({ userId: user.id, doctorId: input.doctorId, name: input.fullName, payType: "fixed", payAmount: 0, isActive: false })
    .returning();

  for (const hospitalId of input.hospitalIds ?? []) {
    await db
      .insert(assistantHospitals)
      .values({ assistantId: assistant.id, hospitalId })
      .onConflictDoNothing();
  }
  for (const hospitalId of input.hospitalIds ?? []) {
    await db.insert(assistantHospitals).values({ assistantId: assistant.id, hospitalId }).onConflictDoNothing();
  }
  return { user, assistant, status: "pending_doctor_approval" };
}
