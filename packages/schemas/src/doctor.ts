import { z } from "zod";

export const doctorProfileSchema = z.object({
  fullName: z.string().min(2),
  licenseNo: z.string().min(2),
  qualifications: z.string().optional(),
  degreeInstitution: z.string().optional(),
  residency: z.string().optional(),
  yearsExperience: z.number().int().min(0).default(0),
  bio: z.string().optional(),
  photoUrl: z.string().optional(),
});
