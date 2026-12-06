import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_reporter_applications_status" AS ENUM('new', 'approved', 'declined');
  CREATE TABLE "reporter_applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_reporter_applications_status" DEFAULT 'new' NOT NULL,
  	"account_id" integer,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"faculty" varchar,
  	"department" varchar,
  	"level" varchar,
  	"interests" varchar,
  	"why" varchar NOT NULL,
  	"samples" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "site_settings" ALTER COLUMN "partner_intro" SET DEFAULT 'LASU Champion reaches students, staff, alumni and the community around Lagos State University: on the website, in the magazine and on LASU Champion TV.';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "reporter_applications_id" integer;
  ALTER TABLE "reporter_applications" ADD CONSTRAINT "reporter_applications_account_id_users_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "reporter_applications_account_idx" ON "reporter_applications" USING btree ("account_id");
  CREATE INDEX "reporter_applications_updated_at_idx" ON "reporter_applications" USING btree ("updated_at");
  CREATE INDEX "reporter_applications_created_at_idx" ON "reporter_applications" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reporter_applications_fk" FOREIGN KEY ("reporter_applications_id") REFERENCES "public"."reporter_applications"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_reporter_applications_id_idx" ON "payload_locked_documents_rels" USING btree ("reporter_applications_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "reporter_applications" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "reporter_applications" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_reporter_applications_fk";
  
  DROP INDEX "payload_locked_documents_rels_reporter_applications_id_idx";
  ALTER TABLE "site_settings" ALTER COLUMN "partner_intro" SET DEFAULT 'LASU Champion reaches students, staff, alumni and the community around Lagos State University: on the website, in the magazine and on Champion TV.';
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "reporter_applications_id";
  DROP TYPE "public"."enum_reporter_applications_status";`)
}
