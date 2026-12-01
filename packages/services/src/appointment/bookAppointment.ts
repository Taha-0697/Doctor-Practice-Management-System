import { db, appointments, hospitalTerms, eq } from "@dpms/db";
import type { BookAppointmentInput } from "@dpms/schemas";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";
import { checkConflict } from "./checkConflict";
import { checkDailyLimit } from "./checkDailyLimit";
import { calculateSplit } from "./calculateSplit";

export async function bookAppointment(claims: AuthClaims, input: BookAppointmentInput) {
  await checkHospitalAccess(claims, input.hospitalId);
  const startsAt = new Date(input.startsAt);
  await checkConflict(claims.doctorId!, input.hospitalId, startsAt);

  const limit = await checkDailyLimit(input.hospitalId, input.startsAt);
  if (limit.isOverLimit && !input.confirmExtra) {
    return { requiresExtraConfirmation: true, ...limit };
  }

  const [terms] = await db
    .select()
    .from(hospitalTerms)
    .where(eq(hospitalTerms.hospitalId, input.hospitalId));
  const split = calculateSplit({
    fee: terms?.fee ?? 150000,
    splitType: (terms?.splitType as "percentage" | "fixed") ?? "percentage",
    splitValue: terms?.splitValue ?? 30,
    discountAmount: input.discountAmount,
  });

  const [created] = await db
    .insert(appointments)
    .values({
      doctorId: claims.doctorId!,
      hospitalId: input.hospitalId,
      patientId: input.patientId,
      bookedBy: claims.userId,
      startsAt,
      status: "scheduled",
      isExtra: limit.isOverLimit,
      queueNo: limit.count + 1,
      currency: terms?.currency ?? "PKR",
      ...split,
    })
    .returning();
  return { requiresExtraConfirmation: false, appointment: created, bookedCount: limit.count + 1 };
}

