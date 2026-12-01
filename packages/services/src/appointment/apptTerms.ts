import { db, hospitalTerms, eq } from "@dpms/db";
import { calculateSplit } from "./calculateSplit";

export async function resolveHospitalSplit(hospitalId: string, discountAmount = 0, feeOverride?: number, promoPercent = 0) {
  const [t] = await db.select().from(hospitalTerms).where(eq(hospitalTerms.hospitalId, hospitalId));
  const fee = feeOverride ?? t?.fee ?? 150000;
  const totalDisc = Math.min(fee, discountAmount + Math.round((fee * promoPercent) / 100));
  const split = calculateSplit({ fee, splitType: (t?.splitType as "percentage" | "fixed") ?? "percentage", splitValue: t?.splitValue ?? 30, discountAmount: totalDisc });
  return { currency: t?.currency ?? "PKR", ...split };
}
