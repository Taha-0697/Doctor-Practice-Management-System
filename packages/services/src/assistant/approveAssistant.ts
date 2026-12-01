import { and, db, assistants, users, eq } from "@dpms/db";
import { upsertHospitalPay } from "./upsertHospitalPay";

type ApproveInput = {
  payType: string;
  payAmount: number;
  hospitalId?: string;
  hospitalIds: string[];
};

export async function approveAssistant(
  doctorId: string,
  assistantId: string,
  input: ApproveInput,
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
  const ids = new Set(
    input.hospitalId
      ? [input.hospitalId, ...input.hospitalIds]
      : input.hospitalIds,
  );
  for (const hid of ids)
    await upsertHospitalPay(assistantId, hid, input.payType, input.payAmount);
  return updated;
}
