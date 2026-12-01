import { pgTable, uuid, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { doctors } from "./doctors";

export const hospitals = pgTable("hospitals", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
  ownerUserId: uuid("owner_user_id"),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull().default("PK"),
  phone: text("phone").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const hospitalTimings = pgTable("hospital_timings", {
  id: uuid("id").defaultRandom().primaryKey(),
  hospitalId: uuid("hospital_id").notNull().references(() => hospitals.id),
  weekday: integer("weekday").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
});

export const hospitalTerms = pgTable("hospital_terms", {
  id: uuid("id").defaultRandom().primaryKey(),
  hospitalId: uuid("hospital_id").notNull().references(() => hospitals.id),
  fee: integer("fee").notNull(),
  currency: text("currency").notNull().default("PKR"),
  splitType: text("split_type").notNull(),
  splitValue: integer("split_value").notNull(),
  dailyMax: integer("daily_max").notNull().default(20),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const hospitalCareAreas = pgTable("hospital_care_areas", {
  id: uuid("id").defaultRandom().primaryKey(),
  hospitalId: uuid("hospital_id").notNull().references(() => hospitals.id),
  area: text("area").notNull(),
});

