import { z } from "zod";
import { CARE_AREAS, DEFAULT_CURRENCY, SPLIT_TYPES } from "@dpms/config";

export const hospitalSchema = z.object({
  name: z.string().min(2),
  address: z.string().min(2),
  city: z.string().min(2),
  country: z.string().default("PK"),
  phone: z.string().min(5),
  isActive: z.boolean().default(true),
});

export const hospitalTimingSchema = z.object({
  weekday: z.number().int().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
});

export const hospitalTermsSchema = z.object({
  fee: z.number().int().min(0),
  currency: z.string().default(DEFAULT_CURRENCY),
  splitType: z.enum(SPLIT_TYPES),
  splitValue: z.number().int().min(0),
  dailyMax: z.number().int().min(1),
  careAreas: z.array(z.enum(CARE_AREAS)).optional(),
});

