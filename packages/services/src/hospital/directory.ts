import { db, hospitalDirectory, ilike, or } from "@dpms/db";

export async function listDirectoryHospitals(query = "") {
  const q = query.trim();
  if (!q) return db.select().from(hospitalDirectory).limit(60);
  return db
    .select()
    .from(hospitalDirectory)
    .where(
      or(
        ilike(hospitalDirectory.name, `%${q}%`),
        ilike(hospitalDirectory.area, `%${q}%`),
      ),
    )
    .limit(30);
}

export async function addDirectoryHospital(input: {
  name: string;
  type?: string;
  area?: string;
  address: string;
  phone?: string;
  addedByUserId?: string;
}) {
  const [row] = await db
    .insert(hospitalDirectory)
    .values({ ...input, city: "Karachi" })
    .onConflictDoNothing()
    .returning();
  return row;
}
