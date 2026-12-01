import { db, patients, visits, prescriptions, admissions, patientDocuments, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { decryptField } from "../crypto/fieldCrypto";

export async function getPatientTimeline(claims: AuthClaims, patientId: string, ip?: string) {
  if (claims.role === "assistant") {
    throw new Error("Forbidden: assistants cannot access clinical history");
  }
  const [patient] = await db
    .select()
    .from(patients)
    .where(and(eq(patients.id, patientId), eq(patients.doctorId, claims.doctorId!)));
  if (!patient) throw new Error("Patient not found");

  const [visitRows, rxRows, admRows, docRows] = await Promise.all([
    db.select().from(visits).where(eq(visits.patientId, patientId)),
    db.select().from(prescriptions).where(eq(prescriptions.patientId, patientId)),
    db.select().from(admissions).where(eq(admissions.patientId, patientId)),
    db.select().from(patientDocuments).where(eq(patientDocuments.patientId, patientId)),
  ]);

  await writeAuditLog({
    userId: claims.userId,
    action: "read_timeline",
    entity: "patients",
    entityId: patientId,
    ip,
  });

  const decryptedVisits = visitRows.map((v) => ({
    ...v,
    notes: v.notes ? decryptField(v.notes) : null,
    diagnosis: v.diagnosis ? decryptField(v.diagnosis) : null,
  }));
  return { patient, visits: decryptedVisits, prescriptions: rxRows, admissions: admRows, documents: docRows };
}

