import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_excos_group" AS ENUM('editorial', 'executives', 'advisers', 'student-affairs');
  ALTER TABLE "excos" ALTER COLUMN "session" DROP NOT NULL;
  ALTER TABLE "excos" ADD COLUMN "group" "enum_excos_group" DEFAULT 'editorial' NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "excos" ALTER COLUMN "session" SET NOT NULL;
  ALTER TABLE "excos" DROP COLUMN "group";
  DROP TYPE "public"."enum_excos_group";`)
}
