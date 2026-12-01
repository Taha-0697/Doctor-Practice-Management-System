import { db, appointments } from "@dpms/db";
import type { BookAppointmentInput } from "@dpms/schemas";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";
import { checkConflict } from "./checkConflict";
import { checkDailyLimit } from "./checkDailyLimit";
import { resolveHospitalSplit } from "./apptTerms";

export async function bookAppointment(
  claims: AuthClaims,
  input: BookAppointmentInput,
) {
  await checkHospitalAccess(claims, input.hospitalId);
  const startsAt = new Date(input.startsAt);
  await checkConflict(
    claims.doctorId!,
    input.hospitalId,
    startsAt,
    input.patientId,
  );
  const limit = await checkDailyLimit(input.hospitalId, input.startsAt);
  if (limit.isOverLimit && !input.confirmExtra)
    return { requiresExtraConfirmation: true, ...limit };
  const terms = await resolveHospitalSplit(
    input.hospitalId,
    input.discountAmount,
    input.feeAmount,
    input.promoPercent,
  );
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
      ...terms,
    })
    .returning();
  return {
    requiresExtraConfirmation: false,
    appointment: created,
    bookedCount: limit.count + 1,
  };
}
