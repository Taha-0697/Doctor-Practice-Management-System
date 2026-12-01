import { db, users, doctors, assistants } from "@dpms/db";
import { hashPassword } from "../auth/password";

export async function adminCreateUser(input: {
  email?: string;
  phone?: string;
  password: string;
  role: string;
  fullName: string;
  licenseNo?: string;
  doctorId?: string;
}) {
  const [user] = await db
    .insert(users)
    .values({
      email: input.email ?? null,
      phone: input.phone ?? null,
      passwordHash: hashPassword(input.password),
      role: input.role,
      isActive: true,
    })
    .returning();
  if (input.role === "doctor") {
    await db
      .insert(doctors)
      .values({
        userId: user.id,
        fullName: input.fullName,
        licenseNo: input.licenseNo ?? "PMDC-PENDING",
      });
  } else if (input.role === "assistant" && input.doctorId) {
    await db
      .insert(assistants)
      .values({
        userId: user.id,
        doctorId: input.doctorId,
        name: input.fullName,
        payType: "fixed",
        payAmount: 0,
        isActive: true,
      });
  }
  return user;
}
