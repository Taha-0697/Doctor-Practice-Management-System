import {
  db,
  medicines,
  prescriptionItems,
  prescriptions,
  eq,
  inArray,
} from "@dpms/db";

export async function fetchPatientRxWithItems(patientId: string) {
  const rxRows = await db
    .select()
    .from(prescriptions)
    .where(eq(prescriptions.patientId, patientId));
  if (rxRows.length === 0) return [];
  const cols = {
    prescriptionId: prescriptionItems.prescriptionId,
    dose: prescriptionItems.dose,
    frequency: prescriptionItems.frequency,
    duration: prescriptionItems.duration,
    instructions: prescriptionItems.instructions,
    brandName: medicines.brandName,
    genericName: medicines.genericName,
  };
  const items = await db
    .select(cols)
    .from(prescriptionItems)
    .leftJoin(medicines, eq(prescriptionItems.medicineId, medicines.id))
    .where(
      inArray(
        prescriptionItems.prescriptionId,
        rxRows.map((r) => r.id),
      ),
    );
  return rxRows.map((r) => ({
    ...r,
    items: items.filter((i) => i.prescriptionId === r.id),
  }));
}
