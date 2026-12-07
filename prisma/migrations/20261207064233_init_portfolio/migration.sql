-- CreateEnum
CREATE TYPE "ProductCategory" AS ENUM ('SERVICE', 'AI_COURSE', 'CODING_COURSE', 'TEMPLATE');

-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'CLOSED');

-- CreateTable
CREATE TABLE "SiteConfig" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "brandName" TEXT NOT NULL,
    "heroFirstName" TEXT NOT NULL,
    "heroLastName" TEXT NOT NULL,
    "role" JSONB NOT NULL,
    "availabilityText" JSONB NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "bio" JSONB NOT NULL,
    "metrics" JSONB NOT NULL,
    "coreStack" JSONB NOT NULL,
    "domains" JSONB NOT NULL,
    "introParagraphs" JSONB NOT NULL,
    "sectionHeaders" JSONB NOT NULL,
    "trainingData" JSONB NOT NULL,
    "openSourceData" JSONB NOT NULL,
    "navLinks" JSONB NOT NULL,
    "socials" JSONB NOT NULL,
    "contactEmail" TEXT NOT NULL,
    "responseTimeBadge" JSONB NOT NULL,
    "collaborationTitle" JSONB NOT NULL,
    "collaborationDesc" JSONB NOT NULL,
    "floatingPillText" JSONB NOT NULL,
    "footerCopyright" TEXT NOT NULL,
    "footerLinks" JSONB NOT NULL,
    "releaseVersion" TEXT NOT NULL,
    "locationText" TEXT NOT NULL,
    "resumeUrl" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductItem" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" "ProductCategory" NOT NULL,
    "monogram" TEXT NOT NULL,
    "iconName" TEXT,
    "title" JSONB NOT NULL,
    "badge" JSONB,
    "shortDesc" JSONB NOT NULL,
    "fullDesc" JSONB NOT NULL,
    "features" JSONB NOT NULL,
    "stack" TEXT[],
    "priceLabel" JSONB,
    "externalUrl" TEXT,
    "ctaLabel" JSONB,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CaseStudy" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "clientName" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "summary" JSONB NOT NULL,
    "context" JSONB NOT NULL,
    "decisions" JSONB NOT NULL,
    "execution" JSONB NOT NULL,
    "results" JSONB NOT NULL,
    "metrics" JSONB NOT NULL,
    "stack" TEXT[],
    "liveUrl" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CaseStudy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsultationPackage" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "durationLabel" JSONB NOT NULL,
    "sessionsLabel" JSONB NOT NULL,
    "minutes" INTEGER NOT NULL,
    "priceLabel" JSONB NOT NULL,
    "description" JSONB,
    "isPopular" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConsultationPackage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InquiryLead" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "topic" TEXT NOT NULL,
    "packageSlug" TEXT,
    "budget" TEXT,
    "message" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'id',
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "adminNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InquiryLead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductItem_slug_key" ON "ProductItem"("slug");

-- CreateIndex
CREATE INDEX "ProductItem_category_sortOrder_idx" ON "ProductItem"("category", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "CaseStudy_slug_key" ON "CaseStudy"("slug");

-- CreateIndex
CREATE INDEX "CaseStudy_sortOrder_idx" ON "CaseStudy"("sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "ConsultationPackage_slug_key" ON "ConsultationPackage"("slug");

-- CreateIndex
CREATE INDEX "ConsultationPackage_sortOrder_idx" ON "ConsultationPackage"("sortOrder");

-- CreateIndex
CREATE INDEX "InquiryLead_status_createdAt_idx" ON "InquiryLead"("status", "createdAt");
