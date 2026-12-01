import { db, users, doctors, assistants, eq, or } from "@dpms/db";
import type { LoginInput } from "@dpms/schemas";
import type { Role } from "@dpms/config";
import { verifyPassword } from "./password";
import { signAccessToken } from "./jwt";

export async function loginUser(input: LoginInput) {
  const [user] = await db
    .select()
    .from(users)
    .where(or(eq(users.email, input.identifier), eq(users.phone, input.identifier)));
  if (!user || !user.isActive) throw new Error("Invalid credentials or inactive account");
  if (!verifyPassword(input.password, user.passwordHash)) throw new Error("Invalid credentials");

  let doctorId: string | undefined;
  let assistantId: string | undefined;
  if (user.role === "doctor") {
    const [doc] = await db.select().from(doctors).where(eq(doctors.userId, user.id));
    doctorId = doc?.id;
  } else if (user.role === "assistant") {
    const [asst] = await db.select().from(assistants).where(eq(assistants.userId, user.id));
    if (!asst?.isActive) throw new Error("Assistant deactivated");
    doctorId = asst.doctorId;
    assistantId = asst.id;
  }
  const token = await signAccessToken({
    userId: user.id,
    role: user.role as Role,
    doctorId,
    assistantId,
  });
  return { token, user: { id: user.id, role: user.role, lastHospitalId: user.lastHospitalId }, doctorId, assistantId };
}

