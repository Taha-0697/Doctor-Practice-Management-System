import crypto from "node:crypto";
import { db, users } from "./index";

function hash(pw: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(pw, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

export async function seedAdmin() {
  const pw = process.env.SEED_ADMIN_PASSWORD ?? "Admin@12345";
  await db
    .insert(users)
    .values({
      email: "admin@dpms.local",
      passwordHash: hash(pw),
      role: "admin",
      isActive: true,
    })
    .onConflictDoNothing();
}

