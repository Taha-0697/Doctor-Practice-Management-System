ALTER TABLE "assistant_hospitals" ADD COLUMN "pay_type" text DEFAULT 'fixed' NOT NULL;--> statement-breakpoint
ALTER TABLE "assistant_hospitals" ADD COLUMN "pay_amount" integer DEFAULT 0 NOT NULL;