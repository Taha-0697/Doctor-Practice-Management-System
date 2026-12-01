import { db, users, assistants, assistantHospitals } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { hashPassword } from "../auth/password";

type CreateAsstInput = {
  name: string;
  email?: string;
  phone: string;
  password: string;
  payType: string;
  payAmount: number;
  hospitalIds: string[];
};

export async function createAssistant(
  claims: AuthClaims,
  input: CreateAsstInput,
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const [user] = await db
    .insert(users)
    .values({
      email: input.email,
      phone: input.phone,
      passwordHash: hashPassword(input.password),
      role: "assistant",
    })
    .returning();
  const [asst] = await db
    .insert(assistants)
    .values({
      userId: user.id,
      doctorId: claims.doctorId!,
      name: input.name,
      payType: input.payType,
      payAmount: input.payAmount,
    })
    .returning();
  const rows = input.hospitalIds.map((hospitalId) => ({
    assistantId: asst.id,
    hospitalId,
    payType: input.payType,
    payAmount: input.payAmount,
  }));
  if (rows.length > 0) await db.insert(assistantHospitals).values(rows);
  return asst;
}
