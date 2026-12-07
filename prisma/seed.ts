import fs from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, ProductCategory } from "@prisma/client";
import { Pool } from "pg";
import { PORTFOLIO_DATA } from "../src/data/fallback-portfolio";

function loadLocalEnv() {
  if (process.env.DATABASE_URL) return;
  for (const file of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), file);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      let value = line.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }
}

loadLocalEnv();

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ??
    "postgresql://portfolio_user:portfolio_local_password@db:5432/portfolio_dev?schema=public",
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const {
    siteConfig,
    products,
    caseStudies,
    consultationPackages,
    experiences,
    educations,
  } = PORTFOLIO_DATA;

  await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: {
      brandName: siteConfig.brandName,
      heroFirstName: siteConfig.heroFirstName,
      heroLastName: siteConfig.heroLastName,
      role: siteConfig.role,
      availabilityText: siteConfig.availabilityText,
      isAvailable: siteConfig.isAvailable,
      bio: siteConfig.bio,
      metrics: siteConfig.metrics as object,
      coreStack: siteConfig.coreStack,
      domains: siteConfig.domains as object[],
      introParagraphs: siteConfig.introParagraphs as object[],
      sectionHeaders: siteConfig.sectionHeaders as object,
      consultationPageContent: siteConfig.consultationPageContent as object,
      openSourceData: siteConfig.openSourceData as object,
      technicalSkills: siteConfig.technicalSkills as object[],
      resumeSummary: siteConfig.resumeSummary as object,
      resumeNotableProjects: siteConfig.resumeNotableProjects as object[],
      resumePdfUrl: siteConfig.resumePdfUrl,
      privacyContent: siteConfig.privacyContent as object,
      termsContent: siteConfig.termsContent as object,
      navLinks: siteConfig.navLinks as object[],
      socials: siteConfig.socials as object[],
      contactEmail: siteConfig.contactEmail,
      responseTimeBadge: siteConfig.responseTimeBadge,
      collaborationTitle: siteConfig.collaborationTitle,
      collaborationDesc: siteConfig.collaborationDesc,
      floatingPillText: siteConfig.floatingPillText,
      footerCopyright: siteConfig.footerCopyright,
      footerLinks: siteConfig.footerLinks as object[],
      releaseVersion: siteConfig.releaseVersion,
      locationText: siteConfig.locationText as object,
    },
    create: {
      id: "default",
      brandName: siteConfig.brandName,
      heroFirstName: siteConfig.heroFirstName,
      heroLastName: siteConfig.heroLastName,
      role: siteConfig.role,
      availabilityText: siteConfig.availabilityText,
      isAvailable: siteConfig.isAvailable,
      bio: siteConfig.bio,
      metrics: siteConfig.metrics as object,
      coreStack: siteConfig.coreStack,
      domains: siteConfig.domains as object[],
      introParagraphs: siteConfig.introParagraphs as object[],
      sectionHeaders: siteConfig.sectionHeaders as object,
      consultationPageContent: siteConfig.consultationPageContent as object,
      openSourceData: siteConfig.openSourceData as object,
      technicalSkills: siteConfig.technicalSkills as object[],
      resumeSummary: siteConfig.resumeSummary as object,
      resumeNotableProjects: siteConfig.resumeNotableProjects as object[],
      resumePdfUrl: siteConfig.resumePdfUrl,
      privacyContent: siteConfig.privacyContent as object,
      termsContent: siteConfig.termsContent as object,
      navLinks: siteConfig.navLinks as object[],
      socials: siteConfig.socials as object[],
      contactEmail: siteConfig.contactEmail,
      responseTimeBadge: siteConfig.responseTimeBadge,
      collaborationTitle: siteConfig.collaborationTitle,
      collaborationDesc: siteConfig.collaborationDesc,
      floatingPillText: siteConfig.floatingPillText,
      footerCopyright: siteConfig.footerCopyright,
      footerLinks: siteConfig.footerLinks as object[],
      releaseVersion: siteConfig.releaseVersion,
      locationText: siteConfig.locationText as object,
    },
  });

  // Clean old product slugs no longer in seed if upgrading from v1
  const seedProductSlugs = products.map((p) => p.slug);
  await prisma.productItem.deleteMany({
    where: { slug: { notIn: seedProductSlugs } },
  });

  for (const item of products) {
    await prisma.productItem.upsert({
      where: { slug: item.slug },
      update: {
        category: item.category as ProductCategory,
        monogram: item.monogram,
        iconName: item.iconName,
        title: item.title,
        badge: item.badge ?? undefined,
        shortDesc: item.shortDesc,
        fullDesc: item.fullDesc,
        features: item.features,
        stack: item.stack,
        priceLabel: item.priceLabel ?? undefined,
        externalUrl: item.externalUrl,
        ctaLabel: item.ctaLabel ?? undefined,
        isFeatured: item.isFeatured,
        sortOrder: item.sortOrder,
        isPublished: item.isPublished,
      },
      create: {
        slug: item.slug,
        category: item.category as ProductCategory,
        monogram: item.monogram,
        iconName: item.iconName,
        title: item.title,
        badge: item.badge ?? undefined,
        shortDesc: item.shortDesc,
        fullDesc: item.fullDesc,
        features: item.features,
        stack: item.stack,
        priceLabel: item.priceLabel ?? undefined,
        externalUrl: item.externalUrl,
        ctaLabel: item.ctaLabel ?? undefined,
        isFeatured: item.isFeatured,
        sortOrder: item.sortOrder,
        isPublished: item.isPublished,
      },
    });
  }

  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: {
        clientName: cs.clientName,
        year: cs.year,
        title: cs.title,
        summary: cs.summary,
        context: cs.context,
        decisions: cs.decisions,
        execution: cs.execution,
        results: cs.results,
        metrics: cs.metrics as object[],
        stack: cs.stack,
        liveUrl: cs.liveUrl,
        sortOrder: cs.sortOrder,
        isPublished: cs.isPublished,
      },
      create: {
        slug: cs.slug,
        clientName: cs.clientName,
        year: cs.year,
        title: cs.title,
        summary: cs.summary,
        context: cs.context,
        decisions: cs.decisions,
        execution: cs.execution,
        results: cs.results,
        metrics: cs.metrics as object[],
        stack: cs.stack,
        liveUrl: cs.liveUrl,
        sortOrder: cs.sortOrder,
        isPublished: cs.isPublished,
      },
    });
  }

  const seedPkgSlugs = consultationPackages.map((p) => p.slug);
  await prisma.consultationPackage.deleteMany({
    where: { slug: { notIn: seedPkgSlugs } },
  });

  for (const pkg of consultationPackages) {
    await prisma.consultationPackage.upsert({
      where: { slug: pkg.slug },
      update: {
        title: pkg.title,
        durationLabel: pkg.durationLabel,
        sessionsLabel: pkg.sessionsLabel,
        minutes: pkg.minutes,
        priceLabel: pkg.priceLabel,
        description: pkg.description ?? undefined,
        perks: pkg.perks,
        isPopular: pkg.isPopular,
        sortOrder: pkg.sortOrder,
        isPublished: pkg.isPublished,
      },
      create: {
        slug: pkg.slug,
        title: pkg.title,
        durationLabel: pkg.durationLabel,
        sessionsLabel: pkg.sessionsLabel,
        minutes: pkg.minutes,
        priceLabel: pkg.priceLabel,
        description: pkg.description ?? undefined,
        perks: pkg.perks,
        isPopular: pkg.isPopular,
        sortOrder: pkg.sortOrder,
        isPublished: pkg.isPublished,
      },
    });
  }

  await prisma.resumeExperience.deleteMany({});
  for (const exp of experiences) {
    await prisma.resumeExperience.create({
      data: {
        role: exp.role,
        company: exp.company,
        employmentType: exp.employmentType,
        location: exp.location,
        period: exp.period,
        description: exp.description,
        techStack: exp.techStack,
        sortOrder: exp.sortOrder,
        isVisible: exp.isVisible,
      },
    });
  }

  await prisma.resumeEducation.deleteMany({});
  for (const edu of educations) {
    await prisma.resumeEducation.create({
      data: {
        degree: edu.degree,
        institution: edu.institution,
        period: edu.period,
        note: edu.note ?? undefined,
        sortOrder: edu.sortOrder,
      },
    });
  }

  const existingLeadCount = await prisma.inquiryLead.count();
  if (existingLeadCount === 0) {
    await prisma.inquiryLead.create({
      data: {
        name: "Raka Pratama",
        email: "raka@contoh-startup.id",
        company: "PT Solusi Digital Nusantara",
        topic: "1-on-1",
        packageSlug: "2-jam",
        budget: "By Request",
        message:
          "Kami ingin sesi 1-on-1 review arsitektur PostgreSQL & strategi Docker + NGINX sebelum launch kuartal ini.",
        locale: "id",
        status: "NEW",
      },
    });
  }

  console.log("Multi-page CMS seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
