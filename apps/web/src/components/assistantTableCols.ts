type Hosp = { hospitalName: string | null; payType: string; payAmount: number };
export type AsstRow = Record<string, unknown> & {
  id: string;
  name: string;
  payType: string;
  isActive: boolean;
  hospitals?: Hosp[];
};

export const ASST_COLS = [
  { key: "name" as const, label: "Name" },
  { key: "payType" as const, label: "Default Type" },
  { key: "hospitalPay" as const, label: "Hospital Salaries" },
  { key: "isActive" as const, label: "Active" },
];

export function mapAssistantRows(rows: AsstRow[]) {
  return rows.map((r) => ({
    ...r,
    hospitalPay:
      (r.hospitals ?? [])
        .map(
          (h) =>
            `${h.hospitalName ?? "Hospital"}: Rs ${h.payAmount / 100} (${h.payType})`,
        )
        .join(" | ") || "-",
  }));
}
