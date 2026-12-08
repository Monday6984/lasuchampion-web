import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts_rels" ADD COLUMN "sections_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "sections_id" integer;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_sections_fk" FOREIGN KEY ("sections_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_sections_fk" FOREIGN KEY ("sections_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_rels_sections_id_idx" ON "posts_rels" USING btree ("sections_id");
  CREATE INDEX "_posts_v_rels_sections_id_idx" ON "_posts_v_rels" USING btree ("sections_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_sections_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_sections_fk";
  
  DROP INDEX "posts_rels_sections_id_idx";
  DROP INDEX "_posts_v_rels_sections_id_idx";
  ALTER TABLE "posts_rels" DROP COLUMN "sections_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "sections_id";`)
}
