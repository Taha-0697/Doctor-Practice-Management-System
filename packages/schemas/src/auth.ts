import { z } from "zod";
import { SPLIT_TYPES } from "@dpms/config";

export const signupHospitalSchema = z.object({
  hospitalName: z.string().min(2),
  hospitalArea: z.string().optional(),
  hospitalAddress: z.string().optional(),
  hospitalPhone: z.string().optional(),
  fee: z.number().int().nonnegative().optional(),
  splitType: z.enum(SPLIT_TYPES).optional(),
  splitValue: z.number().int().nonnegative().optional(),
  dailyMax: z.number().int().positive().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  weekdays: z.array(z.number().int().min(0).max(6)).optional(),
});

export const registerSchema = signupHospitalSchema
  .partial({ hospitalName: true })
  .extend({
    email: z.string().email().optional(),
    phone: z.string().min(7).optional(),
    password: z.string().min(8),
    fullName: z.string().min(2),
    licenseNo: z.string().min(2),
    qualifications: z.string().optional(),
    degreeInstitution: z.string().optional(),
    residency: z.string().optional(),
    yearsExperience: z.number().int().min(0).optional(),
    photoUrl: z.string().optional(),
    hospitals: z.array(signupHospitalSchema).optional(),
  });

export const registerAssistantSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().min(7).optional(),
  password: z.string().min(8),
  fullName: z.string().min(2),
  doctorId: z.string().uuid(),
  hospitalIds: z.array(z.string().uuid()).default([]),
});

export const loginSchema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(1),
});
export type RegisterInput = z.infer<typeof registerSchema>;
export type RegisterAssistantInput = z.infer<typeof registerAssistantSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
