import { pgTable, uuid, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { appointments } from "./appointments";
import { patients } from "./patients";
import { users } from "./users";

export const visits = pgTable("visits", {
  id: uuid("id").defaultRandom().primaryKey(),
  appointmentId: uuid("appointment_id").references(() => appointments.id),
  admissionId: uuid("admission_id"),
  patientId: uuid("patient_id").notNull().references(() => patients.id),
  complaints: text("complaints"),
  vitals: jsonb("vitals"),
  notes: text("notes"),
  diagnosis: text("diagnosis"),
  followUpDate: text("follow_up_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const patientDocuments = pgTable("patient_documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  patientId: uuid("patient_id").notNull().references(() => patients.id),
  visitId: uuid("visit_id").references(() => visits.id),
  fileKey: text("file_key").notNull(),
  type: text("type").notNull(),
  uploadedBy: uuid("uploaded_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

