"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  deleteProductItemAction,
  upsertProductItemAction,
} from "@/actions/portfolio";
import { AdminCaseStudiesTab } from "@/components/admin/admin-case-studies-tab";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  CaseStudyData,
  ProductCategoryType,
  ProductItemData,
} from "@/types/portfolio";

const CATEGORIES: { value: ProductCategoryType; label: string }[] = [
  { value: "SERVICE", label: "Layanan & Audit (SERVICE)" },
  { value: "SAAS", label: "SaaS & Produk Digital (SAAS)" },
  { value: "TEMPLATE", label: "Boilerplate & Template (TEMPLATE)" },
  { value: "OPEN_SOURCE", label: "Open Source & Tools (OPEN_SOURCE)" },
];

function emptyProduct(
  category: ProductCategoryType = "SERVICE"
): Omit<ProductItemData, "id"> {
  return {
    slug: "",
    category,
    monogram: "PR",
    iconName: "Sparkles",
    title: { id: "", en: "" },
    badge: null,
    shortDesc: { id: "", en: "" },
    fullDesc: { id: "", en: "" },
    features: { id: [], en: [] },
    stack: [],
    priceLabel: null,
    externalUrl: "",
    ctaLabel: { id: "Diskusi proyek", en: "Discuss project" },
    isFeatured: true,
    sortOrder: 0,
    isPublished: true,
  };
}

