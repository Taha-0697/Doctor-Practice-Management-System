import { db, visits } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { encryptField } from "../crypto/fieldCrypto";
import { writeAuditLog } from "../audit/writeAuditLog";
import { scheduleFollowUp } from "./followUp";

type VisitInput = {
  appointmentId?: string;
  admissionId?: string;
  patientId: string;
  complaints?: string;
  vitals?: Record<string, string>;
  notes?: string;
  diagnosis?: string;
  followUpDate?: string;
};

export async function createVisit(claims: AuthClaims, input: VisitInput) {
  if (claims.role !== "doctor") throw new Error("Forbidden: doctor only");
  const [visit] = await db
    .insert(visits)
    .values({
      ...input,
      notes: input.notes ? encryptField(input.notes) : null,
      diagnosis: input.diagnosis ? encryptField(input.diagnosis) : null,
    })
    .returning();
  await writeAuditLog({
    userId: claims.userId,
    action: "create_visit",
    entity: "visits",
    entityId: visit.id,
  });
  if (input.followUpDate)
    await scheduleFollowUp(
      claims,
      input.appointmentId,
      input.patientId,
      input.followUpDate,
    );
  return visit;
}
