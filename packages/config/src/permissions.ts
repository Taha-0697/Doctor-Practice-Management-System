import type { CareArea, Role } from "./constants";

export const ROLE_PERMISSIONS: Record<Role, readonly string[]> = {
  doctor: [
    "profile:write",
    "hospitals:write",
    "appointments:write",
    "patients:read_clinical",
    "patients:write",
    "prescriptions:write",
    "earnings:read",
    "assistants:write",
    "videos:write",
  ],
  assistant: ["appointments:write", "patients:search_identity", "patients:register"],
  admin: ["medicines:write", "specializations:write", "videos:moderate"],
};

export const SPECIALIZATION_CARE_AREAS: Record<string, CareArea[]> = {
  paediatrics: ["opd", "admission", "nicu", "emergency"],
  cardiology: ["opd", "admission", "icu", "emergency"],
  dermatology: ["opd"],
  default: ["opd"],
};

