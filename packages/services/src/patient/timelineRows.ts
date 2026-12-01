import { db, appointments, visits, admissions, patientDocuments, eq } from "@dpms/db";
import { decryptField } from "../crypto/fieldCrypto";
import { resolveStorageUrl } from "../storage/objectStorage";
import { fetchPatientRxWithItems } from "./timelineHelpers";

export const decryptVisit = <T extends { notes: string | null; diagnosis: string | null }>(v: T) => ({
  ...v,
  notes: v.notes ? decryptField(v.notes) : null,
  diagnosis: v.diagnosis ? decryptField(v.diagnosis) : null,
});

export async function fetchTimelineRows(patientId: string) {
  const [vRows, prescriptions, appts, admRows, docRows] = await Promise.all([
    db.select().from(visits).where(eq(visits.patientId, patientId)),
    fetchPatientRxWithItems(patientId),
    db.select().from(appointments).where(eq(appointments.patientId, patientId)),
    db.select().from(admissions).where(eq(admissions.patientId, patientId)),
    db.select().from(patientDocuments).where(eq(patientDocuments.patientId, patientId)),
  ]);
  const documents = await Promise.all(
    docRows.map(async (d) => ({
      ...d,
      url: await resolveStorageUrl(d.fileKey),
    })),
  );
  return { visits: vRows.map(decryptVisit), prescriptions, appointments: appts, admissions: admRows, documents };
}
