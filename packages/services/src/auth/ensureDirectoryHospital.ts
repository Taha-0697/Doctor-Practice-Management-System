import { db, hospitalDirectory } from "@dpms/db";

export async function ensureDirectoryHospital(
  userId: string,
  name: string,
  area = "Karachi",
  address?: string,
  phone = "",
) {
  await db
    .insert(hospitalDirectory)
    .values({
      name,
      area,
      city: "Karachi",
      address: address || area,
      phone,
      addedByUserId: userId,
    })
    .onConflictDoNothing();
}
