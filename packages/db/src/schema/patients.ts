import { pgTable, uuid, text, timestamp, index } from "drizzle-orm/pg-core";
import { doctors } from "./doctors";

export const patients = pgTable(
  "patients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
    userId: uuid("user_id"),
    recordNumber: text("record_number").notNull(),
    name: text("name").notNull(),
    nic: text("nic").notNull(),
    mobile: text("mobile").notNull(),
    dob: text("dob"),
    gender: text("gender"),
    emergencyContact: text("emergency_contact"),
    bloodGroup: text("blood_group"),
    allergies: text("allergies"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    index("patients_doc_name_idx").on(t.doctorId, t.name),
    index("patients_doc_nic_idx").on(t.doctorId, t.nic),
    index("patients_doc_mobile_idx").on(t.doctorId, t.mobile),
  ]
);

