import { db, doctors, assistants } from "@dpms/db";

export async function listOnboardedDoctors() {
  const docRows = await db
    .select({
      id: doctors.id,
      fullName: doctors.fullName,
      licenseNo: doctors.licenseNo,
    })
    .from(doctors)
    .limit(50);
  const asstRows = await db
    .select({
      doctorId: assistants.doctorId,
      name: assistants.name,
      isActive: assistants.isActive,
    })
    .from(assistants)
    .limit(200);
  return docRows.map((doc) => ({
    ...doc,
    assistants:
      asstRows
        .filter((a) => a.doctorId === doc.id)
        .map((x) => `${x.name}${x.isActive ? "" : " (pending)"}`)
        .join(", ") || "None",
  }));
}
