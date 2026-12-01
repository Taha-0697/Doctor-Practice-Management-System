import { db, users, doctors } from "@dpms/db";
import type { RegisterInput } from "@dpms/schemas";
import { hashPassword } from "./password";
import { signAccessToken } from "./jwt";
import { setupInitialHospital } from "./setupInitialHospital";

export async function registerDoctor(input: RegisterInput) {
  const [user] = await db
    .insert(users)
    .values({
      email: input.email ?? null,
      phone: input.phone ?? null,
      passwordHash: hashPassword(input.password),
      role: "doctor",
    })
    .returning();
  const [doctor] = await db
    .insert(doctors)
    .values({
      userId: user.id,
      fullName: input.fullName,
      licenseNo: input.licenseNo,
      qualifications: input.qualifications ?? null,
      degreeInstitution: input.degreeInstitution ?? null,
      residency: input.residency ?? null,
      yearsExperience: input.yearsExperience ?? 0,
      photoUrl: input.photoUrl ?? null,
    })
    .returning();
  await setupInitialHospital(user.id, doctor.id, input);
  const token = await signAccessToken({
    userId: user.id,
    role: "doctor",
    doctorId: doctor.id,
  });
  return { user, doctor, token };
}
