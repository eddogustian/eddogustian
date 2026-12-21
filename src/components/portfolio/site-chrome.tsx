"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, MessageSquare } from "lucide-react";
import { SocialBrandIcon } from "@/components/icons/brand-icons";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ContactIntakeForm } from "@/components/portfolio/contact-intake-form";
import {
  CaseStudyDetailDrawer,
  ProductDetailDrawer,
} from "@/components/portfolio/detail-drawers";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { localeHref, switchLocalePath, tLoc } from "@/lib/i18n-routes";
import type {
  CaseStudyData,
  DynamicPortfolioPayload,
  Locale,
  ProductItemData,
} from "@/types/portfolio";

export function SiteChrome({
  locale,
  data,
  children,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    siteConfig,
    products,
    caseStudies,
    consultationPackages,
    experiences,
  } = data;

  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [quickModalOpen, setQuickModalOpen] = React.useState(false);
  const [activeProduct, setActiveProduct] =
    React.useState<ProductItemData | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] =
    React.useState<CaseStudyData | null>(null);
  const [emailCopied, setEmailCopied] = React.useState(false);

  const copyEmail = React.useCallback(() => {
    navigator.clipboard?.writeText(siteConfig.contactEmail).catch(() => {});
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  }, [siteConfig.contactEmail]);

  const handleSwitchLocale = React.useCallback(
    (target: Locale) => {
      document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; SameSite=Lax`;
      const dest = switchLocalePath(pathname || "/", target);
      router.push(dest);
    },
    [pathname, router]
  );

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const isActiveNav = (href: string) => {
    const localized = localeHref(href, locale);
    return pathname === localized;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
      <div className="rc-page flex-1 flex flex-col">
        {/* Global Navbar */}
        <nav className="rc-nav">
          <div className="flex items-center gap-6 min-w-0">
            <Link
              href={localeHref("/", locale)}
              className="text-sm font-bold tracking-tight text-foreground whitespace-nowrap shrink-0"
            >
              {siteConfig.brandName}
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {siteConfig.navLinks.map((nav) => {
                const target = localeHref(nav.href, locale);
                const active = isActiveNav(nav.href);
                return (
                  <Link
                    key={nav.id}
                    href={target}
                    className={`font-mono text-xs transition-colors whitespace-nowrap ${
                      active
                        ? "text-foreground font-semibold underline underline-offset-4"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tLoc(nav.label, locale)}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuickModalOpen(false);
                setCmdOpen(true);
              }}
              aria-label="Command Palette"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-2.5 py-1 text-xs text-muted-foreground hover:border-zinc-400 hover:text-foreground transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline font-mono text-[11px]">
                {locale === "id" ? "Cari" : "Search"}
              </span>
              <kbd className="font-mono text-[10px] font-medium text-foreground bg-muted border border-border rounded px-1.5 py-0.5">
                Ctrl K
              </kbd>
            </button>

            <div
              className="inline-flex items-center rounded-full border border-border bg-card/90 p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => handleSwitchLocale("id")}
                className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  locale === "id"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLocale("en")}
                className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href={localeHref("/contact", locale)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 h-8 px-3.5 text-xs font-medium transition-opacity whitespace-nowrap"
            >
              <span>{locale === "id" ? "kontak" : "contact"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile sub-nav for multi-page links */}
          <div className="w-full flex items-center gap-5 pt-2 border-t border-border/60 overflow-x-auto md:hidden">
            {siteConfig.navLinks.map((nav) => {
              const target = localeHref(nav.href, locale);
              const active = isActiveNav(nav.href);
              return (
                <Link
                  key={nav.id}
                  href={target}
                  className={`font-mono text-xs whitespace-nowrap ${
                    active
                      ? "text-foreground font-semibold underline underline-offset-4"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tLoc(nav.label, locale)}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Minimal Global Footer */}
        <footer className="w-full mt-20">
          <div className="pt-8 border-t border-border/80 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <div>{siteConfig.footerCopyright}</div>

            {siteConfig.socials.length > 0 && (
              <div className="flex items-center gap-4">
                {siteConfig.socials.map((soc, idx) => (
                  <a
                    key={`${soc.platform}-${idx}`}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.platform}
                    title={`${soc.platform} (${soc.handle})`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <SocialBrandIcon
                      platform={soc.platform}
                      url={soc.url}
                      size={15}
                    />
                  </a>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              {siteConfig.footerLinks.map((fl, idx) => (
                <Link
                  key={idx}
                  href={localeHref(fl.href, locale)}
                  className="underline decoration-zinc-300 underline-offset-4 hover:text-foreground hover:decoration-foreground transition-colors"
                >
                  {tLoc(fl.label, locale)}
                </Link>
              ))}
              <span>
                {siteConfig.releaseVersion} · {tLoc(siteConfig.locationText, locale)}
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Quick-Action Pill (z-[60] stays crisp & clickable above Spotlight search z-50) */}
      <button
        type="button"
        onClick={() => {
          setCmdOpen(false);
          setQuickModalOpen(true);
        }}
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white shadow-lg hover:bg-zinc-800 transition-all cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
        <MessageSquare className="w-3.5 h-3.5" />
        <span>{tLoc(siteConfig.floatingPillText, locale)}</span>
      </button>

      {/* Quick Question Dialog */}
      <Dialog open={quickModalOpen} onOpenChange={setQuickModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border border-zinc-200 p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold tracking-tight text-zinc-950">
              {tLoc(siteConfig.floatingPillText, locale)}
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-600">
              {locale === "id"
                ? `Kirim pertanyaan singkat atau langsung email ke ${siteConfig.contactEmail}.`
                : `Send a quick question or email directly at ${siteConfig.contactEmail}.`}
            </DialogDescription>
          </DialogHeader>
          <ContactIntakeForm
            locale={locale}
            packages={consultationPackages}
            selectedTopic="general"
            compact
            onSuccess={() => setTimeout(() => setQuickModalOpen(false), 1200)}
          />
        </DialogContent>
      </Dialog>

      {/* Slide-Over Detail Drawers */}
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

      {/* Ctrl+K Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onOpenChange={(next) => {
          if (next) setQuickModalOpen(false);
          setCmdOpen(next);
        }}
        locale={locale}
        siteConfig={siteConfig}
        products={products}
        caseStudies={caseStudies}
        consultationPackages={consultationPackages}
        experiences={experiences}
        onSelectProduct={(item) => setActiveProduct(item)}
        onSelectCaseStudy={(cs) => setActiveCaseStudy(cs)}
        onCopyEmail={copyEmail}
        emailCopied={emailCopied}
        onSwitchLocale={handleSwitchLocale}
      />
    </div>
  );
}
