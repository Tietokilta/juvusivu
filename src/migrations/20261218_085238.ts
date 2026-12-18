import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "users" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
  CREATE INDEX "events_locales_parent_id_idx" ON "events_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_members_locales_parent_id_idx" ON "committee_members_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_body_locales_parent_id_idx" ON "pages_body_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "links_locales_parent_id_idx" ON "links_locales" USING btree ("_parent_id");
  CREATE INDEX "main_page_locales_parent_id_idx" ON "main_page_locales" USING btree ("_parent_id");
  CREATE INDEX "m0config_locales_parent_id_idx" ON "m0config_locales" USING btree ("_parent_id");
  CREATE INDEX "infoscreen_locales_parent_id_idx" ON "infoscreen_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "events_locales_parent_id_idx";
  DROP INDEX "committee_members_locales_parent_id_idx";
  DROP INDEX "pages_body_locales_parent_id_idx";
  DROP INDEX "pages_locales_parent_id_idx";
  DROP INDEX "links_locales_parent_id_idx";
  DROP INDEX "main_page_locales_parent_id_idx";
  DROP INDEX "m0config_locales_parent_id_idx";
  DROP INDEX "infoscreen_locales_parent_id_idx";
  ALTER TABLE "media" DROP COLUMN "_objectkey";
  ALTER TABLE "users" DROP COLUMN "reset_password_requested_at";`)
}
