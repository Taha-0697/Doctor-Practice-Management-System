import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@dpms/config/env";
import * as schema from "./schema";

// WebSocket driver: booking needs an interactive transaction
const pool = new Pool({ connectionString: env.DATABASE_URL });
export const db = drizzle(pool, { schema });
export type Database = typeof db;
