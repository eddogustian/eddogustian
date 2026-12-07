"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  Copy,
  FileCode2,
  FileText,
  Globe,
  Lock,
  Mail,
  Sparkles,
  Terminal,
  UserCheck,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type {
  CaseStudyData,
  ConsultationPackageData,
  Locale,
  ProductItemData,
  ResumeExperienceData,
  SiteConfigData,
} from "@/types/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: Locale;
  siteConfig: SiteConfigData;
  products: ProductItemData[];
  caseStudies: CaseStudyData[];
  consultationPackages: ConsultationPackageData[];
  experiences: ResumeExperienceData[];
  onSelectProduct: (item: ProductItemData) => void;
  onSelectCaseStudy: (cs: CaseStudyData) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onSwitchLocale: (target: Locale) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  locale,
  siteConfig,
  products,
  caseStudies,
  consultationPackages,
  experiences,
  onSelectProduct,
  onSelectCaseStudy,
  onCopyEmail,
  emailCopied,
  onSwitchLocale,
}: CommandPaletteProps) {
  const router = useRouter();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const goTo = (rawPath: string) => {
    onOpenChange(false);
    router.push(localeHref(rawPath, locale));
  };

  const pages = [
    {
      label: locale === "id" ? "Beranda" : "Home",
      href: "/",
    },
    {
      label: locale === "id" ? "Produk & Layanan" : "Products & Services",
      href: "/products",
    },
    {
      label: locale === "id" ? "Konsultasi 1-on-1" : "1-on-1 Consultation",
      href: "/konsultasi",
    },
    {
      label: "Resume / CV",
      href: "/resume",
    },
    {
      label: locale === "id" ? "Kontak & Intake" : "Contact & Intake",
      href: "/contact",
    },
    {
      label: locale === "id" ? "Kebijakan Privasi" : "Privacy Policy",
      href: "/privacy",
    },
    {
      label: locale === "id" ? "Ketentuan Layanan" : "Terms of Service",
      href: "/terms",
    },
  ];

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={locale === "id" ? "Navigasi Cepat" : "Quick Navigation"}
      description={
        locale === "id"
          ? "Cari halaman, produk, paket konsultasi, pengalaman, atau aksi cepat."
          : "Search pages, products, consultation slots, experience, or quick actions."
      }
      className="sm:max-w-lg border border-zinc-200 bg-white shadow-2xl"
    >
      <Command className="bg-white">
        <CommandInput
          placeholder={
            locale === "id"
              ? "Ketik halaman, produk, paket 1-on-1, atau pengalaman..."
              : "Type a page, product, 1-on-1 package, or experience..."
          }
        />
        <CommandList className="max-h-80">
          <CommandEmpty className="py-8 text-xs font-mono text-zinc-500">
            {locale === "id"
              ? "Tidak ditemukan hasil yang cocok."
              : "No matching items found."}
          </CommandEmpty>

          <CommandGroup
            heading={locale === "id" ? "Aksi Cepat" : "Quick Actions"}
          >
            <CommandItem
              onSelect={() => {
                onCopyEmail();
                onOpenChange(false);
              }}
            >
              {emailCopied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-zinc-500" />
              )}
              <span>
                {locale === "id" ? "Salin Email" : "Copy Email"} (
                {siteConfig.contactEmail})
              </span>
              <CommandShortcut>Email</CommandShortcut>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                onSwitchLocale(locale === "id" ? "en" : "id");
                onOpenChange(false);
              }}
            >
              <Globe className="w-4 h-4 text-zinc-500" />
              <span>
                {locale === "id"
                  ? "Switch Language to English (/en)"
                  : "Ganti ke Bahasa Indonesia (Default)"}
              </span>
              <CommandShortcut>{locale === "id" ? "EN" : "ID"}</CommandShortcut>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                onOpenChange(false);
                const pdfUrl = siteConfig.resumePdfUrl.startsWith("/")
                  ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${siteConfig.resumePdfUrl}`
                  : siteConfig.resumePdfUrl;
                window.open(pdfUrl, "_blank", "noopener,noreferrer");
              }}
            >
              <FileText className="w-4 h-4 text-zinc-500" />
              <span>
                {locale === "id" ? "Unduh CV PDF" : "Download CV PDF"}
              </span>
              <CommandShortcut>PDF</CommandShortcut>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                onOpenChange(false);
                if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
                  window.open(
                    "https://eddogustian.kanandigital.com/admin",
                    "_blank",
                    "noopener,noreferrer"
                  );
                } else {
                  router.push("/admin");
                }
              }}
            >
              <Lock className="w-4 h-4 text-zinc-500" />
              <span>Admin CMS (/admin)</span>
              <CommandShortcut>CMS</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading={locale === "id" ? "Halaman" : "Pages"}>
            {pages.map((p) => (
              <CommandItem key={p.href} onSelect={() => goTo(p.href)}>
                <Compass className="w-4 h-4 text-zinc-400" />
                <span>{p.label}</span>
                <CommandShortcut>{localeHref(p.href, locale)}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup
            heading={
              locale === "id" ? "Produk & Layanan" : "Products & Services"
            }
          >
            {products.map((item) => (
              <CommandItem
                key={item.id}
                onSelect={() => {
                  onOpenChange(false);
                  onSelectProduct(item);
                }}
              >
                {item.category === "SAAS" ? (
                  <Sparkles className="w-4 h-4 text-zinc-500" />
                ) : item.category === "TEMPLATE" ? (
                  <FileCode2 className="w-4 h-4 text-zinc-500" />
                ) : item.category === "OPEN_SOURCE" ? (
                  <Terminal className="w-4 h-4 text-zinc-500" />
                ) : (
                  <Briefcase className="w-4 h-4 text-zinc-500" />
                )}
                <span>{tLoc(item.title, locale)}</span>
                <CommandShortcut>{item.monogram}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          {consultationPackages.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup
                heading={
                  locale === "id"
                    ? "Paket Konsultasi 1-on-1"
                    : "1-on-1 Packages"
                }
              >
                {consultationPackages.map((pkg) => (
                  <CommandItem
                    key={pkg.id}
                    onSelect={() => {
                      onOpenChange(false);
                      router.push(
                        `${localeHref("/contact", locale)}?package=${encodeURIComponent(pkg.slug)}`
                      );
                    }}
                  >
                    <Mail className="w-3.5 h-3.5 text-zinc-400" />
                    <span>
                      {tLoc(pkg.title, locale)} ·{" "}
                      {tLoc(pkg.sessionsLabel, locale)}
                    </span>
                    <CommandShortcut>
                      {tLoc(pkg.priceLabel, locale)}
                    </CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {experiences.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup
                heading={
                  locale === "id" ? "Pengalaman Resume" : "Resume Experience"
                }
              >
                {experiences.map((exp) => (
                  <CommandItem key={exp.id} onSelect={() => goTo("/resume")}>
                    <UserCheck className="w-3.5 h-3.5 text-zinc-400" />
                    <span>
                      {tLoc(exp.role, locale)} · {exp.company}
                    </span>
                    <CommandShortcut>
                      {tLoc(exp.period, locale)}
                    </CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          {caseStudies.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup
                heading={locale === "id" ? "Studi Kasus" : "Case Studies"}
              >
                {caseStudies.map((cs) => (
                  <CommandItem
                    key={cs.id}
                    onSelect={() => {
                      onOpenChange(false);
                      onSelectCaseStudy(cs);
                    }}
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{tLoc(cs.title, locale)}</span>
                    <CommandShortcut>{cs.year}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
