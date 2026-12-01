export type SplitInput = {
  fee: number;
  splitType: "percentage" | "fixed" | "monthly" | "annual" | "lumpsum";
  splitValue: number;
  discountAmount?: number;
};

export function calculateSplit(input: SplitInput) {
  const effectiveFee = Math.max(0, input.fee - (input.discountAmount ?? 0));
  const rawHospitalShare =
    input.splitType === "percentage"
      ? Math.round((effectiveFee * input.splitValue) / 100)
      : input.splitType === "fixed"
        ? input.splitValue
        : 0;
  const hospitalShare = Math.min(effectiveFee, Math.max(0, rawHospitalShare));
  const doctorShare = effectiveFee - hospitalShare;
  return { fee: effectiveFee, hospitalShare, doctorShare };
}
