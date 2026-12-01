import { db, doctors, eq } from "@dpms/db";
import {
  resolveStorageUrl,
  uploadDataUrlOrBuffer,
} from "../storage/objectStorage";

export async function getDoctorProfile(doctorId: string) {
  const [doc] = await db.select().from(doctors).where(eq(doctors.id, doctorId));
  if (!doc) return null;
  return {
    ...doc,
    letterheadUrl: await resolveStorageUrl(doc.letterheadUrl),
    rxTemplateUrl: await resolveStorageUrl(doc.rxTemplateUrl),
  };
}

export async function updateDoctorProfile(
  doctorId: string,
  input: Record<string, unknown>,
) {
  const data = { ...input };
  for (const k of ["letterheadUrl", "rxTemplateUrl"] as const) {
    const v = data[k];
    if (typeof v === "string" && v.startsWith("data:")) {
      data[k] = await uploadDataUrlOrBuffer(
        `doctors/${doctorId}/${k}-${Date.now()}`,
        v,
      );
    }
  }
  const [doc] = await db
    .update(doctors)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(doctors.id, doctorId))
    .returning();
  return doc;
}
