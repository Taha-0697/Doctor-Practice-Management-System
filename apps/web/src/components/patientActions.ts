import { apiFetch } from "@dpms/api-client";

export type PatientAppt = {
  id: string;
  startsAt: string;
  queueNo: number;
  status: string;
};
export type PatientDoc = {
  id: string;
  fileKey: string;
  url?: string | null;
  type: string;
  createdAt: string;
};

export const fmtVitals = (v: Record<string, string>) =>
  `BP: ${v.bp || "-"} | Temp: ${v.temp || "-"} | Pulse: ${v.pulse || "-"} | Wt: ${v.weight || "-"}`;

export const fmtAppts = (
  appts: Array<{ queueNo: number; startsAt: string; status: string }>,
) =>
  appts
    .map(
      (a) => `#${a.queueNo} (${String(a.startsAt).slice(0, 10)}, ${a.status})`,
    )
    .join(" | ");

export const uploadDoc = (pid: string, f: File, onDone: () => void) => {
  const r = new FileReader();
  r.onload = async () => {
    await apiFetch(`/api/patients/${pid}/documents`, {
      method: "POST",
      body: JSON.stringify({
        fileKey: String(r.result ?? f.name),
        type: f.name,
      }),
    });
    onDone();
  };
  r.readAsDataURL(f);
};
