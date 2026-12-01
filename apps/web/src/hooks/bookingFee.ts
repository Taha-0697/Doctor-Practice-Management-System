export type FeeOpts = { feePkr: string; discPkr: string; promo: string };
export const INIT_FEE: FeeOpts = { feePkr: "", discPkr: "0", promo: "0" };
export const INIT_BOOK = {
  query: "",
  patientId: "",
  slot: "09:00",
  confirmOpen: false,
};
export const PROMOS = [0, 10, 20, 50, 100];

export const toFeePayload = (f: FeeOpts) => ({
  ...(f.feePkr ? { feeAmount: Number(f.feePkr) * 100 } : {}),
  discountAmount: Number(f.discPkr || 0) * 100,
  promoPercent: Number(f.promo || 0),
});
export const activeHospitalId = (hospitals: Array<Record<string, unknown>>) =>
  localStorage.getItem("dpms_hospital_id") || String(hospitals[0]?.id ?? "");

export const readBookingPatient = () => {
  const p = new URLSearchParams(window.location.search);
  return { pid: p.get("patientId") ?? "", name: p.get("patientName") ?? "" };
};

export const buildBookingBody = (
  hospitals: Array<Record<string, unknown>>,
  s: { patientId: string; slot: string },
  feeOpts: FeeOpts,
  confirmExtra: boolean,
) => ({
  hospitalId: activeHospitalId(hospitals),
  patientId: s.patientId,
  startsAt: `${new Date().toISOString().slice(0, 10)}T${s.slot}:00.000Z`,
  confirmExtra,
  ...toFeePayload(feeOpts),
});
