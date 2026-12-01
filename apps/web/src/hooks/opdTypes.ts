export type OpdAppt = {
  id: string;
  patientId: string;
  patientName: string | null;
  recordNumber: string | null;
  mobile: string | null;
  queueNo: number;
  status: string;
};

export type SoapForm = {
  complaints: string;
  bp: string;
  temp: string;
  pulse: string;
  weight: string;
  diagnosis: string;
  notes: string;
  followUpDate: string;
};

export const EMPTY_SOAP: SoapForm = {
  complaints: "",
  bp: "",
  temp: "",
  pulse: "",
  weight: "",
  diagnosis: "",
  notes: "",
  followUpDate: "",
};
