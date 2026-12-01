import { db, medicines, patients, prescriptions, prescriptionItems, eq, inArray } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkAllergies } from "./checkAllergies";

export async function createPrescription(
  claims: AuthClaims,
  input: {
    visitId: string;
    patientId: string;
    notes?: string;
    overrideAllergy?: boolean;
    items: Array<{
      medicineId: string;
      dose: string;
      frequency: string;
      duration: string;
      instructions?: string;
    }>;
  }
) {
  if (claims.role !== "doctor") throw new Error("Forbidden: doctor only");
  const [patient] = await db.select().from(patients).where(eq(patients.id, input.patientId));
  const medIds = input.items.map((i) => i.medicineId);
  const medRows = await db.select().from(medicines).where(inArray(medicines.id, medIds));

  const conflicts = checkAllergies(patient?.allergies, medRows);
  if (conflicts.length > 0 && !input.overrideAllergy) {
    return { allergyWarning: true, conflicts };
  }

  const [rx] = await db
    .insert(prescriptions)
    .values({
      visitId: input.visitId,
      patientId: input.patientId,
      doctorId: claims.doctorId!,
      notes: input.notes,
    })
    .returning();
  await db.insert(prescriptionItems).values(input.items.map((i) => ({ ...i, prescriptionId: rx.id })));
  return { allergyWarning: false, prescription: rx };
}

