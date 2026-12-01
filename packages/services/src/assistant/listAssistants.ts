import {
  db,
  assistants,
  assistantHospitals,
  hospitals,
  eq,
  inArray,
} from "@dpms/db";

export async function listAssistants(doctorId: string, hospitalId?: string) {
  const rows = await db
    .select()
    .from(assistants)
    .where(eq(assistants.doctorId, doctorId));
  if (rows.length === 0) return [];
  const cols = {
    assistantId: assistantHospitals.assistantId,
    hospitalId: assistantHospitals.hospitalId,
    hospitalName: hospitals.name,
    payType: assistantHospitals.payType,
    payAmount: assistantHospitals.payAmount,
  };
  const links = await db
    .select(cols)
    .from(assistantHospitals)
    .leftJoin(hospitals, eq(assistantHospitals.hospitalId, hospitals.id))
    .where(
      inArray(
        assistantHospitals.assistantId,
        rows.map((r) => r.id),
      ),
    );
  const mapped = rows.map((r) => ({
    ...r,
    hospitals: links.filter((l) => l.assistantId === r.id),
  }));
  if (!hospitalId) return mapped;
  return mapped.filter(
    (r) => !r.isActive || r.hospitals.some((h) => h.hospitalId === hospitalId),
  );
}
