"use client";

import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type {
  CaseStudyData,
  Locale,
  ProductCategoryType,
  ProductItemData,
} from "@/types/portfolio";

function pick(
  val: { id: string; en: string } | null | undefined,
  locale: Locale
) {
  if (!val) return "";
  return val[locale] || val.id || val.en || "";
}

function categoryLabel(cat: ProductCategoryType, locale: Locale) {
  const map: Record<ProductCategoryType, { id: string; en: string }> = {
    SERVICE: { id: "Layanan & Audit", en: "Services & Audits" },
    SAAS: { id: "SaaS & Produk Digital", en: "SaaS & Digital Products" },
    TEMPLATE: { id: "Boilerplate & Template", en: "Boilerplates & Templates" },
    OPEN_SOURCE: { id: "Open Source & Tools", en: "Open Source & Tools" },
  };
  return map[cat][locale];
}

export function ProductDetailDrawer({
  product,
  locale,
  onClose,
  onDiscuss,
}: {
  product: ProductItemData | null;
  locale: Locale;
  onClose: () => void;
  onDiscuss: (product: ProductItemData) => void;
}) {
  if (!product) return null;

  const features = product.features?.[locale] ?? product.features?.id ?? [];
  const hasExternalHttp = Boolean(
    product.externalUrl && product.externalUrl.startsWith("http")
  );

  return (
    <Sheet open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg overflow-y-auto bg-white border-l border-zinc-200 p-0"
      >
        <div className="p-6 space-y-6">
          <SheetHeader className="p-0 space-y-3 text-left">
            <div className="flex items-center gap-3 pr-8">
              <div className="w-11 h-11 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center font-mono text-xs font-semibold text-zinc-900 shrink-0">
                {product.monogram}
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {categoryLabel(product.category, locale)}
                </p>
                <SheetTitle className="text-lg font-bold tracking-tight text-zinc-950">
                  {pick(product.title, locale)}
                </SheetTitle>
              </div>
            </div>
            {product.badge && (
              <div>
                <Badge
                  variant="secondary"
                  className="font-mono text-[11px] bg-zinc-100 text-zinc-700 border border-zinc-200"
                >
                  {pick(product.badge, locale)}
                </Badge>
              </div>
            )}
            <SheetDescription className="text-sm leading-relaxed text-zinc-600">
              {pick(product.fullDesc, locale)}
            </SheetDescription>
          </SheetHeader>

          <Separator className="bg-zinc-200" />

          {features.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {locale === "id"
                  ? "Cakupan & Deliverables"
                  : "Scope & Deliverables"}
              </h4>
              <ul className="space-y-2.5">
                {features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.stack.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                {locale === "id" ? "Stack & Ekosistem" : "Stack & Ecosystem"}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md border border-zinc-200 bg-zinc-50 font-mono text-xs text-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.priceLabel && (
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500">
                {locale === "id" ? "Estimasi / Format" : "Pricing / Format"}
              </span>
              <span className="font-mono text-sm font-semibold text-zinc-950">
                {pick(product.priceLabel, locale)}
              </span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <Button
              type="button"
              onClick={() => onDiscuss(product)}
              className="flex-1 bg-zinc-950 text-white hover:bg-zinc-800 h-10"
            >
              {locale === "id"
                ? "Diskusikan kebutuhan ini"
                : "Discuss this offering"}
            </Button>
            {hasExternalHttp && product.externalUrl && (
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 h-10 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
              >
                {pick(product.ctaLabel, locale) ||
                  (locale === "id" ? "Kunjungi situs" : "Visit site")}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function CaseStudyDetailDrawer({
  caseStudy,
  locale,
  onClose,
  onInquire,
}: {
  caseStudy: CaseStudyData | null;
  locale: Locale;
  onClose: () => void;
  onInquire: (cs: CaseStudyData) => void;
}) {
  if (!caseStudy) return null;

  const cadrBlocks = [
    {
      code: "C",
      label: locale === "id" ? "Context" : "Context",
      text: pick(caseStudy.context, locale),
    },
    {
      code: "A",
      label:
        locale === "id" ? "Architectural Decisions" : "Architectural Decisions",
      text: pick(caseStudy.decisions, locale),
    },
    {
      code: "D",
      label: locale === "id" ? "Execution & Delivery" : "Execution & Delivery",
      text: pick(caseStudy.execution, locale),
    },
    {
      code: "R",
      label: locale === "id" ? "Measured Results" : "Measured Results",
      text: pick(caseStudy.results, locale),
    },
  ];

  return (
    <Sheet
      open={Boolean(caseStudy)}
      onOpenChange={(open) => !open && onClose()}
    >
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl overflow-y-auto bg-white border-l border-zinc-200 p-0"
      >
        <div className="p-6 space-y-6">
          <SheetHeader className="p-0 space-y-2 text-left pr-8">
            <p className="font-mono text-xs text-zinc-500">
              {caseStudy.clientName} · {caseStudy.year}
            </p>
            <SheetTitle className="text-xl font-bold tracking-tight text-zinc-950">
              {pick(caseStudy.title, locale)}
            </SheetTitle>
            <SheetDescription className="text-sm text-zinc-600 leading-relaxed">
              {pick(caseStudy.summary, locale)}
            </SheetDescription>
          </SheetHeader>

          {caseStudy.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2.5">
              {caseStudy.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 p-3"
                >
                  <p className="font-mono text-[11px] text-zinc-500">
                    {pick(m.label, locale)}
                  </p>
                  <p className="text-lg font-extrabold tracking-tight text-zinc-950 mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          <Separator className="bg-zinc-200" />

          <div className="space-y-4">
            {cadrBlocks.map((block) => (
              <div
                key={block.code}
                className="rounded-lg border border-zinc-200 p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-zinc-950 text-white font-mono text-[11px] font-semibold flex items-center justify-center">
                    {block.code}
                  </span>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    {block.label}
                  </h4>
                </div>
                <p className="max-w-[65ch] text-sm text-zinc-700 leading-relaxed">
                  {block.text}
                </p>
              </div>
            ))}
          </div>

          {caseStudy.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 bg-zinc-50 font-mono text-xs text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <Button
              type="button"
              onClick={() => onInquire(caseStudy)}
              className="flex-1 bg-zinc-950 text-white hover:bg-zinc-800 h-10"
            >
              {locale === "id"
                ? "Diskusikan tantangan serupa"
                : "Discuss a similar challenge"}
            </Button>
            {caseStudy.liveUrl && (
              <a
                href={caseStudy.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 h-10 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
              >
                Live
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
