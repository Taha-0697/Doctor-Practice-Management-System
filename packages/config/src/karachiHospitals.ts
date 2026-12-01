import karachiHospitals from "./karachi-hospitals.json";

export type DirectoryHospitalSeed = {
  name: string;
  type: string;
  area: string;
  address: string;
  phone: string;
};

export const KARACHI_HOSPITALS: DirectoryHospitalSeed[] = karachiHospitals;
