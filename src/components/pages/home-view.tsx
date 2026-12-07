"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/icons/brand-icons";
import {
  CaseStudyDetailDrawer,
  ProductDetailDrawer,
} from "@/components/portfolio/detail-drawers";
import {
  ProductCard,
  SectionHeader,
} from "@/components/portfolio/editorial-primitives";
import { Button } from "@/components/ui/button";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type {
  CaseStudyData,
  DynamicPortfolioPayload,
  Locale,
  ProductItemData,
} from "@/types/portfolio";

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  const cls = "w-4 h-4 text-zinc-600";
  if (key.includes("github")) return <GitHubIcon className={cls} />;
  if (key.includes("linkedin")) return <LinkedInIcon className={cls} />;
  if (key === "x" || key.includes("twitter")) return <XIcon className={cls} />;
  if (key.includes("instagram")) return <InstagramIcon className={cls} />;
  return <ArrowUpRight className={cls} />;
}

export function HomeView({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  const router = useRouter();
  const { siteConfig, products, caseStudies, consultationPackages } = data;

  const [activeProduct, setActiveProduct] =
    React.useState<ProductItemData | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] =
    React.useState<CaseStudyData | null>(null);
  const [emailCopied, setEmailCopied] = React.useState(false);

  const featuredProducts = React.useMemo(() => {
    const featured = products.filter((p) => p.isFeatured);
    return (featured.length > 0 ? featured : products).slice(0, 4);
  }, [products]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.contactEmail).catch(() => {});
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {siteConfig.isAvailable && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 font-mono text-[11px] text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                {tLoc(siteConfig.availabilityText, locale)}
              </span>
            )}
            <span className="font-mono text-xs text-zinc-500">
              {tLoc(siteConfig.role, locale)}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
            <span className="text-zinc-950">{siteConfig.heroFirstName} </span>
            <span className="text-zinc-400">{siteConfig.heroLastName}</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            {tLoc(siteConfig.bio, locale)}
          </p>
        </div>

        {/* 3-Column Bento Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {siteConfig.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E4E4E7] bg-white p-5 space-y-1.5"
            >
              <p className="font-mono text-xs text-zinc-500">
                {tLoc(metric.label, locale)}
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                {metric.value}
              </p>
              <p className="text-xs text-zinc-500">
                {tLoc(metric.subtext, locale)}
              </p>
            </div>
          ))}
        </div>

        {/* Inline Stack & Domain Strip */}
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs text-zinc-500 mr-1">Stack:</span>
            {siteConfig.coreStack.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-xs text-zinc-700"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="font-mono text-xs text-zinc-500">
            {siteConfig.domains.map((d) => tLoc(d, locale)).join(" · ")}
          </p>
        </div>
      </section>

      {/* 01 - Intro */}
      <section className="space-y-6">
        <SectionHeader meta={siteConfig.sectionHeaders.intro} locale={locale} />
        <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-zinc-700 max-w-3xl">
          {siteConfig.introParagraphs.map((para, idx) => (
            <p key={idx}>{tLoc(para, locale)}</p>
          ))}
        </div>
      </section>

      {/* 02 - Featured Services & Products */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-60">
            <SectionHeader
              meta={siteConfig.sectionHeaders.featuredProducts}
              locale={locale}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              locale={locale}
              onLearnMore={setActiveProduct}
            />
          ))}
        </div>

        <div className="flex justify-end">
          <Link
            href={localeHref("/products", locale)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-950 hover:text-zinc-600 transition-colors"
          >
            {locale === "id"
              ? "Lihat semua produk →"
              : "View all products & services →"}
          </Link>
        </div>
      </section>

      {/* 03 - Selected Case Studies */}
      {caseStudies.length > 0 && (
        <section className="space-y-6">
          <SectionHeader
            meta={siteConfig.sectionHeaders.caseStudies}
            locale={locale}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseStudies.map((cs) => (
              <article
                key={cs.id}
                className="rounded-xl border border-[#E4E4E7] bg-white p-5 flex flex-col justify-between gap-4 hover:border-zinc-300 transition-colors"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs text-zinc-500">
                    {cs.clientName} · {cs.year}
                  </p>
                  <h3 className="text-base font-bold tracking-tight text-zinc-950 leading-snug">
                    {tLoc(cs.title, locale)}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {tLoc(cs.summary, locale)}
                  </p>
                  {cs.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {cs.metrics.map((m, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px]"
                        >
                          <span className="font-bold text-zinc-950">
                            {m.value}
                          </span>
                          <span className="text-zinc-500">
                            {tLoc(m.label, locale)}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {cs.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-zinc-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(cs)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:text-zinc-600 cursor-pointer"
                  >
                    {locale === "id" ? "Bedah C-A-D-R" : "Read C-A-D-R"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 04 - Consultation 1-on-1 Preview */}
      <section className="space-y-6">
        <SectionHeader
          meta={siteConfig.sectionHeaders.consultation}
          locale={locale}
        />

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-lg font-bold tracking-tight text-zinc-950">
                {tLoc(siteConfig.consultationPageContent.heroTitle, locale)}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {tLoc(siteConfig.consultationPageContent.heroSubtitle, locale)}
              </p>
            </div>
            <Link
              href={localeHref("/konsultasi", locale)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors shrink-0"
            >
              {locale === "id" ? "Detail & jadwal sesi" : "View slots & details"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {consultationPackages.map((pkg) => (
              <Link
                key={pkg.id}
                href={`${localeHref("/contact", locale)}?package=${encodeURIComponent(pkg.slug)}`}
                className={`rounded-xl border p-4 space-y-2 transition-colors ${
                  pkg.isPopular
                    ? "border-zinc-950 bg-zinc-50/70"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-zinc-950">
                    {tLoc(pkg.title, locale)}
                  </span>
                  {pkg.isPopular && (
                    <span className="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-zinc-950 text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-zinc-500">
                  {tLoc(pkg.sessionsLabel, locale)}
                </p>
                <p className="font-mono text-xs font-semibold text-zinc-950 pt-1">
                  {tLoc(pkg.priceLabel, locale)}
                </p>
              </Link>
            ))}
          </div>

          <p className="font-mono text-xs text-zinc-500 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            {locale === "id"
              ? "Termasuk rekaman Google Meet · ringkasan action plan tertulis"
              : "Includes Google Meet recording · written action plan summary"}
          </p>
        </div>
      </section>

      {/* 05 - Open Source & Tools */}
      <section className="space-y-6">
        <SectionHeader
          meta={siteConfig.sectionHeaders.openSource}
          locale={locale}
        />
        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <h3 className="text-base font-bold tracking-tight text-zinc-950">
              {tLoc(siteConfig.openSourceData.title, locale)}
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {tLoc(siteConfig.openSourceData.description, locale)}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {siteConfig.openSourceData.highlights.map((hl) => (
                <span
                  key={hl}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700"
                >
                  {hl}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <a
              href={siteConfig.openSourceData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              {tLoc(siteConfig.openSourceData.ctaLabel, locale)}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href={`${localeHref("/products", locale)}?category=OPEN_SOURCE`}
              className="font-mono text-[11px] text-zinc-500 hover:text-zinc-950"
            >
              {locale === "id"
                ? "Lihat di katalog produk →"
                : "Browse in catalog →"}
            </Link>
          </div>
        </div>
      </section>

      {/* 06 - Connect & CTA */}
      <section className="space-y-6">
        <SectionHeader
          meta={siteConfig.sectionHeaders.connect}
          locale={locale}
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {siteConfig.socials.map((soc) => (
            <a
              key={soc.platform}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#E4E4E7] bg-white p-4 flex items-center justify-between gap-2 hover:border-zinc-300 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-950 truncate">
                  {soc.platform}
                </p>
                <p className="font-mono text-[11px] text-zinc-500 truncate">
                  {soc.handle}
                </p>
              </div>
              <SocialIcon platform={soc.platform} />
            </a>
          ))}
        </div>

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                {tLoc(siteConfig.collaborationTitle, locale)}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                {tLoc(siteConfig.responseTimeBadge, locale)}
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {tLoc(siteConfig.collaborationDesc, locale)}
            </p>
            <p className="font-mono text-xs text-zinc-900 pt-1">
              {siteConfig.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={copyEmail}
              className="border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 font-mono text-xs h-9 cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  {locale === "id" ? "Disalin!" : "Copied!"}
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Email
                </>
              )}
            </Button>
            <Link
              href={localeHref("/contact", locale)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 px-4 h-9 text-xs font-medium transition-colors"
            >
              {locale === "id" ? "Buka form kontak" : "Go to contact"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <ProductDetailDrawer
        product={activeProduct}
        locale={locale}
        onClose={() => setActiveProduct(null)}
        onDiscuss={(item) => {
          setActiveProduct(null);
          router.push(
            `${localeHref("/contact", locale)}?topic=${encodeURIComponent(item.slug)}`
          );
        }}
      />

      <CaseStudyDetailDrawer
        caseStudy={activeCaseStudy}
        locale={locale}
        onClose={() => setActiveCaseStudy(null)}
        onInquire={(cs) => {
          setActiveCaseStudy(null);
          router.push(
            `${localeHref("/contact", locale)}?topic=${encodeURIComponent(cs.slug)}`
          );
        }}
      />
    </div>
  );
}
