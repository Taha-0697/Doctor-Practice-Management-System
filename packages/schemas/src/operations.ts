import { z } from "zod";
import {
  CARE_AREAS,
  DEFAULT_CURRENCY,
  PAY_TYPES,
  SOCIAL_PLATFORMS,
  VIDEO_STATUSES,
} from "@dpms/config";

export const assistantSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().min(7),
  password: z.string().min(8),
  payType: z.enum(PAY_TYPES),
  payAmount: z.number().int().min(0),
  hospitalIds: z.array(z.string().uuid()).min(1),
});

export const assistantPaymentSchema = z.object({
  amount: z.number().int().min(0),
  currency: z.string().default(DEFAULT_CURRENCY),
  period: z.string().min(2),
});

export const videoSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  videoUrl: z.string().url(),
  thumbnailUrl: z.string().url().optional(),
  tags: z.array(z.string()).default([]),
  status: z.enum(VIDEO_STATUSES).default("draft"),
  sharePlatforms: z.array(z.enum(SOCIAL_PLATFORMS)).default([]),
});

export const admissionSchema = z.object({
  patientId: z.string().uuid(),
  area: z.enum(CARE_AREAS),
  bed: z.string().optional(),
  triageLevel: z.string().optional(),
  diagnosis: z.string().optional(),
});

