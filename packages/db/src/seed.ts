import { config } from "dotenv";

config({ path: "../../.env.local" });
config({ path: "../../.env" });

async function seed() {
  const { db, specializations } = await import("./index");
  const { seedAdmin } = await import("./seedAdmin");
  const { seedMedicines } = await import("./seedMedicines");
  const { seedHospitals } = await import("./seedHospitals");
  const { deduplicateAll } = await import("./deduplicate");

  for (const name of [
    "Paediatrics",
    "Cardiology",
    "Dermatology",
    "General Medicine",
  ]) {
    await db.insert(specializations).values({ name }).onConflictDoNothing();
  }
  await seedAdmin();
  await seedMedicines();
  await seedHospitals();
  await deduplicateAll();
  console.log("Seed & deduplication complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
