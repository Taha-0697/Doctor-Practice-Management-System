import { z } from "zod";

export const prescriptionItemSchema = z.object({
  medicineId: z.string().uuid(),
  dose: z.string().min(1),
  frequency: z.string().min(1),
  duration: z.string().min(1),
  instructions: z.string().optional(),
});

export const prescriptionSchema = z.object({
  visitId: z.string().uuid().optional(),
  appointmentId: z.string().uuid().optional(),
  patientId: z.string().uuid(),
  diagnosis: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(prescriptionItemSchema).min(1),
  overrideAllergy: z.boolean().default(false),
});

export const medicineSchema = z.object({
  brandName: z.string().min(1),
  genericName: z.string().min(1),
  formula: z.string().min(1),
  strength: z.string().optional(),
  form: z.string().optional(),
  manufacturer: z.string().optional(),
  registrationNo: z.string().optional(),
});
