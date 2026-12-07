export type Locale = "id" | "en";

export type LocalizedText = {
  id: string;
  en: string;
};

export type LocalizedList = {
  id: string[];
  en: string[];
};

export type ProductCategoryType =
  | "SERVICE"
  | "SAAS"
  | "TEMPLATE"
  | "OPEN_SOURCE";

export type LeadStatusType = "NEW" | "CONTACTED" | "CLOSED";

export interface BentoMetric {
  label: LocalizedText;
  value: string;
  subtext: LocalizedText;
}

export interface SectionHeaderMeta {
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface HomeSectionHeadersMap {
  intro: SectionHeaderMeta;
  featuredProducts: SectionHeaderMeta;
  caseStudies: SectionHeaderMeta;
  consultation: SectionHeaderMeta;
  openSource: SectionHeaderMeta;
  connect: SectionHeaderMeta;
}

export interface ConsultationTopicCard {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface ConsultationPageContent {
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  hostName: string;
  formatLabel: LocalizedText;
  langLabel: string;
  topics: ConsultationTopicCard[];
  prepChecklist: LocalizedList;
  deliverables: LocalizedList;
  bottomCtaTitle: LocalizedText;
  bottomCtaLabel: LocalizedText;
}

export interface OpenSourceData {
  title: LocalizedText;
  description: LocalizedText;
  highlights: string[];
  githubUrl: string;
  ctaLabel: LocalizedText;
}

export interface TechnicalSkillGroup {
  id: string;
  category: LocalizedText;
  items: string[];
}

export interface NotableProjectItem {
  id: string;
  title: LocalizedText;
  year: string;
  description: LocalizedText;
  stack: string[];
  url: string | null;
}

export interface LegalSectionItem {
  number: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface LegalDocumentContent {
  eyebrow: LocalizedText;
  title: LocalizedText;
  updatedAt: LocalizedText;
  intro: LocalizedText;
  sections: LegalSectionItem[];
}

export interface NavLinkItem {
  id: string;
  label: LocalizedText;
  href: string;
}

export interface SocialLinkItem {
  platform: string;
  handle: string;
  url: string;
}

export interface FooterLinkItem {
  label: LocalizedText;
  href: string;
}

export interface SiteConfigData {
  id: string;
  brandName: string;
  heroFirstName: string;
  heroLastName: string;
  role: LocalizedText;
  availabilityText: LocalizedText;
  isAvailable: boolean;
  bio: LocalizedText;
  metrics: BentoMetric[];
  coreStack: string[];
  domains: LocalizedText[];
  introParagraphs: LocalizedText[];
  sectionHeaders: HomeSectionHeadersMap;
  consultationPageContent: ConsultationPageContent;
  openSourceData: OpenSourceData;
  technicalSkills: TechnicalSkillGroup[];
  resumeSummary: LocalizedText;
  resumeNotableProjects: NotableProjectItem[];
  resumePdfUrl: string;
  privacyContent: LegalDocumentContent;
  termsContent: LegalDocumentContent;
  navLinks: NavLinkItem[];
  socials: SocialLinkItem[];
  contactEmail: string;
  responseTimeBadge: LocalizedText;
  collaborationTitle: LocalizedText;
  collaborationDesc: LocalizedText;
  floatingPillText: LocalizedText;
  footerCopyright: string;
  footerLinks: FooterLinkItem[];
  releaseVersion: string;
  locationText: LocalizedText;
}

export interface ProductItemData {
  id: string;
  slug: string;
  category: ProductCategoryType;
  monogram: string;
  iconName: string | null;
  title: LocalizedText;
  badge: LocalizedText | null;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  features: LocalizedList;
  stack: string[];
  priceLabel: LocalizedText | null;
  externalUrl: string | null;
  ctaLabel: LocalizedText | null;
  isFeatured: boolean;
  sortOrder: number;
  isPublished: boolean;
}

export interface CaseStudyMetric {
  label: LocalizedText;
  value: string;
}

export interface CaseStudyData {
  id: string;
  slug: string;
  clientName: string;
  year: string;
  title: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  decisions: LocalizedText;
  execution: LocalizedText;
  results: LocalizedText;
  metrics: CaseStudyMetric[];
  stack: string[];
  liveUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface ConsultationPackageData {
  id: string;
  slug: string;
  title: LocalizedText;
  durationLabel: LocalizedText;
  sessionsLabel: LocalizedText;
  minutes: number;
  priceLabel: LocalizedText;
  description: LocalizedText | null;
  perks: LocalizedList;
  isPopular: boolean;
  sortOrder: number;
  isPublished: boolean;
}

export interface ResumeExperienceData {
  id: string;
  role: LocalizedText;
  company: string;
  employmentType: LocalizedText;
  location: string;
  period: LocalizedText;
  description: LocalizedText;
  techStack: string[];
  sortOrder: number;
  isVisible: boolean;
}

export interface ResumeEducationData {
  id: string;
  degree: LocalizedText;
  institution: string;
  period: string;
  note: LocalizedText | null;
  sortOrder: number;
}

export interface InquiryLeadData {
  id: string;
  name: string;
  email: string;
  company: string | null;
  topic: string;
  packageSlug: string | null;
  budget: string | null;
  message: string;
  locale: string;
  status: LeadStatusType;
  adminNotes: string | null;
  createdAt: string;
}

export interface DynamicPortfolioPayload {
  siteConfig: SiteConfigData;
  products: ProductItemData[];
  caseStudies: CaseStudyData[];
  consultationPackages: ConsultationPackageData[];
  experiences: ResumeExperienceData[];
  educations: ResumeEducationData[];
  source: "database" | "fallback";
}
