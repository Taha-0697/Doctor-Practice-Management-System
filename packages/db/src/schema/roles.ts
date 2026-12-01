import { pgTable, uuid, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const appRoles = pgTable("app_roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  isSystem: boolean("is_system").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

