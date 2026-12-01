import { db, users, eq } from "@dpms/db";

const LOCKED_ROLES = new Set(["doctor", "assistant"]);

export async function adminUpdateUserRole(
  userId: string,
  input: { role?: string; isActive?: boolean },
) {
  const [existing] = await db.select().from(users).where(eq(users.id, userId));
  if (!existing) throw new Error("User not found");
  if (
    input.role &&
    input.role !== existing.role &&
    LOCKED_ROLES.has(existing.role)
  ) {
    throw new Error(
      "Forbidden: cannot change existing Doctor or Assistant role",
    );
  }
  const [row] = await db
    .update(users)
    .set(input)
    .where(eq(users.id, userId))
    .returning();
  return row;
}
