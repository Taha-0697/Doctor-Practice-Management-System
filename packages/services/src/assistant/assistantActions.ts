import { db, users, assistants, assistantPayments, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function toggleAssistantActive(claims: AuthClaims, assistantId: string, isActive: boolean) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [updated] = await db.update(assistants).set({ isActive }).where(eq(assistants.id, assistantId)).returning();
  if (updated) await db.update(users).set({ isActive }).where(eq(users.id, updated.userId));
  return updated;
}

export async function recordAssistantPayment(assistantId: string, amount: number, currency: string, period: string) {
  const [row] = await db.insert(assistantPayments).values({ assistantId, amount, currency, period }).returning();
  return row;
}
