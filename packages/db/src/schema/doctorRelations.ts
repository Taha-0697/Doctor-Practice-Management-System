import { pgTable, uuid, text, boolean } from "drizzle-orm/pg-core";
import { doctors, specializations } from "./doctors";

export const doctorSpecializations = pgTable("doctor_specializations", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id")
    .notNull()
    .references(() => doctors.id),
  specializationId: uuid("specialization_id")
    .notNull()
    .references(() => specializations.id),
  isPrimary: boolean("is_primary").notNull().default(false),
});

export const doctorSocials = pgTable("doctor_socials", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id")
    .notNull()
    .references(() => doctors.id),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
});
