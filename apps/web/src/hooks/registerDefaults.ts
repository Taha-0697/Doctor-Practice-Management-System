import INITIAL_REG_FORM from "@/hooks/registerFormInit.json";

export { INITIAL_REG_FORM };
export type SignupHosp = {
  hospitalName: string;
  hospitalArea?: string;
  hospitalAddress?: string;
  hospitalPhone?: string;
  fee: number;
  dailyMax: number;
  startTime: string;
  endTime: string;
};

export function toSignupHosp(f: typeof INITIAL_REG_FORM): SignupHosp {
  return {
    hospitalName: f.hospitalName.trim(),
    hospitalArea: f.hospitalArea || undefined,
    hospitalAddress: f.hospitalAddress || undefined,
    hospitalPhone: f.hospitalPhone || undefined,
    fee: Number(f.fee || 1500) * 100,
    dailyMax: Number(f.dailyMax || 20),
    startTime: f.startTime,
    endTime: f.endTime,
  };
}
