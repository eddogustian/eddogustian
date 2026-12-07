import { unstable_cache } from "next/cache";
import { PORTFOLIO_DATA } from "@/data/fallback-portfolio";
import { prisma } from "@/lib/prisma";
import type {
  BentoMetric,
  CaseStudyData,
  CaseStudyMetric,
  ConsultationPackageData,
  ConsultationPageContent,
  DynamicPortfolioPayload,
  FooterLinkItem,
  HomeSectionHeadersMap,
  InquiryLeadData,
  LegalDocumentContent,
  Locale,
  LocalizedList,
  LocalizedText,
  NavLinkItem,
  NotableProjectItem,
  OpenSourceData,
  ProductCategoryType,
  ProductItemData,
  ResumeEducationData,
  ResumeExperienceData,
  SiteConfigData,
  SocialLinkItem,
  TechnicalSkillGroup,
} from "@/types/portfolio";

export function pickLocale(
  value: LocalizedText | null | undefined,
  locale: Locale,
  fallback = ""
): string {
  if (!value) return fallback;
  return value[locale] || value.id || value.en || fallback;
}

export function pickLocaleList(
  value: LocalizedList | null | undefined,
  locale: Locale
): string[] {
  if (!value) return [];
  return value[locale] ?? value.id ?? value.en ?? [];
}

function mapSiteConfig(
  row: Awaited<ReturnType<typeof prisma.siteConfig.findUnique>>
): SiteConfigData {
  if (!row) return PORTFOLIO_DATA.siteConfig;
  const fb = PORTFOLIO_DATA.siteConfig;

  return {
    id: row.id,
    brandName: row.brandName || fb.brandName,
    heroFirstName: row.heroFirstName || fb.heroFirstName,
    heroLastName: row.heroLastName || fb.heroLastName,
    role: (row.role as LocalizedText) ?? fb.role,
    availabilityText:
      (row.availabilityText as LocalizedText) ?? fb.availabilityText,
    isAvailable: row.isAvailable,
    bio: (row.bio as LocalizedText) ?? fb.bio,
    metrics: (row.metrics as unknown as BentoMetric[]) ?? fb.metrics,
    coreStack: (row.coreStack as unknown as string[]) ?? fb.coreStack,
    domains: (row.domains as unknown as LocalizedText[]) ?? fb.domains,
    introParagraphs:
      (row.introParagraphs as unknown as LocalizedText[]) ?? fb.introParagraphs,
    sectionHeaders:
      (row.sectionHeaders as unknown as HomeSectionHeadersMap) ??
      fb.sectionHeaders,
    consultationPageContent:
      (row.consultationPageContent as unknown as ConsultationPageContent) ??
      fb.consultationPageContent,
    openSourceData:
      (row.openSourceData as unknown as OpenSourceData) ?? fb.openSourceData,
    technicalSkills:
      (row.technicalSkills as unknown as TechnicalSkillGroup[]) ??
      fb.technicalSkills,
    resumeSummary:
      (row.resumeSummary as unknown as LocalizedText) ?? fb.resumeSummary,
    resumeNotableProjects:
      (row.resumeNotableProjects as unknown as NotableProjectItem[]) ??
      fb.resumeNotableProjects,
    resumePdfUrl: row.resumePdfUrl || fb.resumePdfUrl,
    privacyContent:
      (row.privacyContent as unknown as LegalDocumentContent) ??
      fb.privacyContent,
    termsContent:
      (row.termsContent as unknown as LegalDocumentContent) ?? fb.termsContent,
    navLinks: (row.navLinks as unknown as NavLinkItem[]) ?? fb.navLinks,
    socials: (row.socials as unknown as SocialLinkItem[]) ?? fb.socials,
    contactEmail: row.contactEmail || fb.contactEmail,
    responseTimeBadge:
      (row.responseTimeBadge as LocalizedText) ?? fb.responseTimeBadge,
    collaborationTitle:
      (row.collaborationTitle as LocalizedText) ?? fb.collaborationTitle,
    collaborationDesc:
      (row.collaborationDesc as LocalizedText) ?? fb.collaborationDesc,
    floatingPillText:
      (row.floatingPillText as LocalizedText) ?? fb.floatingPillText,
    footerCopyright: row.footerCopyright || fb.footerCopyright,
    footerLinks:
      (row.footerLinks as unknown as FooterLinkItem[]) ?? fb.footerLinks,
    releaseVersion: row.releaseVersion || fb.releaseVersion,
    locationText:
      typeof row.locationText === "string"
        ? fb.locationText
        : ((row.locationText as LocalizedText) ?? fb.locationText),
  };
}

