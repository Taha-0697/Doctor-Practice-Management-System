import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { doctors } from "./doctors";
import { hospitals } from "./hospitals";

export const assistants = pgTable("assistants", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  doctorId: uuid("doctor_id")
    .notNull()
    .references(() => doctors.id),
  name: text("name").notNull(),
  payType: text("pay_type").notNull(),
  payAmount: integer("pay_amount").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const assistantHospitals = pgTable("assistant_hospitals", {
  id: uuid("id").defaultRandom().primaryKey(),
  assistantId: uuid("assistant_id")
    .notNull()
    .references(() => assistants.id),
  hospitalId: uuid("hospital_id")
    .notNull()
    .references(() => hospitals.id),
  payType: text("pay_type").notNull().default("fixed"),
  payAmount: integer("pay_amount").notNull().default(0),
});

export const assistantPayments = pgTable("assistant_payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  assistantId: uuid("assistant_id")
    .notNull()
    .references(() => assistants.id),
  amount: integer("amount").notNull(),
  currency: text("currency").notNull().default("PKR"),
  period: text("period").notNull(),
  paidOn: timestamp("paid_on").defaultNow().notNull(),
});
