import { z } from "zod";
import { APPOINTMENT_STATUSES } from "@dpms/config";

export const bookAppointmentSchema = z.object({
  hospitalId: z.string().uuid(),
  patientId: z.string().uuid(),
  startsAt: z.string().datetime(),
  confirmExtra: z.boolean().default(false),
  feeAmount: z.number().int().min(0).optional(),
  discountAmount: z.number().int().min(0).default(0),
  promoPercent: z.number().int().min(0).max(100).default(0),
});

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(APPOINTMENT_STATUSES),
});

export type BookAppointmentInput = z.infer<typeof bookAppointmentSchema>;
