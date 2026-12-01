import { config } from "dotenv";
import { sql } from "drizzle-orm";

config({ path: "../../.env.local" });
config({ path: "../../.env" });

const RULES: Array<[string, string[]]> = [
  ["specializations", ["name"]],
  ["medicine_sources", ["name"]],
  ["medicines", ["brand_name", "generic_name", "strength"]],
  ["hospital_directory", ["name"]],
  ["users", ["email", "phone"]],
  ["doctors", ["user_id"]],
  ["doctor_specializations", ["doctor_id", "specialization_id"]],
  ["doctor_socials", ["doctor_id", "platform"]],
  ["hospitals", ["doctor_id", "name"]],
  ["hospital_timings", ["hospital_id", "weekday", "start_time", "end_time"]],
  ["hospital_terms", ["hospital_id"]],
  ["hospital_care_areas", ["hospital_id", "area"]],
  ["assistants", ["user_id"]],
  ["assistant_hospitals", ["assistant_id", "hospital_id"]],
  ["patients", ["doctor_id", "nic", "mobile"]],
  ["appointments", ["doctor_id", "hospital_id", "patient_id", "starts_at"]],
  ["visits", ["appointment_id"]],
  ["prescriptions", ["visit_id"]],
  ["prescription_templates", ["doctor_id", "name"]],
  ["awareness_videos", ["doctor_id", "title"]],
];

export async function deduplicateAll() {
  const { db } = await import("./index");
  for (const [table, cols] of RULES) {
    const cond = cols
      .map((c) => `a.${c} IS NOT DISTINCT FROM b.${c}`)
      .join(" AND ");
    const q = `DELETE FROM ${table} a USING ${table} b WHERE a.ctid > b.ctid AND ${cond}`;
    const res = await db.execute(sql.raw(q));
    console.log(`Checked ${table}: removed ${res.rowCount ?? 0} duplicates`);
  }
}

if (require.main === module) deduplicateAll().then(() => process.exit(0));
