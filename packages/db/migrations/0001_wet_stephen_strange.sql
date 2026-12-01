CREATE TABLE "hospital_directory" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"type" text DEFAULT 'Hospital' NOT NULL,
	"area" text DEFAULT 'Karachi' NOT NULL,
	"city" text DEFAULT 'Karachi' NOT NULL,
	"address" text NOT NULL,
	"phone" text DEFAULT '' NOT NULL,
	"added_by_user_id" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "hospital_directory_name_unique" UNIQUE("name")
);
