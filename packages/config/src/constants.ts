export const DEFAULT_CURRENCY = "PKR";
export const CURRENCY_SYMBOL: Record<string, string> = { PKR: "Rs" };
export const ROLES = ["doctor", "assistant", "admin"] as const;
export type Role = (typeof ROLES)[number];
export const APPOINTMENT_STATUSES = [
  "scheduled",
  "checked-in",
  "completed",
  "cancelled",
  "no-show",
] as const;
export const CARE_AREAS = [
  "opd",
  "admission",
  "icu",
  "nicu",
  "emergency",
] as const;
export type CareArea = (typeof CARE_AREAS)[number];
export const SPLIT_TYPES = [
  "percentage",
  "fixed",
  "monthly",
  "annual",
  "lumpsum",
] as const;
export const PAY_TYPES = ["fixed", "per_appointment", "both"] as const;
export const SOCIAL_PLATFORMS = ["youtube", "facebook", "instagram"] as const;
export const VIDEO_STATUSES = ["draft", "public"] as const;
