import { db, appointments, eq } from "@dpms/db";

export async function getHospitalPatientIds(hospitalId: string) {
  const appts = await db
    .select({ pid: appointments.patientId })
    .from(appointments)
    .where(eq(appointments.hospitalId, hospitalId));
  return [...new Set(appts.map((a) => a.pid))];
}

