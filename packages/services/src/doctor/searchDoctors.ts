import { and, db, doctors, hospitals, eq, ilike } from "@dpms/db";

export async function searchDoctors(query = "") {
  const q = query.trim();
  return q
    ? db
        .select({
          id: doctors.id,
          fullName: doctors.fullName,
          licenseNo: doctors.licenseNo,
        })
        .from(doctors)
        .where(ilike(doctors.fullName, `%${q}%`))
        .limit(20)
    : db
        .select({
          id: doctors.id,
          fullName: doctors.fullName,
          licenseNo: doctors.licenseNo,
        })
        .from(doctors)
        .limit(20);
}

export async function listPublicDoctorHospitals(doctorId: string) {
  return db
    .select({ id: hospitals.id, name: hospitals.name, city: hospitals.city })
    .from(hospitals)
    .where(and(eq(hospitals.doctorId, doctorId), eq(hospitals.isActive, true)));
}
