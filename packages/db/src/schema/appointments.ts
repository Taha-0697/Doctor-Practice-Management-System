import { pgTable, uuid, text, integer, boolean, timestamp, index } from "drizzle-orm/pg-core";
import { doctors } from "./doctors";
import { hospitals } from "./hospitals";
import { patients } from "./patients";
import { users } from "./users";

export const appointments = pgTable(
  "appointments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    doctorId: uuid("doctor_id").notNull().references(() => doctors.id),
    hospitalId: uuid("hospital_id").notNull().references(() => hospitals.id),
    patientId: uuid("patient_id").notNull().references(() => patients.id),
    bookedBy: uuid("booked_by").notNull().references(() => users.id),
    startsAt: timestamp("starts_at").notNull(),
    status: text("status").notNull().default("scheduled"),
    isExtra: boolean("is_extra").notNull().default(false),
    queueNo: integer("queue_no").notNull().default(1),
    currency: text("currency").notNull().default("PKR"),
    fee: integer("fee").notNull(),
    hospitalShare: integer("hospital_share").notNull(),
    doctorShare: integer("doctor_share").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("appt_hosp_starts_idx").on(t.hospitalId, t.startsAt)]
);

