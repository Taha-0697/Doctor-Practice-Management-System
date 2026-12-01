import { db, assistants, eq } from "@dpms/db";
import { updateAllHospitalPay } from "./assistantPayBulk";
import { findDoctorAssistant, setAssistantUserActive, upsertHospitalPay } from "./upsertHospitalPay";

type PayInput = { payType: string; payAmount: number; hospitalId?: string; isActive?: boolean };

export async function updateAssistantPay(doctorId: string, assistantId: string, input: PayInput) {
  const existing = await findDoctorAssistant(doctorId, assistantId);
  if (typeof input.isActive === "boolean") await setAssistantUserActive(existing.userId, input.isActive);
  if (input.hospitalId) await upsertHospitalPay(assistantId, input.hospitalId, input.payType, input.payAmount);
  else await updateAllHospitalPay(assistantId, input.payType, input.payAmount);
  const patch = {
    ...(input.hospitalId ? {} : { payType: input.payType, payAmount: input.payAmount }),
    ...(typeof input.isActive === "boolean" ? { isActive: input.isActive } : {}),
  };
  if (Object.keys(patch).length === 0) return existing;
  const [updated] = await db.update(assistants).set(patch).where(eq(assistants.id, assistantId)).returning();
  return updated;
}
