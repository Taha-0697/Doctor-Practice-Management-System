import { pgTable, uuid, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { doctors } from "./doctors";
import { users } from "./users";

export const awarenessVideos = pgTable("awareness_videos", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
  title: text("title").notNull(),
  description: text("description"),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  tags: jsonb("tags").$type<string[]>().default([]),
  status: text("status").notNull().default("draft"),
  shareDrafts: jsonb("share_drafts").$type<Record<string, boolean>>().default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id").notNull(),
  ip: text("ip").notNull().default("0.0.0.0"),
  at: timestamp("at").defaultNow().notNull(),
});

