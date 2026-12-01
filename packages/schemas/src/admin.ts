import { z } from "zod";

export const adminCreateUserSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().min(7).optional(),
  password: z.string().min(8),
  role: z.string().min(2),
  fullName: z.string().min(2),
  licenseNo: z.string().optional(),
  doctorId: z.string().uuid().optional(),
});

export const adminUpdateRoleSchema = z.object({
  role: z.string().min(2).optional(),
  isActive: z.boolean().optional(),
});
export const createRoleSchema = z.object({ name: z.string().min(2).max(32) });

export const directoryHospitalSchema = z.object({
  name: z.string().min(2),
  type: z.string().default("Hospital"),
  area: z.string().default("Karachi"),
  address: z.string().min(2),
  phone: z.string().default(""),
});

export const approveAssistantSchema = z.object({
  payType: z.enum(["fixed", "per_appointment", "both"]),
  payAmount: z.number().int().nonnegative(),
  hospitalId: z.string().uuid().optional(),
  hospitalIds: z.array(z.string().uuid()).default([]),
});

export const reviewSchema = z.object({
  doctorId: z.string().uuid(),
  authorName: z.string().min(2),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(3),
});
