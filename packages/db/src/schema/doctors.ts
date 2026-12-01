import { pgTable, uuid, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const doctors = pgTable("doctors", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  fullName: text("full_name").notNull(),
  licenseNo: text("license_no").notNull(),
  qualifications: text("qualifications"),
  degreeInstitution: text("degree_institution"),
  residency: text("residency"),
  yearsExperience: integer("years_experience").default(0),
  bio: text("bio"),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const specializations = pgTable("specializations", { id: uuid("id").defaultRandom().primaryKey(), name: text("name").notNull().unique() });
export const doctorSpecializations = pgTable("doctor_specializations", { id: uuid("id").defaultRandom().primaryKey(), doctorId: uuid("doctor_id").notNull().references(() => doctors.id), specializationId: uuid("specialization_id").notNull().references(() => specializations.id), isPrimary: boolean("is_primary").notNull().default(false) });
export const doctorSocials = pgTable("doctor_socials", { id: uuid("id").defaultRandom().primaryKey(), doctorId: uuid("doctor_id").notNull().references(() => doctors.id), platform: text("platform").notNull(), url: text("url").notNull() });
