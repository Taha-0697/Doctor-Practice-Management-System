import { db, hospitals, hospitalTerms, hospitalCareAreas, users, eq, inArray } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function listDoctorHospitals(claims: AuthClaims, assignedIds?: string[]) {
  if (!claims.doctorId) return [];
  const rows = await db
    .select()
    .from(hospitals)
    .where(eq(hospitals.doctorId, claims.doctorId));
  if (claims.role === "assistant" && assignedIds) {
    return rows.filter((h) => assignedIds.includes(h.id) && h.isActive);
  }
  return rows;
}

export async function createHospital(
  doctorId: string,
  data: { name: string; address: string; city: string; country: string; phone: string }
) {
  const [hosp] = await db.insert(hospitals).values({ ...data, doctorId }).returning();
  await db.insert(hospitalTerms).values({
    hospitalId: hosp.id,
    fee: 150000,
    currency: "PKR",
    splitType: "percentage",
    splitValue: 30,
    dailyMax: 20,
  });
  await db.insert(hospitalCareAreas).values({ hospitalId: hosp.id, area: "opd" });
  return hosp;
}

export async function setLastHospital(userId: string, hospitalId: string) {
  await db.update(users).set({ lastHospitalId: hospitalId }).where(eq(users.id, userId));
}

export async function getHospitalCareAreas(hospitalIds: string[]) {
  if (hospitalIds.length === 0) return [];
  return db.select().from(hospitalCareAreas).where(inArray(hospitalCareAreas.hospitalId, hospitalIds));
}