async function fetchPortfolioFromDatabase(
  includeUnpublished: boolean
): Promise<DynamicPortfolioPayload> {
  try {
    const [
      configRow,
      productRows,
      caseStudyRows,
      packageRows,
      experienceRows,
      educationRows,
    ] = await Promise.all([
      prisma.siteConfig.findUnique({ where: { id: "default" } }),
      prisma.productItem.findMany({
        where: includeUnpublished ? undefined : { isPublished: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
      prisma.caseStudy.findMany({
        where: includeUnpublished ? undefined : { isPublished: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
      prisma.consultationPackage.findMany({
        where: includeUnpublished ? undefined : { isPublished: true },
        orderBy: [{ sortOrder: "asc" }, { minutes: "asc" }],
      }),
      prisma.resumeExperience.findMany({
        where: includeUnpublished ? undefined : { isVisible: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
      prisma.resumeEducation.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
    ]);

    if (!configRow && productRows.length === 0) {
      return {
        ...PORTFOLIO_DATA,
        source: "fallback",
      };
    }

    const products: ProductItemData[] = productRows.map((p) => ({
      id: p.id,
      slug: p.slug,
      category: p.category as ProductCategoryType,
      monogram: p.monogram,
      iconName: p.iconName,
      title: p.title as LocalizedText,
      badge: (p.badge as LocalizedText | null) ?? null,
      shortDesc: p.shortDesc as LocalizedText,
      fullDesc: p.fullDesc as LocalizedText,
      features: p.features as LocalizedList,
      stack: p.stack,
      priceLabel: (p.priceLabel as LocalizedText | null) ?? null,
      externalUrl: p.externalUrl,
      ctaLabel: (p.ctaLabel as LocalizedText | null) ?? null,
      isFeatured: p.isFeatured,
      sortOrder: p.sortOrder,
      isPublished: p.isPublished,
    }));

    const caseStudies: CaseStudyData[] = caseStudyRows.map((cs) => ({
      id: cs.id,
      slug: cs.slug,
      clientName: cs.clientName,
      year: cs.year,
      title: cs.title as LocalizedText,
      summary: cs.summary as LocalizedText,
      context: cs.context as LocalizedText,
      decisions: cs.decisions as LocalizedText,
      execution: cs.execution as LocalizedText,
      results: cs.results as LocalizedText,
      metrics: (cs.metrics as unknown as CaseStudyMetric[]) ?? [],
      stack: cs.stack,
      liveUrl: cs.liveUrl,
      sortOrder: cs.sortOrder,
      isPublished: cs.isPublished,
    }));

    const consultationPackages: ConsultationPackageData[] = packageRows.map(
      (pkg) => ({
        id: pkg.id,
        slug: pkg.slug,
        title: (pkg.title as LocalizedText) ?? pkg.durationLabel as LocalizedText,
        durationLabel: pkg.durationLabel as LocalizedText,
        sessionsLabel: pkg.sessionsLabel as LocalizedText,
        minutes: pkg.minutes,
        priceLabel: pkg.priceLabel as LocalizedText,
        description: (pkg.description as LocalizedText | null) ?? null,
        perks: (pkg.perks as LocalizedList) ?? { id: [], en: [] },
        isPopular: pkg.isPopular,
        sortOrder: pkg.sortOrder,
        isPublished: pkg.isPublished,
      })
    );

    const experiences: ResumeExperienceData[] = experienceRows.map((exp) => ({
      id: exp.id,
      role: exp.role as LocalizedText,
      company: exp.company,
      employmentType: exp.employmentType as LocalizedText,
      location: exp.location,
      period: exp.period as LocalizedText,
      description: exp.description as LocalizedText,
      techStack: exp.techStack,
      sortOrder: exp.sortOrder,
      isVisible: exp.isVisible,
    }));

    const educations: ResumeEducationData[] = educationRows.map((edu) => ({
      id: edu.id,
      degree: edu.degree as LocalizedText,
      institution: edu.institution,
      period: edu.period,
      note: (edu.note as LocalizedText | null) ?? null,
      sortOrder: edu.sortOrder,
    }));

    return {
      siteConfig: mapSiteConfig(configRow),
      products:
        products.length > 0 || includeUnpublished
          ? products
          : PORTFOLIO_DATA.products,
      caseStudies:
        caseStudies.length > 0 || includeUnpublished
          ? caseStudies
          : PORTFOLIO_DATA.caseStudies,
      consultationPackages:
        consultationPackages.length > 0 || includeUnpublished
          ? consultationPackages
          : PORTFOLIO_DATA.consultationPackages,
      experiences:
        experiences.length > 0 || includeUnpublished
          ? experiences
          : PORTFOLIO_DATA.experiences,
      educations:
        educations.length > 0 || includeUnpublished
          ? educations
          : PORTFOLIO_DATA.educations,
      source: "database",
    };
  } catch (error) {
    console.warn(
      "[portfolio] Database unavailable, falling back to static PORTFOLIO_DATA:",
      error instanceof Error ? error.message : error
    );
    return {
      ...PORTFOLIO_DATA,
      source: "fallback",
    };
  }
}

const getCachedPublicPortfolio = unstable_cache(
  async () => fetchPortfolioFromDatabase(false),
  ["portfolio-public-content-v2"],
  {
    tags: ["portfolio-content"],
    revalidate: 3600,
  }
);

export async function getDynamicPortfolioData(
  _locale: Locale
): Promise<DynamicPortfolioPayload> {
  if (process.env.STATIC_EXPORT === "true") {
    return {
      ...PORTFOLIO_DATA,
      source: "fallback",
    };
  }
  return getCachedPublicPortfolio();
}

export async function getAdminPortfolioData(): Promise<{
  portfolio: DynamicPortfolioPayload;
  leads: InquiryLeadData[];
}> {
  const portfolio = await fetchPortfolioFromDatabase(true);
  let leads: InquiryLeadData[] = [];

  try {
    const leadRows = await prisma.inquiryLead.findMany({
      orderBy: { createdAt: "desc" },
    });
    leads = leadRows.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      company: l.company,
      topic: l.topic,
      packageSlug: l.packageSlug,
      budget: l.budget,
      message: l.message,
      locale: l.locale,
      status: l.status,
      adminNotes: l.adminNotes,
      createdAt: l.createdAt.toISOString(),
    }));
  } catch (error) {
    console.warn(
      "[portfolio-admin] Failed to load inquiry leads:",
      error instanceof Error ? error.message : error
    );
  }

  return { portfolio, leads };
}
