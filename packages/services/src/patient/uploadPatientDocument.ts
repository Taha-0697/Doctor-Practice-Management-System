import { db, patientDocuments } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { writeAuditLog } from "../audit/writeAuditLog";
import { uploadDataUrlOrBuffer } from "../storage/objectStorage";

export async function uploadPatientDocument(
  claims: AuthClaims,
  patientId: string,
  input: { fileKey: string; type: string },
) {
  if (claims.role === "assistant")
    throw new Error("Forbidden: assistants cannot upload clinical records");
  const safe = input.type.replace(/[^a-zA-Z0-9._-]/g, "_");
  const objectKey = `patients/${patientId}/${Date.now()}-${safe}`;
  const storedKey = input.fileKey.startsWith("data:")
    ? await uploadDataUrlOrBuffer(objectKey, input.fileKey)
    : input.fileKey;
  const [doc] = await db
    .insert(patientDocuments)
    .values({
      patientId,
      fileKey: storedKey,
      type: input.type,
      uploadedBy: claims.userId,
    })
    .returning();
  await writeAuditLog({
    userId: claims.userId,
    action: "upload_document",
    entity: "patient_documents",
    entityId: doc.id,
  });
  return doc;
}
