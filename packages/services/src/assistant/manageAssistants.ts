import { db, users, assistants, assistantHospitals, assistantPayments, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { hashPassword } from "../auth/password";

export async function createAssistant(
  claims: AuthClaims,
  input: {
    name: string;
    email?: string;
    phone: string;
    password: string;
    payType: string;
    payAmount: number;
    hospitalIds: string[];
  }
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [user] = await db
    .insert(users)
    .values({ email: input.email, phone: input.phone, passwordHash: hashPassword(input.password), role: "assistant" })
    .returning();
  const [asst] = await db
    .insert(assistants)
    .values({ userId: user.id, doctorId: claims.doctorId!, name: input.name, payType: input.payType, payAmount: input.payAmount })
    .returning();
  await db.insert(assistantHospitals).values(input.hospitalIds.map((hospitalId) => ({ assistantId: asst.id, hospitalId })));
  return asst;
}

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

