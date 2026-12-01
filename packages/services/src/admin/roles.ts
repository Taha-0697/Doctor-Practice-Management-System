import { db, appRoles } from "@dpms/db";

const DEFAULTS = ["doctor", "assistant", "admin", "staff", "marketing"];

export async function listAppRoles() {
  for (const name of DEFAULTS) {
    await db
      .insert(appRoles)
      .values({
        name,
        isSystem: ["doctor", "assistant", "admin"].includes(name),
      })
      .onConflictDoNothing();
  }
  return db.select().from(appRoles);
}

export async function createAppRole(name: string) {
  const clean = name.trim().toLowerCase();
  const [row] = await db
    .insert(appRoles)
    .values({ name: clean, isSystem: false })
    .onConflictDoNothing()
    .returning();
  return row;
}
