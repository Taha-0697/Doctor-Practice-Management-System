import { db, users, desc } from "@dpms/db";

export async function adminListUsers() {
  return db
    .select({
      id: users.id,
      email: users.email,
      phone: users.phone,
      role: users.role,
      isActive: users.isActive,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt))
    .limit(100);
}

