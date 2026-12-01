import { and, db, hospitals, hospitalTerms, eq } from "@dpms/db";
import { DEFAULT_CURRENCY } from "@dpms/config";
import type { RegisterInput } from "@dpms/schemas";
import { ensureDirectoryHospital } from "./ensureDirectoryHospital";
import { setupHospitalTimings } from "./setupHospitalTimings";

export type SignupHospInput = NonNullable<RegisterInput["hospitals"]>[number];

export async function createSignupHospital(uid: string, docId: string, h: SignupHospInput) {
  const dup = await db.select().from(hospitals).where(and(eq(hospitals.doctorId, docId), eq(hospitals.name, h.hospitalName)));
  if (dup.length > 0) return;
  const addr = h.hospitalAddress || h.hospitalArea || "Karachi";
  await ensureDirectoryHospital(uid, h.hospitalName, h.hospitalArea, addr, h.hospitalPhone);
  const [hosp] = await db.insert(hospitals).values({ doctorId: docId, name: h.hospitalName, address: addr, city: "Karachi", phone: h.hospitalPhone ?? "" }).returning();
  const terms = { hospitalId: hosp.id, fee: h.fee ?? 150000, currency: DEFAULT_CURRENCY, splitType: h.splitType ?? "percentage", splitValue: h.splitValue ?? 30, dailyMax: h.dailyMax ?? 20 };
  await db.insert(hospitalTerms).values(terms);
  await setupHospitalTimings(hosp.id, h.weekdays, h.startTime, h.endTime);
}
