"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { SectionHeader } from "@/components/portfolio/editorial-primitives";
import { HeroGridBackdrop } from "@/components/portfolio/hero-grid-backdrop";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type { DynamicPortfolioPayload, Locale } from "@/types/portfolio";

export function KonsultasiView({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  const { siteConfig, consultationPackages } = data;
  const cp = siteConfig.consultationPageContent;

  const prepList = cp.prepChecklist[locale] ?? cp.prepChecklist.id;
  const delivList = cp.deliverables[locale] ?? cp.deliverables.id;

  return (
    <div className="space-y-16">
      {/* Hero Konsultasi */}
      <section className="relative hero-grid-section space-y-5">
        <HeroGridBackdrop />
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          1-on-1 Advisory
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
          {tLoc(cp.heroTitle, locale)}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 max-w-[65ch] leading-relaxed">
          {tLoc(cp.heroSubtitle, locale)}
        </p>

        {/* Metadata Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <span className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700">
            <span className="text-zinc-400 mr-1.5">HOST:</span>
            {cp.hostName}
          </span>
          <span className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700">
            <span className="text-zinc-400 mr-1.5">FORMAT:</span>
            {tLoc(cp.formatLabel, locale)}
          </span>
          <span className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700">
            <span className="text-zinc-400 mr-1.5">LANG:</span>
            {cp.langLabel}
          </span>
        </div>
      </section>

      {/* 01 - Apa yang bisa kita bahas? */}
      <section className="space-y-6">
        <SectionHeader
          meta={{
            number: "01",
            title: {
              id: "Apa yang bisa kita bahas?",
              en: "What can we cover?",
            },
            subtitle: { id: "choose any angle", en: "choose any angle" },
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cp.topics.map((topic) => (
            <div
              key={topic.id}
              className="rounded-xl border border-[#E4E4E7] bg-white p-5 space-y-3"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                {topic.number}
              </p>
              <h3 className="text-base font-bold tracking-tight text-zinc-950">
                {tLoc(topic.title, locale)}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {tLoc(topic.description, locale)}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {topic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 - Pilih Paket Konsultasi */}
      <section className="space-y-6">
        <SectionHeader
          meta={{
            number: "02",
            title: {
              id: "Pilih Paket Konsultasi",
              en: "Choose a Consultation Slot",
            },
            subtitle: { id: "pick your slot", en: "pick your slot" },
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {consultationPackages.map((pkg) => {
            const perks = pkg.perks?.[locale] ?? pkg.perks?.id ?? [];
            return (
              <div
                key={pkg.id}
                className={`rounded-xl border p-6 flex flex-col justify-between gap-6 ${
                  pkg.isPopular
                    ? "border-zinc-950 bg-white shadow-sm"
                    : "border-[#E4E4E7] bg-white"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight text-zinc-950">
                      {tLoc(pkg.title, locale)}
                    </h3>
                    {pkg.isPopular && (
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-950 text-white">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="font-mono text-xs text-zinc-500">
                      {tLoc(pkg.sessionsLabel, locale)}
                    </p>
                    <p className="text-xl font-bold text-zinc-950 font-mono">
                      {tLoc(pkg.priceLabel, locale)}
                    </p>
                  </div>

                  {pkg.description && (
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {tLoc(pkg.description, locale)}
                    </p>
                  )}

                  {perks.length > 0 && (
                    <ul className="space-y-2 pt-2 border-t border-zinc-100">
                      {perks.map((perk, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-zinc-700 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Link
                  href={`${localeHref("/contact", locale)}?package=${encodeURIComponent(pkg.slug)}`}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg h-10 px-4 text-xs font-medium transition-colors ${
                    pkg.isPopular
                      ? "bg-zinc-950 text-white hover:bg-zinc-800"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-950 hover:bg-zinc-100"
                  }`}
                >
                  {locale === "id" ? "Pilih paket ini" : "Select this slot"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 03 - Persiapan & Deliverables */}
      <section className="space-y-6">
        <SectionHeader
          meta={{
            number: "03",
            title: {
              id: "Persiapan Sebelum Sesi & Apa yang Kamu Dapatkan",
              en: "Session Prep & What You Receive",
            },
            subtitle: { id: "to get the most out", en: "to get the most out" },
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-zinc-700" />
              {locale === "id"
                ? "Checklist Persiapan Sebelum Sesi"
                : "Pre-Session Preparation Checklist"}
            </h3>
            <ul className="space-y-3">
              {prepList.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed"
                >
                  <span className="font-mono text-xs text-zinc-400 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {locale === "id"
                ? "Deliverables Setelah Sesi"
                : "Post-Session Deliverables"}
            </h3>
            <ul className="space-y-3">
              {delivList.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold tracking-tight text-zinc-950">
            {tLoc(cp.bottomCtaTitle, locale)}
          </h3>
          <p className="text-sm text-zinc-600 max-w-[65ch]">
            {locale === "id"
              ? "Ceritakan konteks tim atau kendala teknis Anda — saya bantu rekomendasikan slot paling efisien."
              : "Share your team context or technical blocker — I'll recommend the most efficient slot."}
          </p>
        </div>
        <Link
          href={localeHref("/contact", locale)}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-5 h-10 text-xs font-medium text-white hover:bg-zinc-800 transition-colors shrink-0"
        >
          {tLoc(cp.bottomCtaLabel, locale)}
        </Link>
      </section>
    </div>
  );
}
