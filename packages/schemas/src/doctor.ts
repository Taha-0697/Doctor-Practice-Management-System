import { z } from "zod";

const optStr = z.string().nullable().optional();

export const doctorProfileSchema = z.object({
  fullName: z.string().min(2),
  licenseNo: z.string().min(2),
  qualifications: optStr,
  degreeInstitution: optStr,
  residency: optStr,
  specialties: optStr,
  contactPhone: optStr,
  yearsExperience: z.number().int().min(0).nullable().optional(),
  slotDurationMins: z.number().int().min(5).max(120).nullable().optional(),
  acceptingAppointments: z.boolean().optional(),
  bio: optStr,
  photoUrl: optStr,
  letterheadUrl: optStr,
  rxTemplateUrl: optStr,
});
