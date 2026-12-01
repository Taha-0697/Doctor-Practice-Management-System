import { config } from "dotenv";
import { z } from "zod";

config({ path: "../../.env.local" });
config({ path: "../../.env" });
config({ path: ".env.local" });
config();

const schema = z.object({
  DATABASE_URL: z.string().url(),
  DATABASE_URL_UNPOOLED: z.string().url().optional(),
  AUTH_SECRET: z.string().min(16),
  DEFAULT_CURRENCY: z.string().length(3).default("PKR"),
  DEFAULT_LOCALE: z.string().default("en"),
});

// Fails at startup with a clear message if a variable is missing
export const env = schema.parse(process.env);
