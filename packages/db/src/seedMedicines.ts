import { and, eq } from "drizzle-orm";
import { db, medicineSources, medicines } from "./index";
import starter from "./starterMedicines.json";

export async function seedMedicines() {
  const src = await db
    .select()
    .from(medicineSources)
    .where(eq(medicineSources.name, "DRAP Registered Drugs Index"));
  if (src.length === 0) {
    await db.insert(medicineSources).values({
      name: "DRAP Registered Drugs Index",
      format: "csv",
      fieldMapping: { brand: "brand_name", generic: "generic_name" },
      permissionStatus: "permission to be confirmed",
      licenceNote: "Provisional list; bulk import gated until DRAP approval",
      version: "2026-12",
      isEnabled: false,
    });
  }
  for (const med of starter) {
    const found = await db
      .select()
      .from(medicines)
      .where(
        and(
          eq(medicines.brandName, med.brandName),
          eq(medicines.strength, med.strength),
        ),
      );
    if (found.length === 0) await db.insert(medicines).values(med);
  }
}
