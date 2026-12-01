import type { PatientAppt, PatientDoc } from "./patientActions";
export type { PatientAppt, PatientDoc };

export type PatientVisit = {
  id: string;
  diagnosis?: string | null;
  complaints?: string | null;
  notes?: string | null;
  followUpDate?: string | null;
  vitals?: Record<string, string> | null;
};

export type PatientRx = {
  id: string;
  createdAt: string;
  notes?: string | null;
  items: Array<{
    brandName?: string | null;
    genericName?: string | null;
    dose: string;
    frequency: string;
    duration: string;
    instructions?: string | null;
  }>;
};

export type PatientTimeline = {
  patient: {
    name: string;
    recordNumber: string;
    mobile: string;
    allergies?: string;
    bloodGroup?: string;
  };
  visits: PatientVisit[];
  prescriptions: PatientRx[];
  appointments: PatientAppt[];
  documents: PatientDoc[];
};
