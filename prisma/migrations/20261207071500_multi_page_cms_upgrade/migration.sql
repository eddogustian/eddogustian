-- AlterEnum
BEGIN;
CREATE TYPE "ProductCategory_new" AS ENUM ('SERVICE', 'SAAS', 'TEMPLATE', 'OPEN_SOURCE');
ALTER TABLE "ProductItem" ALTER COLUMN "category" TYPE "ProductCategory_new" USING ("category"::text::"ProductCategory_new");
ALTER TYPE "ProductCategory" RENAME TO "ProductCategory_old";
ALTER TYPE "ProductCategory_new" RENAME TO "ProductCategory";
DROP TYPE "public"."ProductCategory_old";
COMMIT;

-- AlterTable
ALTER TABLE "ConsultationPackage" ADD COLUMN     "perks" JSONB NOT NULL,
ADD COLUMN     "title" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "ProductItem" ADD COLUMN     "isFeatured" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "SiteConfig" DROP COLUMN "resumeUrl",
DROP COLUMN "trainingData",
ADD COLUMN     "consultationPageContent" JSONB NOT NULL,
ADD COLUMN     "privacyContent" JSONB NOT NULL,
ADD COLUMN     "resumeNotableProjects" JSONB NOT NULL,
ADD COLUMN     "resumePdfUrl" TEXT NOT NULL DEFAULT '/Eddo''sCV.pdf',
ADD COLUMN     "resumeSummary" JSONB NOT NULL,
ADD COLUMN     "technicalSkills" JSONB NOT NULL,
ADD COLUMN     "termsContent" JSONB NOT NULL;

-- CreateTable
CREATE TABLE "ResumeExperience" (
    "id" TEXT NOT NULL,
    "role" JSONB NOT NULL,
    "company" TEXT NOT NULL,
    "employmentType" JSONB NOT NULL,
    "location" TEXT NOT NULL,
    "period" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "techStack" TEXT[],
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResumeExperience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResumeEducation" (
    "id" TEXT NOT NULL,
    "degree" JSONB NOT NULL,
    "institution" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "note" JSONB,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResumeEducation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ResumeExperience_sortOrder_idx" ON "ResumeExperience"("sortOrder");

-- CreateIndex
CREATE INDEX "ResumeEducation_sortOrder_idx" ON "ResumeEducation"("sortOrder");

