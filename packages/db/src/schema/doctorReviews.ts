import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core";
import { doctors } from "./doctors";

export const doctorReviews = pgTable("doctor_reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  doctorId: uuid("doctor_id")
    .notNull()
    .references(() => doctors.id),
  authorName: text("author_name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
