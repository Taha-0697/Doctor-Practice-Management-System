import { KARACHI_HOSPITALS } from "@dpms/config";
import { db, hospitalDirectory } from "./index";

export async function seedHospitals() {
  for (const h of KARACHI_HOSPITALS) {
    await db
      .insert(hospitalDirectory)
      .values({ ...h, city: "Karachi" })
      .onConflictDoNothing();
  }
}
