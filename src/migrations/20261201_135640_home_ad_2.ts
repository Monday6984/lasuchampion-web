import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_site_settings_ads_placement" ADD VALUE 'home-2' BEFORE 'article';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_ads" ALTER COLUMN "placement" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_ads_placement";
  CREATE TYPE "public"."enum_site_settings_ads_placement" AS ENUM('home', 'article', 'sidebar');
  ALTER TABLE "site_settings_ads" ALTER COLUMN "placement" SET DATA TYPE "public"."enum_site_settings_ads_placement" USING "placement"::"public"."enum_site_settings_ads_placement";`)
}
