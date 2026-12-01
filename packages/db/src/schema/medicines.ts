import { pgTable, uuid, text, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";

export const medicineSources = pgTable("medicine_sources", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  format: text("format").notNull(),
  fieldMapping: jsonb("field_mapping").notNull(),
  permissionStatus: text("permission_status").notNull(),
  licenceNote: text("licence_note"),
  version: text("version").notNull(),
  isEnabled: boolean("is_enabled").notNull().default(false),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const medicines = pgTable("medicines", {
  id: uuid("id").defaultRandom().primaryKey(),
  brandName: text("brand_name").notNull(),
  genericName: text("generic_name").notNull(),
  formula: text("formula").notNull(),
  strength: text("strength"),
  form: text("form"),
  manufacturer: text("manufacturer"),
  registrationNo: text("registration_no"),
  sourceId: uuid("source_id").references(() => medicineSources.id),
  verified: boolean("verified").notNull().default(false),
  isEssential: boolean("is_essential").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

