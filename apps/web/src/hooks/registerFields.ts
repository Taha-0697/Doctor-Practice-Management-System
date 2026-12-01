export const REGISTER_FIELDS = [
  { key: "fullName", label: "Full Name", required: true },
  { key: "licenseNo", label: "License / PMDC No", required: true },
  { key: "email", label: "Email", type: "email" },
  { key: "phone", label: "Phone" },
  {
    key: "password",
    label: "Password (min 8 chars)",
    type: "password",
    required: true,
  },
] as const;
