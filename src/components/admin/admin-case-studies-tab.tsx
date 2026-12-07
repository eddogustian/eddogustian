"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import {
  deleteCaseStudyAction,
  upsertCaseStudyAction,
} from "@/actions/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { CaseStudyData } from "@/types/portfolio";

function emptyCaseStudy(): Omit<CaseStudyData, "id"> {
  return {
    slug: "",
    clientName: "",
    year: "2026",
    title: { id: "", en: "" },
    summary: { id: "", en: "" },
    context: { id: "", en: "" },
    decisions: { id: "", en: "" },
    execution: { id: "", en: "" },
    results: { id: "", en: "" },
    metrics: [
      { label: { id: "Dampak", en: "Impact" }, value: "" },
    ],
    stack: [],
    liveUrl: "",
    sortOrder: 0,
    isPublished: true,
  };
}

export function AdminCaseStudiesTab({
  initialCaseStudies,
  onNotify,
  onRefresh,
}: {
  initialCaseStudies: CaseStudyData[];
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [editing, setEditing] = React.useState<(Omit<CaseStudyData, "id"> & { id?: string }) | null>(null);
  const [stackText, setStackText] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const openEditor = (cs?: CaseStudyData) => {
    const target = cs ? { ...cs, metrics: [...cs.metrics] } : emptyCaseStudy();
    setEditing(target);
    setStackText(target.stack.join(", "));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    const res = await upsertCaseStudyAction({
      ...editing,
      stack: stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setSaving(false);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setEditing(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus studi kasus ini?")) return;
    const res = await deleteCaseStudyAction(id);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-zinc-500">
          Kerangka C-A-D-R: Context · Architectural Decisions · Execution · Results
        </p>
        <Button
          type="button"
          onClick={() => openEditor()}
          className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 text-xs cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah Studi Kasus
        </Button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-zinc-300 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
            <h3 className="text-sm font-bold text-zinc-950">
              {editing.id ? "Edit Studi Kasus" : "Studi Kasus Baru"}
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
            <Input
              required
              placeholder="slug-studi-kasus"
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              className="h-9 text-xs font-mono"
            />
            <Input
              required
              placeholder="Client / Industri"
              value={editing.clientName}
              onChange={(e) =>
                setEditing({ ...editing, clientName: e.target.value })
              }
              className="h-9 text-xs"
            />
            <Input
              required
              placeholder="Tahun (2026)"
              value={editing.year}
              onChange={(e) => setEditing({ ...editing, year: e.target.value })}
              className="h-9 text-xs font-mono"
            />
            <div className="flex items-center gap-2">
              <Input
                type="number"
                value={editing.sortOrder}
                onChange={(e) =>
                  setEditing({ ...editing, sortOrder: Number(e.target.value) })
                }
                className="h-9 text-xs w-20"
              />
              <label className="flex items-center gap-1.5 text-xs">
                <input
                  type="checkbox"
                  checked={editing.isPublished}
                  onChange={(e) =>
                    setEditing({ ...editing, isPublished: e.target.checked })
                  }
                />
                Published
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[11px] text-zinc-500">Judul (ID) *</label>
              <Input
                required
                value={editing.title.id}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: { ...editing.title, id: e.target.value },
                  })
                }
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[11px] text-zinc-500">Title (EN) *</label>
              <Input
                required
                value={editing.title.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: { ...editing.title, en: e.target.value },
                  })
                }
                className="h-9 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[11px] text-zinc-500">Ringkasan (ID) *</label>
              <Textarea
                required
                rows={2}
                value={editing.summary.id}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    summary: { ...editing.summary, id: e.target.value },
                  })
                }
                className="text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[11px] text-zinc-500">Summary (EN) *</label>
              <Textarea
                required
                rows={2}
                value={editing.summary.en}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    summary: { ...editing.summary, en: e.target.value },
                  })
                }
                className="text-xs"
              />
            </div>
          </div>

          {(["context", "decisions", "execution", "results"] as const).map(
            (field) => (
              <div key={field} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] uppercase text-zinc-500">
                    {field} (ID) *
                  </label>
                  <Textarea
                    required
                    rows={2}
                    value={editing[field].id}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        [field]: { ...editing[field], id: e.target.value },
                      })
                    }
                    className="text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] uppercase text-zinc-500">
                    {field} (EN) *
                  </label>
                  <Textarea
                    required
                    rows={2}
                    value={editing[field].en}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        [field]: { ...editing[field], en: e.target.value },
                      })
                    }
                    className="text-xs"
                  />
                </div>
              </div>
            )
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-mono text-[11px] text-zinc-500">
                Metrik Dampak (maks 3)
              </label>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() =>
                  setEditing({
                    ...editing,
                    metrics: [
                      ...editing.metrics,
                      { label: { id: "", en: "" }, value: "" },
                    ],
                  })
                }
              >
                + Metrik
              </Button>
            </div>
            {editing.metrics.map((m, idx) => (
              <div key={idx} className="grid grid-cols-4 gap-2">
                <Input
                  placeholder="Label ID"
                  value={m.label.id}
                  onChange={(e) => {
                    const next = [...editing.metrics];
                    next[idx] = {
                      ...m,
                      label: { ...m.label, id: e.target.value },
                    };
                    setEditing({ ...editing, metrics: next });
                  }}
                  className="h-8 text-xs"
                />
                <Input
                  placeholder="Label EN"
                  value={m.label.en}
                  onChange={(e) => {
                    const next = [...editing.metrics];
                    next[idx] = {
                      ...m,
                      label: { ...m.label, en: e.target.value },
                    };
                    setEditing({ ...editing, metrics: next });
                  }}
                  className="h-8 text-xs"
                />
                <Input
                  placeholder="Nilai (-64%)"
                  value={m.value}
                  onChange={(e) => {
                    const next = [...editing.metrics];
                    next[idx] = { ...m, value: e.target.value };
                    setEditing({ ...editing, metrics: next });
                  }}
                  className="h-8 text-xs font-mono"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      metrics: editing.metrics.filter((_, i) => i !== idx),
                    })
                  }
                >
                  Hapus
                </Button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              placeholder="Stack (Laravel, PostgreSQL, Docker)"
              value={stackText}
              onChange={(e) => setStackText(e.target.value)}
              className="h-9 text-xs font-mono"
            />
            <Input
              placeholder="Live URL (opsional)"
              value={editing.liveUrl ?? ""}
              onChange={(e) =>
                setEditing({ ...editing, liveUrl: e.target.value })
              }
              className="h-9 text-xs"
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={saving}
              className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 px-4 text-xs"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Simpan Studi Kasus
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {initialCaseStudies.map((cs) => (
          <div
            key={cs.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 flex items-start justify-between gap-3"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-zinc-500">
                  {cs.clientName} · {cs.year}
                </span>
                {!cs.isPublished && (
                  <Badge variant="outline" className="text-[10px]">
                    Draft
                  </Badge>
                )}
              </div>
              <p className="text-sm font-bold text-zinc-950">{cs.title.id}</p>
              <p className="text-xs text-zinc-600 line-clamp-2">{cs.summary.id}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => openEditor(cs)}
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => handleDelete(cs.id)}
              >
                <Trash2 className="w-3.5 h-3.5 text-red-600" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
