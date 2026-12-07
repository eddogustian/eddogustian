"use client";

import * as React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/icons/brand-icons";
import { ContactIntakeForm } from "@/components/portfolio/contact-intake-form";
import { SectionHeader } from "@/components/portfolio/editorial-primitives";
import { Button } from "@/components/ui/button";
import { tLoc } from "@/lib/i18n-routes";
import type { DynamicPortfolioPayload, Locale } from "@/types/portfolio";

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  const cls = "w-4 h-4 text-zinc-600";
  if (key.includes("github")) return <GitHubIcon className={cls} />;
  if (key.includes("linkedin")) return <LinkedInIcon className={cls} />;
  if (key === "x" || key.includes("twitter")) return <XIcon className={cls} />;
  if (key.includes("instagram")) return <InstagramIcon className={cls} />;
  return <ArrowUpRight className={cls} />;
}

function ContactPageInner({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  const { siteConfig, consultationPackages } = data;
  const searchParams = useSearchParams();
  const pkgParam = searchParams.get("package") ?? "";
  const topicParam = searchParams.get("topic") ?? "";

  const [mode, setMode] = React.useState<"project" | "consultation">(
    pkgParam ? "consultation" : "project"
  );
  const [emailCopied, setEmailCopied] = React.useState(false);

  React.useEffect(() => {
    if (pkgParam) setMode("consultation");
  }, [pkgParam]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.contactEmail).catch(() => {});
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const prefilledMessage = React.useMemo(() => {
    if (pkgParam) {
      return locale === "id"
        ? `Halo Eddo, saya ingin booking sesi konsultasi 1-on-1 untuk paket "${pkgParam}".`
        : `Hi Eddo, I would like to book the "${pkgParam}" 1-on-1 consultation slot.`;
    }
    if (topicParam) {
      return locale === "id"
        ? `Halo Eddo, saya ingin berdiskusi mengenai "${topicParam}".`
        : `Hi Eddo, I would like to discuss "${topicParam}".`;
    }
    return "";
  }, [pkgParam, topicParam, locale]);

  return (
    <div className="space-y-16">
      {/* Hero Kontak */}
      <section className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          {locale === "id"
            ? "proyek · konsultasi · lainnya"
            : "projects · consulting · other"}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
          {locale === "id"
            ? "Contact · Hubungi saya."
            : "Contact · Get in touch."}
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl leading-relaxed">
          {tLoc(siteConfig.collaborationDesc, locale)}
        </p>
      </section>

      {/* 01 - Email Langsung */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "01",
            title: { id: "Email Langsung", en: "Direct Email" },
            subtitle: { id: "fastest channel", en: "fastest channel" },
          }}
          locale={locale}
        />

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-base font-bold text-zinc-950">
                {siteConfig.contactEmail}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                {tLoc(siteConfig.responseTimeBadge, locale)}
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              {locale === "id"
                ? "Cocok untuk mengirim NDA, RFP, atau lampiran brief proyek."
                : "Great for sending NDAs, RFPs, or detailed project attachments."}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={copyEmail}
              className="border-zinc-200 bg-white font-mono text-xs h-9 cursor-pointer"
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
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 px-4 h-9 text-xs font-medium"
            >
              <Mail className="w-3.5 h-3.5" />
              mailto:
            </a>
          </div>
        </div>
      </section>

      {/* 02 - Pilih Form Sesuai Kebutuhan */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "02",
            title: {
              id: "Pilih Form Sesuai Kebutuhan",
              en: "Choose Your Intake Form",
            },
            subtitle: { id: "structured intake", en: "structured intake" },
          }}
          locale={locale}
        />

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-4">
            <button
              type="button"
              onClick={() => setMode("project")}
              className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === "project"
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-zinc-950"
              }`}
            >
              {locale === "id"
                ? "Pesan / Proyek & Arsitektur"
                : "Project & Architecture Inquiry"}
            </button>
            <button
              type="button"
              onClick={() => setMode("consultation")}
              className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === "consultation"
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-zinc-950"
              }`}
            >
              {locale === "id"
                ? "Booking Konsultasi 1-on-1"
                : "Book 1-on-1 Consultation"}
            </button>
          </div>

          <ContactIntakeForm
            locale={locale}
            packages={consultationPackages}
            selectedTopic={
              mode === "consultation"
                ? "1-on-1"
                : topicParam
                  ? "product"
                  : "consulting"
            }
            selectedPackageSlug={mode === "consultation" ? pkgParam : ""}
            prefilledSubject={prefilledMessage}
          />
        </div>
      </section>

      {/* 03 - Social Media & DM */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "03",
            title: { id: "Social Media & DM", en: "Social Media & DMs" },
            subtitle: { id: "elsewhere online", en: "elsewhere online" },
          }}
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
      </section>
    </div>
  );
}

export function ContactView({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-12 font-mono text-xs text-zinc-500">
          {locale === "id" ? "Memuat formulir..." : "Loading contact form..."}
        </div>
      }
    >
      <ContactPageInner locale={locale} data={data} />
    </Suspense>
  );
}
