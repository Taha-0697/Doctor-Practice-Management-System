import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";

export const hospitalDirectory = pgTable("hospital_directory", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  type: text("type").notNull().default("Hospital"),
  area: text("area").notNull().default("Karachi"),
  city: text("city").notNull().default("Karachi"),
  address: text("address").notNull(),
  phone: text("phone").notNull().default(""),
  addedByUserId: uuid("added_by_user_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
