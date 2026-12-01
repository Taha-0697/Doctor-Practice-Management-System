import { db, prescriptions, prescriptionItems } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkRxAllergies, ensureVisitId } from "./rxHelpers";

type RxInput = {
  visitId?: string;
  appointmentId?: string;
  patientId: string;
  diagnosis?: string;
  notes?: string;
  overrideAllergy?: boolean;
  items: Array<{
    medicineId: string;
    dose: string;
    frequency: string;
    duration: string;
    instructions?: string;
  }>;
};

export async function createPrescription(claims: AuthClaims, input: RxInput) {
  if (claims.role !== "doctor") throw new Error("Forbidden: doctor only");
  const medIds = input.items.map((i) => i.medicineId);
  const conflicts = await checkRxAllergies(input.patientId, medIds);
  if (conflicts.length > 0 && !input.overrideAllergy) {
    return { allergyWarning: true, conflicts };
  }
  const visitId = await ensureVisitId(input);
  const [rx] = await db
    .insert(prescriptions)
    .values({
      visitId,
      patientId: input.patientId,
      doctorId: claims.doctorId!,
      notes: input.notes,
    })
    .returning();
  await db
    .insert(prescriptionItems)
    .values(input.items.map((i) => ({ ...i, prescriptionId: rx.id })));
  return { allergyWarning: false, prescription: rx };
}
