import { theme } from "./theme";

export const btnPrimary = {
  backgroundColor: theme.primary,
  borderRadius: 12,
  paddingVertical: 14,
  alignItems: "center" as const,
};

export const pageStyle = {
  flex: 1,
  padding: 20,
  gap: 14,
  backgroundColor: theme.bg,
};
export const rowBetween = {
  flexDirection: "row" as const,
  justifyContent: "space-between" as const,
  alignItems: "center" as const,
};
export const labelStyle = {
  fontSize: 12,
  color: theme.muted,
  fontWeight: "600" as const,
};
export const valueStyle = {
  fontSize: 26,
  fontWeight: "700" as const,
  color: theme.text,
};
export const pillBtn = {
  backgroundColor: "#ccfbf1",
  borderRadius: 10,
  paddingHorizontal: 12,
  paddingVertical: 8,
};
