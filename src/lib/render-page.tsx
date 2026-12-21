import type { Metadata } from "next";
import { ContactView } from "@/components/pages/contact-view";
import { HomeView } from "@/components/pages/home-view";
import { KonsultasiView } from "@/components/pages/konsultasi-view";
import { LegalView } from "@/components/pages/legal-view";
import { ProductsView } from "@/components/pages/products-view";
import { ResumeView } from "@/components/pages/resume-view";
import { SiteChrome } from "@/components/portfolio/site-chrome";
import { localeHref } from "@/lib/i18n-routes";
import { getDynamicPortfolioData, pickLocale } from "@/lib/portfolio";
import type { Locale } from "@/types/portfolio";

export type PageKind =
  | "home"
  | "products"
  | "konsultasi"
  | "resume"
  | "contact"
  | "privacy"
  | "terms";

const PATH_MAP: Record<PageKind, string> = {
  home: "/",
  products: "/products",
  konsultasi: "/konsultasi",
  resume: "/resume",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
};

export async function buildPageMetadata(
  kind: PageKind,
  locale: Locale
): Promise<Metadata> {
  const data = await getDynamicPortfolioData(locale);
  const { siteConfig } = data;
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://eddogustian.com"
  ).replace(/\/+$/, "");
  const basePath = PATH_MAP[kind];

  const titles: Record<PageKind, { id: string; en: string }> = {
    home: {
      id: `${siteConfig.brandName} — ${pickLocale(siteConfig.role, "id")}`,
      en: `${siteConfig.brandName} — ${pickLocale(siteConfig.role, "en")}`,
    },
    products: {
      id: `Produk & Layanan — ${siteConfig.brandName}`,
      en: `Products & Services — ${siteConfig.brandName}`,
    },
    konsultasi: {
      id: `Konsultasi 1-on-1 — ${siteConfig.brandName}`,
      en: `1-on-1 Consultation — ${siteConfig.brandName}`,
    },
    resume: {
      id: `Resume / CV — ${siteConfig.brandName}`,
      en: `Resume / CV — ${siteConfig.brandName}`,
    },
    contact: {
      id: `Kontak — ${siteConfig.brandName}`,
      en: `Contact — ${siteConfig.brandName}`,
    },
    privacy: {
      id: `Kebijakan Privasi — ${siteConfig.brandName}`,
      en: `Privacy Policy — ${siteConfig.brandName}`,
    },
    terms: {
      id: `Ketentuan Layanan — ${siteConfig.brandName}`,
      en: `Terms of Service — ${siteConfig.brandName}`,
    },
  };

  const descriptions: Record<PageKind, string> = {
    home: pickLocale(siteConfig.bio, locale),
    products:
      locale === "id"
        ? "Katalog layanan audit arsitektur, SaaS, boilerplate Next.js/Laravel, dan open source tools."
        : "Catalog of architecture audits, SaaS products, Next.js/Laravel boilerplates, and open-source tools.",
    konsultasi: pickLocale(siteConfig.consultationPageContent.heroSubtitle, locale),
    resume: pickLocale(siteConfig.resumeSummary, locale),
    contact: pickLocale(siteConfig.collaborationDesc, locale),
    privacy: pickLocale(siteConfig.privacyContent.intro, locale),
    terms: pickLocale(siteConfig.termsContent.intro, locale),
  };

  const canonical = localeHref(basePath, locale);
  const idAlt = localeHref(basePath, "id");
  const enAlt = localeHref(basePath, "en");

  return {
    title: titles[kind][locale],
    description: descriptions[kind],
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
      languages: {
        id: idAlt,
        en: enAlt,
        "x-default": idAlt,
      },
    },
    openGraph: {
      title: titles[kind][locale],
      description: descriptions[kind],
      url: `${siteUrl}${canonical}`,
      siteName: siteConfig.brandName,
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}

export async function renderPortfolioPage(kind: PageKind, locale: Locale) {
  const data = await getDynamicPortfolioData(locale);
  const { siteConfig } = data;
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://eddogustian.com"
  ).replace(/\/+$/, "");

  const personJsonLd =
    kind === "home"
      ? {
          "@context": "https://schema.org",
          "@type": "Person",
          name: siteConfig.brandName,
          jobTitle: pickLocale(siteConfig.role, locale),
          description: pickLocale(siteConfig.bio, locale),
          url: `${siteUrl}${localeHref("/", locale)}`,
          email: `mailto:${siteConfig.contactEmail}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: pickLocale(siteConfig.locationText, locale),
          },
          sameAs: siteConfig.socials.map((s) => s.url),
          knowsAbout: siteConfig.coreStack,
        }
      : null;

  return (
    <SiteChrome locale={locale} data={data}>
      {personJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      )}
      {kind === "home" && <HomeView locale={locale} data={data} />}
      {kind === "products" && <ProductsView locale={locale} data={data} />}
      {kind === "konsultasi" && <KonsultasiView locale={locale} data={data} />}
      {kind === "resume" && <ResumeView locale={locale} data={data} />}
      {kind === "contact" && <ContactView locale={locale} data={data} />}
      {kind === "privacy" && (
        <LegalView
          locale={locale}
          doc={siteConfig.privacyContent}
          kind="privacy"
        />
      )}
      {kind === "terms" && (
        <LegalView
          locale={locale}
          doc={siteConfig.termsContent}
          kind="terms"
        />
      )}
    </SiteChrome>
  );
}
