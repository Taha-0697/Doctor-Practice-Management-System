import { resolveHospitalSplit } from "./apptTerms";

export async function buildApptPatch(
  cur: { hospitalId: string; fee: number },
  i: {
    startsAt?: string;
    status?: string;
    feeAmount?: number;
    discountAmount?: number;
  },
) {
  const hasFee = i.feeAmount !== undefined || i.discountAmount !== undefined;
  const split = hasFee
    ? await resolveHospitalSplit(
        cur.hospitalId,
        i.discountAmount ?? 0,
        i.feeAmount ?? cur.fee,
      )
    : {};
  return {
    ...(i.startsAt ? { startsAt: new Date(i.startsAt) } : {}),
    ...(i.status ? { status: i.status } : {}),
    ...split,
    updatedAt: new Date(),
  };
}