export function AdminCatalogTab({
  initialProducts,
  initialCaseStudies,
  onNotify,
  onRefresh,
}: {
  initialProducts: ProductItemData[];
  initialCaseStudies: CaseStudyData[];
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [subView, setSubView] = React.useState<"products" | "cases">("products");
  const [filterCat, setFilterCat] = React.useState<ProductCategoryType | "ALL">(
    "ALL"
  );
  const [editing, setEditing] = React.useState<
    (Omit<ProductItemData, "id"> & { id?: string }) | null
  >(null);
  const [saving, setSaving] = React.useState(false);

  const [featuresIdText, setFeaturesIdText] = React.useState("");
  const [featuresEnText, setFeaturesEnText] = React.useState("");
  const [stackText, setStackText] = React.useState("");

  const openEditor = (item?: ProductItemData) => {
    const target = item
      ? { ...item }
      : emptyProduct(filterCat === "ALL" ? "SERVICE" : filterCat);
    setEditing(target);
    setFeaturesIdText((target.features?.id ?? []).join("\n"));
    setFeaturesEnText((target.features?.en ?? []).join("\n"));
    setStackText((target.stack ?? []).join(", "));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    const payload: Omit<ProductItemData, "id"> & { id?: string } = {
      ...editing,
      features: {
        id: featuresIdText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        en: featuresEnText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
      stack: stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      badge:
        editing.badge && (editing.badge.id || editing.badge.en)
          ? editing.badge
          : null,
      priceLabel:
        editing.priceLabel && (editing.priceLabel.id || editing.priceLabel.en)
          ? editing.priceLabel
          : null,
      ctaLabel:
        editing.ctaLabel && (editing.ctaLabel.id || editing.ctaLabel.en)
          ? editing.ctaLabel
          : null,
    };

    const res = await upsertProductItemAction(payload);
    setSaving(false);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setEditing(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus item produk ini?")) return;
    const res = await deleteProductItemAction(id);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const filtered =
    filterCat === "ALL"
      ? initialProducts
      : initialProducts.filter((p) => p.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubView("products")}
            className={`px-3 py-1.5 rounded-md font-mono text-xs border cursor-pointer ${
              subView === "products"
                ? "bg-zinc-950 text-white border-zinc-950"
                : "bg-white text-zinc-600 border-zinc-200"
            }`}
          >
            Katalog Produk ({initialProducts.length})
          </button>
          <button
            type="button"
            onClick={() => setSubView("cases")}
            className={`px-3 py-1.5 rounded-md font-mono text-xs border cursor-pointer ${
              subView === "cases"
                ? "bg-zinc-950 text-white border-zinc-950"
                : "bg-white text-zinc-600 border-zinc-200"
            }`}
          >
            Studi Kasus C-A-D-R ({initialCaseStudies.length})
          </button>
        </div>
      </div>

      {subView === "cases" ? (
        <AdminCaseStudiesTab
          initialCaseStudies={initialCaseStudies}
          onNotify={onNotify}
          onRefresh={onRefresh}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterCat("ALL")}
                className={`px-3 py-1.5 rounded-md font-mono text-xs border cursor-pointer ${
                  filterCat === "ALL"
                    ? "bg-zinc-950 text-white border-zinc-950"
                    : "bg-white text-zinc-600 border-zinc-200 hover:text-zinc-950"
                }`}
              >
                Semua ({initialProducts.length})
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setFilterCat(c.value)}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs border cursor-pointer ${
                    filterCat === c.value
                      ? "bg-zinc-950 text-white border-zinc-950"
                      : "bg-white text-zinc-600 border-zinc-200 hover:text-zinc-950"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <Button
              type="button"
              onClick={() => openEditor()}
              className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 text-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Produk / Layanan
            </Button>
          </div>

          {editing && (
            <form
              onSubmit={handleSave}
              className="rounded-xl border border-zinc-300 bg-white p-6 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                <h3 className="text-sm font-bold text-zinc-950">
                  {editing.id ? "Edit Produk / Layanan" : "Produk / Layanan Baru"}
                </h3>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditing(null)}
                >
                  Batal
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-zinc-500">
                    Kategori
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as ProductCategoryType,
                      })
                    }
                    className="w-full h-9 rounded-md border border-zinc-200 px-2.5 text-xs bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-zinc-500">
                    Slug *
                  </label>
                  <Input
                    required
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    placeholder="architecture-system-audit"
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-zinc-500">
                    Monogram (2-3 huruf)
                  </label>
                  <Input
                    required
                    maxLength={3}
                    value={editing.monogram}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        monogram: e.target.value.toUpperCase(),
                      })
                    }
                    className="h-9 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-zinc-500">
                    Urutan & Visibilitas
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Input
                      type="number"
                      value={editing.sortOrder}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          sortOrder: Number(e.target.value),
                        })
                      }
                      className="h-9 text-xs w-16"
                    />
                    <label className="flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        checked={editing.isFeatured}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            isFeatured: e.target.checked,
                          })
                        }
                      />
                      Unggulan Home
                    </label>
                    <label className="flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        checked={editing.isPublished}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            isPublished: e.target.checked,
                          })
                        }
                      />
                      Published
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  required
                  placeholder="Judul (ID) *"
                  value={editing.title.id}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: { ...editing.title, id: e.target.value },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  required
                  placeholder="Title (EN) *"
                  value={editing.title.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: { ...editing.title, en: e.target.value },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="Badge Opsional (ID)"
                  value={editing.badge?.id ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      badge: {
                        id: e.target.value,
                        en: editing.badge?.en ?? "",
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="Optional Badge (EN)"
                  value={editing.badge?.en ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      badge: {
                        id: editing.badge?.id ?? "",
                        en: e.target.value,
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Textarea
                  required
                  rows={2}
                  placeholder="Deskripsi Singkat Kartu (ID) *"
                  value={editing.shortDesc.id}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      shortDesc: { ...editing.shortDesc, id: e.target.value },
                    })
                  }
                  className="text-xs"
                />
                <Textarea
                  required
                  rows={2}
                  placeholder="Short Card Description (EN) *"
                  value={editing.shortDesc.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      shortDesc: { ...editing.shortDesc, en: e.target.value },
                    })
                  }
                  className="text-xs"
                />
                <Textarea
                  required
                  rows={3}
                  placeholder="Detail Drawer (ID) *"
                  value={editing.fullDesc.id}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      fullDesc: { ...editing.fullDesc, id: e.target.value },
                    })
                  }
                  className="text-xs"
                />
                <Textarea
                  required
                  rows={3}
                  placeholder="Drawer Details (EN) *"
                  value={editing.fullDesc.en}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      fullDesc: { ...editing.fullDesc, en: e.target.value },
                    })
                  }
                  className="text-xs"
                />
                <Textarea
                  rows={3}
                  placeholder="Deliverables (ID, 1 per baris)"
                  value={featuresIdText}
                  onChange={(e) => setFeaturesIdText(e.target.value)}
                  className="text-xs font-mono"
                />
                <Textarea
                  rows={3}
                  placeholder="Deliverables (EN, 1 per line)"
                  value={featuresEnText}
                  onChange={(e) => setFeaturesEnText(e.target.value)}
                  className="text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Input
                  placeholder="Stack (pisahkan koma)"
                  value={stackText}
                  onChange={(e) => setStackText(e.target.value)}
                  className="h-9 text-xs font-mono"
                />
                <Input
                  placeholder="Harga / Format (ID)"
                  value={editing.priceLabel?.id ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      priceLabel: {
                        id: e.target.value,
                        en: editing.priceLabel?.en ?? "",
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="Price / Format (EN)"
                  value={editing.priceLabel?.en ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      priceLabel: {
                        id: editing.priceLabel?.id ?? "",
                        en: e.target.value,
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="External URL (opsional, https://...)"
                  value={editing.externalUrl ?? ""}
                  onChange={(e) =>
                    setEditing({ ...editing, externalUrl: e.target.value })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="CTA Label (ID)"
                  value={editing.ctaLabel?.id ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      ctaLabel: {
                        id: e.target.value,
                        en: editing.ctaLabel?.en ?? "",
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
                <Input
                  placeholder="CTA Label (EN)"
                  value={editing.ctaLabel?.en ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      ctaLabel: {
                        id: editing.ctaLabel?.id ?? "",
                        en: e.target.value,
                      },
                    })
                  }
                  className="h-9 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={saving}
                  className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 px-4 text-xs"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Simpan & Revalidate
                </Button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-200 bg-white p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.monogram}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700">
                        {item.category}
                      </span>
                      {item.isFeatured && (
                        <Badge className="text-[10px] bg-zinc-900 text-white">
                          Featured
                        </Badge>
                      )}
                      {!item.isPublished && (
                        <Badge variant="outline" className="text-[10px]">
                          Draft
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm font-bold text-zinc-950 truncate">
                      {item.title.id}
                    </p>
                    <p className="text-xs text-zinc-500 line-clamp-2">
                      {item.shortDesc.id}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => openEditor(item)}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
