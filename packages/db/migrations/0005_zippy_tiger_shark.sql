ALTER TABLE "doctors" ADD COLUMN "specialties" text;--> statement-breakpoint
ALTER TABLE "doctors" ADD COLUMN "contact_phone" text;--> statement-breakpoint
ALTER TABLE "doctors" ADD COLUMN "slot_duration_mins" integer DEFAULT 15;--> statement-breakpoint
ALTER TABLE "doctors" ADD COLUMN "accepting_appointments" boolean DEFAULT true NOT NULL;