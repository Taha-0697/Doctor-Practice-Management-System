export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "number" | "select" | "textarea" | "password";
  options?: readonly { label: string; value: string }[];
  required?: boolean;
};

export const hospitalFields: FieldConfig[] = [
  { name: "name", label: "Hospital Name", type: "text", required: true },
  { name: "address", label: "Address", type: "text", required: true },
  { name: "city", label: "City", type: "text", required: true },
  { name: "phone", label: "Contact Number", type: "text", required: true },
];

export const patientFields: FieldConfig[] = [
  { name: "name", label: "Full Name", type: "text", required: true },
  { name: "nic", label: "NIC", type: "text", required: true },
  { name: "mobile", label: "Mobile", type: "text", required: true },
  { name: "gender", label: "Gender", type: "text" },
  { name: "bloodGroup", label: "Blood Group", type: "text" },
  { name: "allergies", label: "Allergies (comma separated)", type: "textarea" },
];

