export type AppointmentSnapshot = {
  fee: number;
  hospitalShare: number;
  doctorShare: number;
  isExtra: boolean;
  currency: string;
};

export function computeEarningsTotals(
  rows: AppointmentSnapshot[],
  assistantPaymentsTotal: number
) {
  const gross = rows.reduce((sum, r) => sum + r.fee, 0);
  const hospitalTotal = rows.reduce((sum, r) => sum + r.hospitalShare, 0);
  const doctorShare = gross - hospitalTotal;
  const netIncome = doctorShare - assistantPaymentsTotal;
  const extraCount = rows.filter((r) => r.isExtra).length;
  return {
    totalAppointments: rows.length,
    extraCount,
    gross,
    hospitalTotal,
    doctorShare,
    assistantCost: assistantPaymentsTotal,
    netIncome,
  };
}

