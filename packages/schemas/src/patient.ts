import { z } from "zod";

export const patientSchema = z.object({
  name: z.string().min(2),
  nic: z.string().min(5),
  mobile: z.string().min(7),
  dob: z.string().optional(),
  gender: z.string().optional(),
  emergencyContact: z.string().optional(),
  bloodGroup: z.string().optional(),
  allergies: z.string().optional(),
  confirmDuplicate: z.boolean().default(false),
});

export const visitSchema = z.object({
  appointmentId: z.string().uuid().optional(),
  admissionId: z.string().uuid().optional(),
  patientId: z.string().uuid(),
  complaints: z.string().optional(),
  vitals: z.record(z.string()).optional(),
  notes: z.string().optional(),
  diagnosis: z.string().optional(),
  followUpDate: z.string().optional(),
});

