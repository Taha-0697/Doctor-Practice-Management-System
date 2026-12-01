import { pgTable, uuid, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { visits } from "./visits";
import { patients } from "./patients";
import { doctors } from "./doctors";
import { medicines } from "./medicines";

export const prescriptions = pgTable("prescriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  visitId: uuid("visit_id").notNull().references(() => visits.id),
  patientId: uuid("patient_id").notNull().references(() => patients.id),
  doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const prescriptionItems = pgTable("prescription_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  prescriptionId: uuid("prescription_id").notNull().references(() => prescriptions.id),
  medicineId: uuid("medicine_id").notNull().references(() => medicines.id),
  dose: text("dose").notNull(),
  frequency: text("frequency").notNull(),
  duration: text("duration").notNull(),
  instructions: text("instructions"),
});

export const prescriptionTemplates = pgTable("prescription_templates", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
  name: text("name").notNull(),
  items: jsonb("items").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

