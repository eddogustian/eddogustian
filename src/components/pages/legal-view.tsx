import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroGridBackdrop } from "@/components/portfolio/hero-grid-backdrop";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type { LegalDocumentContent, Locale } from "@/types/portfolio";

export function LegalView({
  locale,
  doc,
  kind,
}: {
  locale: Locale;
  doc: LegalDocumentContent;
  kind: "privacy" | "terms";
}) {
  const otherHref = kind === "privacy" ? "/terms" : "/privacy";
  const otherLabel =
    kind === "privacy"
      ? locale === "id"
        ? "Baca Ketentuan Layanan"
        : "Read Terms of Service"
      : locale === "id"
        ? "Baca Kebijakan Privasi"
        : "Read Privacy Policy";

  return (
    <div className="space-y-12">
      <section className="relative hero-grid-section space-y-4">
        <HeroGridBackdrop />
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          {tLoc(doc.eyebrow, locale)}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
          {tLoc(doc.title, locale)}
        </h1>
        <p className="font-mono text-xs text-zinc-500">
          {tLoc(doc.updatedAt, locale)}
        </p>
        <p className="text-base text-zinc-600 leading-relaxed pt-1 max-w-[65ch]">
          {tLoc(doc.intro, locale)}
        </p>
      </section>

      <section className="divide-y divide-zinc-200 rounded-xl border border-[#E4E4E7] bg-white">
        {doc.sections.map((sec) => (
          <div key={sec.number} className="p-6 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold text-zinc-400">
                {sec.number}
              </span>
              <h2 className="text-base font-bold tracking-tight text-zinc-950">
                {tLoc(sec.title, locale)}
              </h2>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed ml-7 max-w-[65ch]">
              {tLoc(sec.body, locale)}
            </p>
          </div>
        ))}
      </section>

      <div className="flex items-center justify-between pt-2">
        <Link
          href={localeHref("/", locale)}
          className="font-mono text-xs text-zinc-500 hover:text-zinc-950"
        >
          ← {locale === "id" ? "Kembali ke Beranda" : "Back to Home"}
        </Link>
        <Link
          href={localeHref(otherHref, locale)}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-950 hover:text-zinc-600"
        >
          {otherLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
