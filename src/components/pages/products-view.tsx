"use client";

import * as React from "react";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductDetailDrawer } from "@/components/portfolio/detail-drawers";
import { ProductCard } from "@/components/portfolio/editorial-primitives";
import { HeroGridBackdrop } from "@/components/portfolio/hero-grid-backdrop";
import { localeHref } from "@/lib/i18n-routes";
import type {
  DynamicPortfolioPayload,
  Locale,
  ProductCategoryType,
  ProductItemData,
} from "@/types/portfolio";

type FilterValue = "ALL" | ProductCategoryType;

function ProductsCatalogInner({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get("category") as FilterValue | null;

  const validCats: FilterValue[] = [
    "ALL",
    "SERVICE",
    "SAAS",
    "TEMPLATE",
    "OPEN_SOURCE",
  ];
  const [filter, setFilter] = React.useState<FilterValue>(
    initialCatParam && validCats.includes(initialCatParam)
      ? initialCatParam
      : "ALL"
  );
  const [activeProduct, setActiveProduct] =
    React.useState<ProductItemData | null>(null);

  React.useEffect(() => {
    if (initialCatParam && validCats.includes(initialCatParam)) {
      setFilter(initialCatParam);
    }
  }, [initialCatParam]);

  const filterTabs: { value: FilterValue; label: { id: string; en: string } }[] =
    [
      { value: "ALL", label: { id: "Semua", en: "All" } },
      {
        value: "SERVICE",
        label: { id: "Layanan & Audit", en: "Services & Audits" },
      },
      {
        value: "SAAS",
        label: { id: "SaaS & Produk Digital", en: "SaaS & Digital Products" },
      },
      {
        value: "TEMPLATE",
        label: { id: "Boilerplate & Template", en: "Boilerplates & Templates" },
      },
      {
        value: "OPEN_SOURCE",
        label: { id: "Open Source & Tools", en: "Open Source & Tools" },
      },
    ];

  const filtered =
    filter === "ALL"
      ? data.products
      : data.products.filter((p) => p.category === filter);

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <section className="relative hero-grid-section space-y-4">
        <HeroGridBackdrop />
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Catalog
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
          {locale === "id" ? "Produk & Layanan." : "Products & Services."}
        </h1>
        <p className="text-base text-zinc-600 max-w-[65ch] leading-relaxed">
          {locale === "id"
            ? "Kumpulan layanan audit arsitektur, produk SaaS digital, boilerplate siap produksi, dan utilitas open source."
            : "A curated catalog of architecture audits, digital SaaS products, production-ready boilerplates, and open-source utilities."}
        </p>
      </section>

      {/* Interactive Category Filter Tabs */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-4">
          {filterTabs.map((tab) => {
            const count =
              tab.value === "ALL"
                ? data.products.length
                : data.products.filter((p) => p.category === tab.value).length;
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"
                }`}
              >
                <span>{tab.label[locale]}</span>
                <span
                  className={`text-[10px] ${
                    active ? "text-zinc-300" : "text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center font-mono text-xs text-zinc-500">
            {locale === "id"
              ? "Belum ada produk pada kategori ini."
              : "No products found in this category."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                locale={locale}
                onLearnMore={setActiveProduct}
              />
            ))}
          </div>
        )}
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
    </div>
  );
}

export function ProductsView({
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
          {locale === "id" ? "Memuat katalog..." : "Loading catalog..."}
        </div>
      }
    >
      <ProductsCatalogInner locale={locale} data={data} />
    </Suspense>
  );
}
