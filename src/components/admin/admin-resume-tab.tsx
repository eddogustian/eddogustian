"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";
import {
  deleteResumeEducationAction,
  deleteResumeExperienceAction,
  updateSiteConfigAction,
  upsertResumeEducationAction,
  upsertResumeExperienceAction,
} from "@/actions/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  NotableProjectItem,
  ResumeEducationData,
  ResumeExperienceData,
  SiteConfigData,
  TechnicalSkillGroup,
} from "@/types/portfolio";

function emptyExp(): Omit<ResumeExperienceData, "id"> {
  return {
    role: { id: "", en: "" },
    company: "",
    employmentType: { id: "Full-time", en: "Full-time" },
    location: "Jakarta, ID",
    period: { id: "2024 — Sekarang", en: "2024 — Present" },
    description: { id: "", en: "" },
    techStack: [],
    sortOrder: 0,
    isVisible: true,
  };
}

function emptyEdu(): Omit<ResumeEducationData, "id"> {
  return {
    degree: { id: "", en: "" },
    institution: "",
    period: "",
    note: { id: "", en: "" },
    sortOrder: 0,
  };
}

export function AdminResumeTab({
  siteConfig,
  experiences,
  educations,
  onNotify,
  onRefresh,
}: {
  siteConfig: SiteConfigData;
  experiences: ResumeExperienceData[];
  educations: ResumeEducationData[];
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [editingExp, setEditingExp] = React.useState<
    (Omit<ResumeExperienceData, "id"> & { id?: string }) | null
  >(null);
  const [expStackText, setExpStackText] = React.useState("");
  const [savingExp, setSavingExp] = React.useState(false);

  const [editingEdu, setEditingEdu] = React.useState<
    (Omit<ResumeEducationData, "id"> & { id?: string }) | null
  >(null);
  const [savingEdu, setSavingEdu] = React.useState(false);

  const [resumePdfUrl, setResumePdfUrl] = React.useState(
    siteConfig.resumePdfUrl
  );
  const [resumeSummary, setResumeSummary] = React.useState(
    siteConfig.resumeSummary
  );
  const [skills, setSkills] = React.useState<TechnicalSkillGroup[]>(
    siteConfig.technicalSkills
  );
  const [notable, setNotable] = React.useState<NotableProjectItem[]>(
    siteConfig.resumeNotableProjects
  );
  const [savingMeta, setSavingMeta] = React.useState(false);

  const openExp = (item?: ResumeExperienceData) => {
    const target = item ? { ...item } : emptyExp();
    setEditingExp(target);
    setExpStackText((target.techStack ?? []).join(", "));
  };

  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp) return;
    setSavingExp(true);
    const res = await upsertResumeExperienceAction({
      ...editingExp,
      techStack: expStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setSavingExp(false);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setEditingExp(null);
      onRefresh();
    }
  };

  const handleDeleteExp = async (id: string) => {
    if (!confirm("Hapus riwayat pengalaman ini?")) return;
    const res = await deleteResumeExperienceAction(id);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu) return;
    setSavingEdu(true);
    const res = await upsertResumeEducationAction(editingEdu);
    setSavingEdu(false);
    onNotify(res.ok, res.message);
    if (res.ok) {
      setEditingEdu(null);
      onRefresh();
    }
  };

  const handleDeleteEdu = async (id: string) => {
    if (!confirm("Hapus riwayat pendidikan ini?")) return;
    const res = await deleteResumeEducationAction(id);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  const handleSaveResumeMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingMeta(true);
    const res = await updateSiteConfigAction({
      ...siteConfig,
      resumePdfUrl,
      resumeSummary,
      technicalSkills: skills,
      resumeNotableProjects: notable,
    });
    setSavingMeta(false);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  return (
    <div className="space-y-8">
      {/* 1. Resume Experience CRUD */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-zinc-950">
              Pengalaman Kerja (ResumeExperience)
            </h3>
            <p className="text-xs text-zinc-500">
              Jika lebih dari 4 item, /resume otomatis menampilkan tombol &quot;Tampilkan pengalaman sebelumnya&quot;.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => openExp()}
            className="bg-zinc-950 text-white hover:bg-zinc-800 h-8 text-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Pengalaman
          </Button>
        </div>

        {editingExp && (
          <form
            onSubmit={handleSaveExp}
            className="rounded-lg border border-zinc-300 bg-zinc-50/70 p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <Input
                required
                placeholder="Perusahaan"
                value={editingExp.company}
                onChange={(e) =>
                  setEditingExp({ ...editingExp, company: e.target.value })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Lokasi (Jakarta, ID)"
                value={editingExp.location}
                onChange={(e) =>
                  setEditingExp({ ...editingExp, location: e.target.value })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                type="number"
                placeholder="Urutan"
                value={editingExp.sortOrder}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    sortOrder: Number(e.target.value),
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editingExp.isVisible}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      isVisible: e.target.checked,
                    })
                  }
                />
                Visible on /resume
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Input
                required
                placeholder="Jabatan (ID)"
                value={editingExp.role.id}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    role: { ...editingExp.role, id: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Role (EN)"
                value={editingExp.role.en}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    role: { ...editingExp.role, en: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Tipe (ID, e.g. Full-time)"
                value={editingExp.employmentType.id}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    employmentType: {
                      ...editingExp.employmentType,
                      id: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Type (EN, e.g. Full-time)"
                value={editingExp.employmentType.en}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    employmentType: {
                      ...editingExp.employmentType,
                      en: e.target.value,
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Periode (ID, e.g. 2023 — Sekarang)"
                value={editingExp.period.id}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    period: { ...editingExp.period, id: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Period (EN, e.g. 2023 — Present)"
                value={editingExp.period.en}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    period: { ...editingExp.period, en: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Textarea
                required
                rows={2}
                placeholder="Deskripsi pencapaian (ID)"
                value={editingExp.description.id}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    description: {
                      ...editingExp.description,
                      id: e.target.value,
                    },
                  })
                }
                className="text-xs bg-white"
              />
              <Textarea
                required
                rows={2}
                placeholder="Achievement description (EN)"
                value={editingExp.description.en}
                onChange={(e) =>
                  setEditingExp({
                    ...editingExp,
                    description: {
                      ...editingExp.description,
                      en: e.target.value,
                    },
                  })
                }
                className="text-xs bg-white"
              />
            </div>

            <Input
              placeholder="Tech Stack (pisahkan koma)"
              value={expStackText}
              onChange={(e) => setExpStackText(e.target.value)}
              className="h-8 text-xs font-mono bg-white"
            />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingExp(null)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={savingExp}
                className="bg-zinc-950 text-white"
              >
                {savingExp && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Simpan Pengalaman
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-lg border border-zinc-200 p-3.5 flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-zinc-950">
                    {exp.role.id}
                  </span>
                  {!exp.isVisible && (
                    <Badge variant="outline" className="text-[10px]">
                      Hidden
                    </Badge>
                  )}
                </div>
                <p className="font-mono text-xs text-zinc-500">
                  {exp.company} · {exp.period.id} · {exp.location}
                </p>
              </div>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => openExp(exp)}
                >
                  <Pencil className="w-3 h-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleDeleteExp(exp.id)}
                >
                  <Trash2 className="w-3 h-3 text-red-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Resume Education CRUD */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-950">
            Pendidikan Formal (ResumeEducation)
          </h3>
          <Button
            type="button"
            size="sm"
            onClick={() => setEditingEdu(emptyEdu())}
            className="bg-zinc-950 text-white hover:bg-zinc-800 h-8 text-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Pendidikan
          </Button>
        </div>

        {editingEdu && (
          <form
            onSubmit={handleSaveEdu}
            className="rounded-lg border border-zinc-300 bg-zinc-50/70 p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Input
                required
                placeholder="Institusi"
                value={editingEdu.institution}
                onChange={(e) =>
                  setEditingEdu({ ...editingEdu, institution: e.target.value })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Periode (2011 — 2015)"
                value={editingEdu.period}
                onChange={(e) =>
                  setEditingEdu({ ...editingEdu, period: e.target.value })
                }
                className="h-8 text-xs font-mono bg-white"
              />
              <Input
                type="number"
                placeholder="Urutan"
                value={editingEdu.sortOrder}
                onChange={(e) =>
                  setEditingEdu({
                    ...editingEdu,
                    sortOrder: Number(e.target.value),
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Gelar (ID)"
                value={editingEdu.degree.id}
                onChange={(e) =>
                  setEditingEdu({
                    ...editingEdu,
                    degree: { ...editingEdu.degree, id: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                required
                placeholder="Degree (EN)"
                value={editingEdu.degree.en}
                onChange={(e) =>
                  setEditingEdu({
                    ...editingEdu,
                    degree: { ...editingEdu.degree, en: e.target.value },
                  })
                }
                className="h-8 text-xs bg-white"
              />
              <Input
                placeholder="Catatan (ID)"
                value={editingEdu.note?.id ?? ""}
                onChange={(e) =>
                  setEditingEdu({
                    ...editingEdu,
                    note: {
                      id: e.target.value,
                      en: editingEdu.note?.en ?? "",
                    },
                  })
                }
                className="h-8 text-xs bg-white"
              />
            </div>
            <Input
              placeholder="Note (EN)"
              value={editingEdu.note?.en ?? ""}
              onChange={(e) =>
                setEditingEdu({
                  ...editingEdu,
                  note: {
                    id: editingEdu.note?.id ?? "",
                    en: e.target.value,
                  },
                })
              }
              className="h-8 text-xs bg-white"
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setEditingEdu(null)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={savingEdu}
                className="bg-zinc-950 text-white"
              >
                {savingEdu && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Simpan Pendidikan
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-2.5">
          {educations.map((edu) => (
            <div
              key={edu.id}
              className="rounded-lg border border-zinc-200 p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-bold text-zinc-950">{edu.degree.id}</p>
                <p className="font-mono text-xs text-zinc-500">
                  {edu.institution} · {edu.period}
                </p>
              </div>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setEditingEdu({ ...edu })}
                >
                  <Pencil className="w-3 h-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleDeleteEdu(edu.id)}
                >
                  <Trash2 className="w-3 h-3 text-red-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Resume Summary, PDF URL, Technical Skills & Notable Projects */}
      <form
        onSubmit={handleSaveResumeMeta}
        className="rounded-xl border border-zinc-200 bg-white p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-zinc-950">
              Ringkasan CV, Link PDF, Keahlian Teknis & Proyek Sorotan
            </h3>
            <p className="text-xs text-zinc-500">
              Disimpan ke SiteConfig (resumeSummary, resumePdfUrl, technicalSkills, resumeNotableProjects).
            </p>
          </div>
          <Button
            type="submit"
            disabled={savingMeta}
            className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 px-4 text-xs cursor-pointer"
          >
            {savingMeta ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Simpan Data Resume
          </Button>
        </div>

        <div className="space-y-1">
          <label className="font-mono text-[11px] text-zinc-500">
            URL Unduh CV PDF (default: /Eddo&apos;sCV.pdf)
          </label>
          <Input
            value={resumePdfUrl}
            onChange={(e) => setResumePdfUrl(e.target.value)}
            className="h-9 text-xs font-mono"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Textarea
            rows={3}
            placeholder="Ringkasan Profil (ID)"
            value={resumeSummary.id}
            onChange={(e) =>
              setResumeSummary({ ...resumeSummary, id: e.target.value })
            }
            className="text-xs"
          />
          <Textarea
            rows={3}
            placeholder="Summary Paragraph (EN)"
            value={resumeSummary.en}
            onChange={(e) =>
              setResumeSummary({ ...resumeSummary, en: e.target.value })
            }
            className="text-xs"
          />
        </div>

        {/* Technical Skills */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs font-semibold text-zinc-700">
              Kelompok Keahlian Teknis
            </h4>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setSkills([
                  ...skills,
                  {
                    id: `skill-${Date.now()}`,
                    category: { id: "Kategori Baru", en: "New Category" },
                    items: [],
                  },
                ])
              }
            >
              + Kategori Skill
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skills.map((grp, idx) => (
              <div
                key={grp.id}
                className="rounded-lg border border-zinc-200 p-3 space-y-2"
              >
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={grp.category.id}
                    onChange={(e) => {
                      const next = [...skills];
                      next[idx] = {
                        ...grp,
                        category: { ...grp.category, id: e.target.value },
                      };
                      setSkills(next);
                    }}
                    className="h-8 text-xs"
                  />
                  <Input
                    value={grp.category.en}
                    onChange={(e) => {
                      const next = [...skills];
                      next[idx] = {
                        ...grp,
                        category: { ...grp.category, en: e.target.value },
                      };
                      setSkills(next);
                    }}
                    className="h-8 text-xs"
                  />
                </div>
                <Input
                  value={grp.items.join(", ")}
                  onChange={(e) => {
                    const next = [...skills];
                    next[idx] = {
                      ...grp,
                      items: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setSkills(next);
                  }}
                  placeholder="Skills (koma)"
                  className="h-8 text-xs font-mono"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notable Projects */}
        <div className="space-y-2.5 pt-2 border-t border-zinc-200">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs font-semibold text-zinc-700">
              Proyek Tambahan & Sorotan (Section 04 /resume)
            </h4>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setNotable([
                  ...notable,
                  {
                    id: `np-${Date.now()}`,
                    title: { id: "", en: "" },
                    year: "2026",
                    description: { id: "", en: "" },
                    stack: [],
                    url: null,
                  },
                ])
              }
            >
              + Proyek Sorotan
            </Button>
          </div>
          {notable.map((proj, idx) => (
            <div
              key={proj.id}
              className="rounded-lg border border-zinc-200 p-3 space-y-2 bg-zinc-50/40"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <Input
                  placeholder="Judul ID"
                  value={proj.title.id}
                  onChange={(e) => {
                    const next = [...notable];
                    next[idx] = {
                      ...proj,
                      title: { ...proj.title, id: e.target.value },
                    };
                    setNotable(next);
                  }}
                  className="h-8 text-xs bg-white"
                />
                <Input
                  placeholder="Title EN"
                  value={proj.title.en}
                  onChange={(e) => {
                    const next = [...notable];
                    next[idx] = {
                      ...proj,
                      title: { ...proj.title, en: e.target.value },
                    };
                    setNotable(next);
                  }}
                  className="h-8 text-xs bg-white"
                />
                <Input
                  placeholder="Tahun"
                  value={proj.year}
                  onChange={(e) => {
                    const next = [...notable];
                    next[idx] = { ...proj, year: e.target.value };
                    setNotable(next);
                  }}
                  className="h-8 text-xs font-mono bg-white"
                />
                <div className="flex gap-1">
                  <Input
                    placeholder="URL (opsional)"
                    value={proj.url ?? ""}
                    onChange={(e) => {
                      const next = [...notable];
                      next[idx] = { ...proj, url: e.target.value || null };
                      setNotable(next);
                    }}
                    className="h-8 text-xs bg-white"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() =>
                      setNotable(notable.filter((_, i) => i !== idx))
                    }
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Input
                  placeholder="Deskripsi ID"
                  value={proj.description.id}
                  onChange={(e) => {
                    const next = [...notable];
                    next[idx] = {
                      ...proj,
                      description: { ...proj.description, id: e.target.value },
                    };
                    setNotable(next);
                  }}
                  className="h-8 text-xs bg-white"
                />
                <Input
                  placeholder="Description EN"
                  value={proj.description.en}
                  onChange={(e) => {
                    const next = [...notable];
                    next[idx] = {
                      ...proj,
                      description: { ...proj.description, en: e.target.value },
                    };
                    setNotable(next);
                  }}
                  className="h-8 text-xs bg-white"
                />
              </div>
              <Input
                placeholder="Stack (koma)"
                value={proj.stack.join(", ")}
                onChange={(e) => {
                  const next = [...notable];
                  next[idx] = {
                    ...proj,
                    stack: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  };
                  setNotable(next);
                }}
                className="h-8 text-xs font-mono bg-white"
              />
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}
