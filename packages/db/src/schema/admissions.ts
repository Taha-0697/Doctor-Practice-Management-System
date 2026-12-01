import { pgTable, uuid, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { patients } from "./patients";
import { hospitals } from "./hospitals";
import { users } from "./users";

export const admissions = pgTable("admissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  patientId: uuid("patient_id").notNull().references(() => patients.id),
  hospitalId: uuid("hospital_id").notNull().references(() => hospitals.id),
  area: text("area").notNull(),
  bed: text("bed"),
  triageLevel: text("triage_level"),
  diagnosis: text("diagnosis"),
  status: text("status").notNull().default("admitted"),
  admittedAt: timestamp("admitted_at").defaultNow().notNull(),
  dischargedAt: timestamp("discharged_at"),
});

export const progressNotes = pgTable("progress_notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  admissionId: uuid("admission_id").notNull().references(() => admissions.id),
  note: text("note").notNull(),
  vitals: jsonb("vitals"),
  writtenBy: uuid("written_by").notNull().references(() => users.id),
  at: timestamp("at").defaultNow().notNull(),
});

