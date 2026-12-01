import { config } from "dotenv";
import { sql } from "drizzle-orm";
import rules from "./dedupeRules.json";

config({ path: "../../.env.local" });
config({ path: "../../.env" });

export async function deduplicateAll() {
  const { db } = await import("./index");
  for (const [table, exprs] of rules as Array<[string, string[]]>) {
    const cond = exprs
      .map(
        (e) =>
          `${e.replaceAll("{a}", "a")} IS NOT DISTINCT FROM ${e.replaceAll("{a}", "b")}`,
      )
      .join(" AND ");
    const q = `DELETE FROM ${table} a USING ${table} b WHERE a.ctid > b.ctid AND ${cond}`;
    const res = await db
      .execute(sql.raw(q))
      .catch((e) => ({ rowCount: 0, err: String(e) }));
    console.log(`Checked ${table}: removed ${res.rowCount ?? 0} duplicates`);
  }
}

if (require.main === module) deduplicateAll().then(() => process.exit(0));
