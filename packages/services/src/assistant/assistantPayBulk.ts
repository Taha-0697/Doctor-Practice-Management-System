import { db, assistantHospitals, eq } from "@dpms/db";

export async function updateAllHospitalPay(
  assistantId: string,
  payType: string,
  payAmount: number,
) {
  await db
    .update(assistantHospitals)
    .set({ payType, payAmount })
    .where(eq(assistantHospitals.assistantId, assistantId));
}
