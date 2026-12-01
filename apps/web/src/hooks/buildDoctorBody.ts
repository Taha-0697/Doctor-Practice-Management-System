import {
  toSignupHosp,
  type INITIAL_REG_FORM,
  type SignupHosp,
} from "@/hooks/registerDefaults";

export function buildDoctorBody(
  f: typeof INITIAL_REG_FORM,
  extra: SignupHosp[],
) {
  const hasCur =
    f.hospitalName.trim() &&
    !extra.some(
      (h) =>
        h.hospitalName.toLowerCase() === f.hospitalName.trim().toLowerCase(),
    );
  const hospitals = hasCur ? [...extra, toSignupHosp(f)] : extra;
  return {
    fullName: f.fullName,
    password: f.password,
    email: f.email || undefined,
    phone: f.phone || undefined,
    licenseNo: f.licenseNo,
    qualifications: f.qualifications || undefined,
    degreeInstitution: f.degreeInstitution || undefined,
    residency: f.residency || undefined,
    yearsExperience: Number(f.yearsExperience || 0),
    photoUrl: f.photoUrl || undefined,
    hospitals,
  };
}
