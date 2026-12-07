"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";
import {
  deleteConsultationPackageAction,
  updateSiteConfigAction,
  upsertConsultationPackageAction,
} from "@/actions/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  ConsultationPackageData,
  ConsultationPageContent,
  SiteConfigData,
} from "@/types/portfolio";

function emptyPkg(): Omit<ConsultationPackageData, "id"> {
  return {
    slug: "",
    title: { id: "Konsultasi 1 Jam", en: "1-Hour Consultation" },
    durationLabel: { id: "1 Jam", en: "1 Hour" },
    sessionsLabel: { id: "1x Sesi · 60 menit", en: "1x Session · 60 mins" },
    minutes: 60,
    priceLabel: { id: "By Request", en: "By Request" },
    description: { id: "", en: "" },
    perks: { id: [], en: [] },
    isPopular: false,
    sortOrder: 0,
    isPublished: true,
  };
}

export function AdminConsultationTab({
  siteConfig,
  packages,
  onNotify,
  onRefresh,
}: {
  siteConfig: SiteConfigData;
  packages: ConsultationPackageData[];
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [cp, setCp] = React.useState<ConsultationPageContent>(
    siteConfig.consultationPageContent
  );
  const [prepId, setPrepId] = React.useState(
    siteConfig.consultationPageContent.prepChecklist.id.join("\n")
  );
  const [prepEn, setPrepEn] = React.useState(
    siteConfig.consultationPageContent.prepChecklist.en.join("\n")
  );
  const [delivId, setDelivId] = React.useState(
    siteConfig.consultationPageContent.deliverables.id.join("\n")
  );
  const [delivEn, setDelivEn] = React.useState(
    siteConfig.consultationPageContent.deliverables.en.join("\n")
  );
  const [savingPage, setSavingPage] = React.useState(false);

  const [editingPkg, setEditingPkg] = React.useState<
    (Omit<ConsultationPackageData, "id"> & { id?: string }) | null
  >(null);
  const [perksId, setPerksId] = React.useState("");
  const [perksEn, setPerksEn] = React.useState("");
  const [savingPkg, setSavingPkg] = React.useState(false);

  const openPkgEditor = (pkg?: ConsultationPackageData) => {
    const target = pkg ? { ...pkg } : emptyPkg();
    setEditingPkg(target);
    setPerksId((target.perks?.id ?? []).join("\n"));
    setPerksEn((target.perks?.en ?? []).join("\n"));
  };

  const handleSavePkg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    setSavingPkg(true);

    const res = await upsertConsultationPackageAction({
      ...editingPkg,
      perks: {
        id: perksId
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        en: perksEn
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
    });
    setSavingPkg(false);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setEditingPkg(null);
      onRefresh();
    }
  };

  const handleDeletePkg = async (id: string) => {
    if (!confirm("Hapus paket konsultasi ini?")) return;
    const res = await deleteConsultationPackageAction(id);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPage(true);

    const nextContent: ConsultationPageContent = {
      ...cp,
      prepChecklist: {
        id: prepId
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        en: prepEn
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
      deliverables: {
        id: delivId
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        en: delivEn
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };

    const res = await updateSiteConfigAction({
      ...siteConfig,
      consultationPageContent: nextContent,
    });
    setSavingPage(false);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  return (
    <div className="space-y-8">
      {/* 1. Consultation Packages CRUD */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-zinc-950">
              Paket Durasi Konsultasi 1-on-1
            </h3>
            <p className="text-xs text-zinc-500">
              Mengelola paket slot pada halaman /konsultasi & Beranda.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => openPkgEditor()}
            className="bg-zinc-950 text-white hover:bg-zinc-800 h-8 text-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Paket
          </Button>
        </div>

        {editingPkg && (
          <form
            onSubmit={handleSavePkg}
            className="rounded-lg border border-zinc-300 bg-zinc-50/70 p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <Input
                required
                placeholder="slug (2-jam)"
                value={editingPkg.slug}
                onChange={(e) =>
                  setEditingPkg({ ...editingPkg, slug: e.target.value })
                }
                className="h-8 text-xs font-mono bg-white"
              />
              <Input
                required
                type="number"
                placeholder="Menit (120)"
                value={editingPkg.minutes}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    minutes: Number(e.target.value),
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                type="number"
                placeholder="Urutan"
                value={editingPkg.sortOrder}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    sortOrder: Number(e.target.value),
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <div className="flex items-center gap-3 text-xs">
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={editingPkg.isPopular}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        isPopular: e.target.checked,
                      })
                    }
                  />
                  Recommended
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={editingPkg.isPublished}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        isPublished: e.target.checked,
                      })
                    }
                  />
                  Published
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Input
                required
                placeholder="Judul Paket (ID)"
                value={editingPkg.title.id}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    title: { ...editingPkg.title, id: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Package Title (EN)"
                value={editingPkg.title.en}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    title: { ...editingPkg.title, en: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Input
                required
                placeholder="Durasi ID (2 Jam)"
                value={editingPkg.durationLabel.id}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    durationLabel: {
                      ...editingPkg.durationLabel,
                      id: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Sesi ID (Bisa 2 sesi · 120 menit)"
                value={editingPkg.sessionsLabel.id}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    sessionsLabel: {
                      ...editingPkg.sessionsLabel,
                      id: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Harga ID (By Request)"
                value={editingPkg.priceLabel.id}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    priceLabel: {
                      ...editingPkg.priceLabel,
                      id: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Input
                required
                placeholder="Duration EN (2 Hours)"
                value={editingPkg.durationLabel.en}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    durationLabel: {
                      ...editingPkg.durationLabel,
                      en: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Sessions EN"
                value={editingPkg.sessionsLabel.en}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    sessionsLabel: {
                      ...editingPkg.sessionsLabel,
                      en: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Price EN (By Request)"
                value={editingPkg.priceLabel.en}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    priceLabel: {
                      ...editingPkg.priceLabel,
                      en: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Input
                placeholder="Deskripsi ID"
                value={editingPkg.description?.id ?? ""}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    description: {
                      id: e.target.value,
                      en: editingPkg.description?.en ?? "",
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                placeholder="Description EN"
                value={editingPkg.description?.en ?? ""}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    description: {
                      id: editingPkg.description?.id ?? "",
                      en: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Textarea
                rows={3}
                placeholder="Perks ID (1 per baris)"
                value={perksId}
                onChange={(e) => setPerksId(e.target.value)}
                className="text-xs font-mono bg-white"
              />
              <Textarea
                rows={3}
                placeholder="Perks EN (1 per line)"
                value={perksEn}
                onChange={(e) => setPerksEn(e.target.value)}
                className="text-xs font-mono bg-white"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingPkg(null)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={savingPkg}
                className="bg-zinc-950 text-white"
              >
                {savingPkg && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Simpan Paket
              </Button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-lg border border-zinc-200 p-3.5 flex items-start justify-between gap-2"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-950">
                  {pkg.title.id}
                </p>
                <p className="font-mono text-xs text-zinc-500">
                  {pkg.sessionsLabel.id} · {pkg.priceLabel.id}
                </p>
              </div>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => openPkgEditor(pkg)}
                >
                  <Pencil className="w-3 h-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleDeletePkg(pkg.id)}
                >
                  <Trash2 className="w-3 h-3 text-red-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Consultation Page Content (Hero, 4 Topics, Checklist, Deliverables) */}
      <form
        onSubmit={handleSavePage}
        className="rounded-xl border border-zinc-200 bg-white p-6 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-zinc-950">
              Konten Halaman /konsultasi (Topik & Checklist)
            </h3>
            <p className="text-xs text-zinc-500">
              Edit Hero, metadata bar, 4 topik bahasan, dan checklist persiapan/deliverables.
            </p>
          </div>
          <Button
            type="submit"
            disabled={savingPage}
            className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 px-4 text-xs cursor-pointer"
          >
            {savingPage ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Simpan Konten Konsultasi
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Hero Title ID"
            value={cp.heroTitle.id}
            onChange={(e) =>
              setCp({ ...cp, heroTitle: { ...cp.heroTitle, id: e.target.value } })
            }
            className="h-9 text-xs"
          />
          <Input
            placeholder="Hero Title EN"
            value={cp.heroTitle.en}
            onChange={(e) =>
              setCp({ ...cp, heroTitle: { ...cp.heroTitle, en: e.target.value } })
            }
            className="h-9 text-xs"
          />
          <Textarea
            rows={2}
            placeholder="Hero Subtitle ID"
            value={cp.heroSubtitle.id}
            onChange={(e) =>
              setCp({
                ...cp,
                heroSubtitle: { ...cp.heroSubtitle, id: e.target.value },
              })
            }
            className="text-xs"
          />
          <Textarea
            rows={2}
            placeholder="Hero Subtitle EN"
            value={cp.heroSubtitle.en}
            onChange={(e) =>
              setCp({
                ...cp,
                heroSubtitle: { ...cp.heroSubtitle, en: e.target.value },
              })
            }
            className="text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <Input
            placeholder="Host"
            value={cp.hostName}
            onChange={(e) => setCp({ ...cp, hostName: e.target.value })}
            className="h-8 text-xs"
          />
          <Input
            placeholder="Format ID"
            value={cp.formatLabel.id}
            onChange={(e) =>
              setCp({
                ...cp,
                formatLabel: { ...cp.formatLabel, id: e.target.value },
              })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Format EN"
            value={cp.formatLabel.en}
            onChange={(e) =>
              setCp({
                ...cp,
                formatLabel: { ...cp.formatLabel, en: e.target.value },
              })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Lang Label"
            value={cp.langLabel}
            onChange={(e) => setCp({ ...cp, langLabel: e.target.value })}
            className="h-8 text-xs font-mono"
          />
        </div>

        {/* 4 Topics */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs font-semibold text-zinc-700">
            Grid 2x2 Topik Bahasan (Topic 01 - 04)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cp.topics.map((topic, idx) => (
              <div
                key={topic.id}
                className="rounded-lg border border-zinc-200 p-3 space-y-2"
              >
                <div className="grid grid-cols-3 gap-2">
                  <Input
                    value={topic.number}
                    onChange={(e) => {
                      const next = [...cp.topics];
                      next[idx] = { ...topic, number: e.target.value };
                      setCp({ ...cp, topics: next });
                    }}
                    className="h-8 text-xs font-mono"
                  />
                  <Input
                    value={topic.title.id}
                    onChange={(e) => {
                      const next = [...cp.topics];
                      next[idx] = {
                        ...topic,
                        title: { ...topic.title, id: e.target.value },
                      };
                      setCp({ ...cp, topics: next });
                    }}
                    placeholder="Judul ID"
                    className="h-8 text-xs"
                  />
                  <Input
                    value={topic.title.en}
                    onChange={(e) => {
                      const next = [...cp.topics];
                      next[idx] = {
                        ...topic,
                        title: { ...topic.title, en: e.target.value },
                      };
                      setCp({ ...cp, topics: next });
                    }}
                    placeholder="Title EN"
                    className="h-8 text-xs"
                  />
                </div>
                <Textarea
                  rows={2}
                  value={topic.description.id}
                  onChange={(e) => {
                    const next = [...cp.topics];
                    next[idx] = {
                      ...topic,
                      description: { ...topic.description, id: e.target.value },
                    };
                    setCp({ ...cp, topics: next });
                  }}
                  placeholder="Deskripsi ID"
                  className="text-xs"
                />
                <Textarea
                  rows={2}
                  value={topic.description.en}
                  onChange={(e) => {
                    const next = [...cp.topics];
                    next[idx] = {
                      ...topic,
                      description: { ...topic.description, en: e.target.value },
                    };
                    setCp({ ...cp, topics: next });
                  }}
                  placeholder="Description EN"
                  className="text-xs"
                />
                <Input
                  value={topic.tags.join(", ")}
                  onChange={(e) => {
                    const next = [...cp.topics];
                    next[idx] = {
                      ...topic,
                      tags: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setCp({ ...cp, topics: next });
                  }}
                  placeholder="Tags (koma)"
                  className="h-8 text-xs font-mono"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Checklist & Deliverables */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-200">
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Checklist Persiapan (ID, 1 per baris)
            </label>
            <Textarea
              rows={4}
              value={prepId}
              onChange={(e) => setPrepId(e.target.value)}
              className="text-xs font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Prep Checklist (EN, 1 per line)
            </label>
            <Textarea
              rows={4}
              value={prepEn}
              onChange={(e) => setPrepEn(e.target.value)}
              className="text-xs font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Deliverables Setelah Sesi (ID, 1 per baris)
            </label>
            <Textarea
              rows={4}
              value={delivId}
              onChange={(e) => setDelivId(e.target.value)}
              className="text-xs font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Post-Session Deliverables (EN, 1 per line)
            </label>
            <Textarea
              rows={4}
              value={delivEn}
              onChange={(e) => setDelivEn(e.target.value)}
              className="text-xs font-mono"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
