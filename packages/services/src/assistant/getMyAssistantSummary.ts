import {
  db,
  assistants,
  assistantHospitals,
  assistantPayments,
  hospitals,
  eq,
} from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function getMyAssistantSummary(claims: AuthClaims) {
  const [asst] = await db
    .select()
    .from(assistants)
    .where(eq(assistants.userId, claims.userId));
  if (!asst) throw new Error("Assistant profile not found");
  const links = await db
    .select({
      hospitalId: assistantHospitals.hospitalId,
      hospitalName: hospitals.name,
      payType: assistantHospitals.payType,
      payAmount: assistantHospitals.payAmount,
    })
    .from(assistantHospitals)
    .leftJoin(hospitals, eq(assistantHospitals.hospitalId, hospitals.id))
    .where(eq(assistantHospitals.assistantId, asst.id));
  const payments = await db
    .select()
    .from(assistantPayments)
    .where(eq(assistantPayments.assistantId, asst.id));
  const totalEarned = payments.reduce((s, p) => s + p.amount, 0);
  return {
    id: asst.id,
    name: asst.name,
    isActive: asst.isActive,
    payType: asst.payType,
    payAmount: asst.payAmount,
    hospitals: links,
    payments,
    totalEarned,
  };
}
