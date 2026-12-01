import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";

export const doctors = pgTable("doctors", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  fullName: text("full_name").notNull(),
  licenseNo: text("license_no").notNull(),
  qualifications: text("qualifications"),
  degreeInstitution: text("degree_institution"),
  residency: text("residency"),
  specialties: text("specialties"),
  contactPhone: text("contact_phone"),
  yearsExperience: integer("years_experience").default(0),
  slotDurationMins: integer("slot_duration_mins").default(15),
  acceptingAppointments: boolean("accepting_appointments")
    .notNull()
    .default(true),
  bio: text("bio"),
  photoUrl: text("photo_url"),
  letterheadUrl: text("letterhead_url"),
  rxTemplateUrl: text("rx_template_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const specializations = pgTable("specializations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
});
