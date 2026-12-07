"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type {
  Locale,
  ProductItemData,
  SectionHeaderMeta,
} from "@/types/portfolio";

export function SectionHeader({
  meta,
  locale,
}: {
  meta: SectionHeaderMeta;
  locale: Locale;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-3 border-b border-zinc-200/80">
      <span className="font-mono text-xs font-semibold text-zinc-400">
        {meta.number}
      </span>
      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950">
        {tLoc(meta.title, locale)}
      </h2>
      <span className="font-mono text-xs italic text-zinc-500">
        — {tLoc(meta.subtitle, locale)}
      </span>
    </div>
  );
}

export function ProductCard({
  item,
  locale,
  onLearnMore,
}: {
  item: ProductItemData;
  locale: Locale;
  onLearnMore: (item: ProductItemData) => void;
}) {
  const hasExternalHttp = Boolean(
    item.externalUrl && item.externalUrl.startsWith("http")
  );
  const contactDiscussUrl = `${localeHref("/contact", locale)}?topic=${encodeURIComponent(item.slug)}`;

  return (
    <article className="group rounded-xl border border-[#E4E4E7] bg-white p-5 flex flex-col justify-between gap-5 hover:border-zinc-300 transition-colors">
      <div className="space-y-3">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs font-semibold text-zinc-900 shrink-0">
            {item.monogram}
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold tracking-tight text-zinc-950 leading-snug">
              {tLoc(item.title, locale)}
            </h3>
            {item.badge && (
              <Badge
                variant="secondary"
                className="font-mono text-[10px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 px-2 py-0"
              >
                {tLoc(item.badge, locale)}
              </Badge>
            )}
          </div>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
          {tLoc(item.shortDesc, locale)}
        </p>
      </div>

      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onLearnMore(item)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:text-zinc-600 transition-colors cursor-pointer"
        >
          {locale === "id" ? "Pelajari lebih lanjut" : "Learn more"}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {hasExternalHttp && item.externalUrl ? (
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            {tLoc(item.ctaLabel, locale) ||
              (locale === "id" ? "Kunjungi situs" : "Visit site")}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            href={contactDiscussUrl}
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            {tLoc(item.ctaLabel, locale) ||
              (locale === "id" ? "Diskusi proyek" : "Discuss project")}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
