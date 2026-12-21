"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SocialBrandIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { localeHref, tLoc } from "@/lib/i18n-routes";
import type {
  Locale,
  ProductItemData,
  SectionHeaderMeta,
  SocialLinkItem,
} from "@/types/portfolio";

export function SectionHeader({
  meta,
  locale,
}: {
  meta: SectionHeaderMeta;
  locale: Locale;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3 mb-6">
      <div className="flex items-baseline gap-2.5 min-w-0">
        <span className="font-mono text-xs font-medium text-zinc-400 shrink-0">
          {meta.number}
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
          {tLoc(meta.title, locale)}
        </h2>
      </div>
      <span className="font-mono text-xs text-zinc-400 shrink-0 text-right">
        {tLoc(meta.subtitle, locale)}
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

export function SocialCardsGrid({ socials }: { socials: SocialLinkItem[] }) {
  const gridCols =
    socials.length === 5
      ? "grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      : socials.length === 4
        ? "grid-cols-1 min-[440px]:grid-cols-2 sm:grid-cols-4"
        : "grid-cols-1 min-[440px]:grid-cols-2 sm:grid-cols-3";

  return (
    <div className={`grid ${gridCols} gap-3`}>
      {socials.map((soc, idx) => (
        <a
          key={`${soc.platform}-${idx}`}
          href={soc.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-2xl border border-[#E4E4E7] bg-white/95 px-4 py-3.5 flex items-center gap-3.5 hover:border-zinc-300 hover:bg-white hover:shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all"
        >
          <span className="shrink-0 flex items-center justify-center text-zinc-500 group-hover:text-zinc-900 transition-colors">
            <SocialBrandIcon
              platform={soc.platform}
              url={soc.url}
              size={20}
              accent
            />
          </span>
          <span className="min-w-0 flex flex-col gap-0.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400 leading-tight truncate">
              {soc.platform}
            </span>
            <span className="text-[13.5px] font-medium text-zinc-700 group-hover:text-zinc-950 leading-snug truncate transition-colors">
              {soc.handle}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
