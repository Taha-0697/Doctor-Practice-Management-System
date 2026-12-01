import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type DocProfile = {
  fullName: string;
  licenseNo: string;
  qualifications?: string | null;
  degreeInstitution?: string | null;
  residency?: string | null;
  specialties?: string | null;
  contactPhone?: string | null;
  yearsExperience?: number | null;
  slotDurationMins?: number | null;
  acceptingAppointments?: boolean;
  bio?: string | null;
  photoUrl?: string | null;
  letterheadUrl?: string | null;
  rxTemplateUrl?: string | null;
};

export const PROFILE_FIELDS: Array<[keyof DocProfile, string, boolean?]> = [
  ["fullName", "Full Name", true],
  ["licenseNo", "License / PMDC No", true],
  ["qualifications", "Degrees (MBBS, FCPS)"],
  ["degreeInstitution", "MBBS / Degree From"],
  ["residency", "Residency"],
  ["specialties", "Specializations / Services"],
  ["contactPhone", "Clinic Contact Phone"],
  ["bio", "Short Bio"],
];

export function useDoctorProfile(enabled: boolean) {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["doctor-profile"],
    queryFn: () => apiFetch<DocProfile>("/api/doctor/profile"),
    enabled,
  });
  const save = useMutation({
    mutationFn: (body: DocProfile) =>
      apiFetch("/api/doctor/profile", {
        method: "PUT",
        body: JSON.stringify(body),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["doctor-profile"] }),
  });
  return { profile: q.data, isLoading: q.isLoading, save };
}
