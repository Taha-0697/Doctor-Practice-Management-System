import type { RegisterInput } from "@dpms/schemas";
import {
  createSignupHospital,
  type SignupHospInput,
} from "./createSignupHospital";

export async function setupInitialHospital(
  userId: string,
  doctorId: string,
  input: RegisterInput,
) {
  const list: SignupHospInput[] = [...(input.hospitals ?? [])];
  if (input.hospitalName)
    list.push({ ...input, hospitalName: input.hospitalName });
  for (const h of list) await createSignupHospital(userId, doctorId, h);
}
