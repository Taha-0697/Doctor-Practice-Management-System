import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type DocProfile = {
  fullName: string; licenseNo: string; qualifications?: string; degreeInstitution?: string;
  residency?: string; yearsExperience?: number; bio?: string; photoUrl?: string;
};

export const PROFILE_FIELDS: Array<[keyof DocProfile, string, boolean?]> = [
  ["fullName", "Full Name", true],
  ["licenseNo", "License / PMDC No", true],
  ["qualifications", "Degrees"],
  ["degreeInstitution", "MBBS / Degree From"],
  ["residency", "Residency"],
  ["bio", "Short Bio"],
];

export const PROFILE_FIELDS: Array<[keyof DocProfile, string, boolean?]> = [
  ["fullName", "Full Name", true], ["licenseNo", "License / PMDC No", true],
  ["qualifications", "Degrees"], ["degreeInstitution", "MBBS / Degree From"],
  ["residency", "Residency"], ["bio", "Short Bio"],
];

export function useDoctorProfile(enabled: boolean) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["doctor-profile"], queryFn: () => apiFetch<DocProfile>("/api/doctor/profile"), enabled });
  const save = useMutation({
    mutationFn: (body: DocProfile) => apiFetch("/api/doctor/profile", { method: "PUT", body: JSON.stringify(body) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["doctor-profile"] }),
  });
  return { profile: q.data, isLoading: q.isLoading, save };
}
