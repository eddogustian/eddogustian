-- AlterTable
ALTER TABLE "SiteConfig" ALTER COLUMN "locationText" TYPE JSONB USING jsonb_build_object('id', 'Kota Bekasi', 'en', 'Bekasi City');
