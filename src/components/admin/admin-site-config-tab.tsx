"use client";

import * as React from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { updateSiteConfigAction } from "@/actions/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { LegalDocumentContent, SiteConfigData } from "@/types/portfolio";

function LegalDocumentEditor({
  title,
  doc,
  onChange,
}: {
  title: string;
  doc: LegalDocumentContent;
  onChange: (next: LegalDocumentContent) => void;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-zinc-950">{title}</h3>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() =>
            onChange({
              ...doc,
              sections: [
                ...doc.sections,
                {
                  number: `0${doc.sections.length + 1}`,
                  title: { id: "", en: "" },
                  body: { id: "", en: "" },
                },
              ],
            })
          }
        >
          <Plus className="w-3 h-3" />
          Tambah Seksi
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          placeholder="Judul (ID)"
          value={doc.title.id}
          onChange={(e) =>
            onChange({ ...doc, title: { ...doc.title, id: e.target.value } })
          }
          className="h-8 text-xs"
        />
        <Input
          placeholder="Title (EN)"
          value={doc.title.en}
          onChange={(e) =>
            onChange({ ...doc, title: { ...doc.title, en: e.target.value } })
          }
          className="h-8 text-xs"
        />
        <Input
          placeholder="Updated (ID)"
          value={doc.updatedAt.id}
          onChange={(e) =>
            onChange({
              ...doc,
              updatedAt: { ...doc.updatedAt, id: e.target.value },
            })
          }
          className="h-8 text-xs"
        />
        <Input
          placeholder="Updated (EN)"
          value={doc.updatedAt.en}
          onChange={(e) =>
            onChange({
              ...doc,
              updatedAt: { ...doc.updatedAt, en: e.target.value },
            })
          }
          className="h-8 text-xs"
        />
        <Textarea
          rows={2}
          placeholder="Intro (ID)"
          value={doc.intro.id}
          onChange={(e) =>
            onChange({ ...doc, intro: { ...doc.intro, id: e.target.value } })
          }
          className="text-xs"
        />
        <Textarea
          rows={2}
          placeholder="Intro (EN)"
          value={doc.intro.en}
          onChange={(e) =>
            onChange({ ...doc, intro: { ...doc.intro, en: e.target.value } })
          }
          className="text-xs"
        />
      </div>

      <div className="space-y-3">
        {doc.sections.map((sec, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-zinc-200 p-3 space-y-2 bg-zinc-50/40"
          >
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <Input
                value={sec.number}
                onChange={(e) => {
                  const next = [...doc.sections];
                  next[idx] = { ...sec, number: e.target.value };
                  onChange({ ...doc, sections: next });
                }}
                className="h-8 text-xs font-mono bg-white"
              />
              <Input
                placeholder="Judul Seksi (ID)"
                value={sec.title.id}
                onChange={(e) => {
                  const next = [...doc.sections];
                  next[idx] = {
                    ...sec,
                    title: { ...sec.title, id: e.target.value },
                  };
                  onChange({ ...doc, sections: next });
                }}
                className="h-8 text-xs bg-white"
              />
              <Input
                placeholder="Section Title (EN)"
                value={sec.title.en}
                onChange={(e) => {
                  const next = [...doc.sections];
                  next[idx] = {
                    ...sec,
                    title: { ...sec.title, en: e.target.value },
                  };
                  onChange({ ...doc, sections: next });
                }}
                className="h-8 text-xs bg-white"
              />
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() =>
                    onChange({
                      ...doc,
                      sections: doc.sections.filter((_, i) => i !== idx),
                    })
                  }
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-600" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Textarea
                rows={2}
                placeholder="Isi (ID)"
                value={sec.body.id}
                onChange={(e) => {
                  const next = [...doc.sections];
                  next[idx] = {
                    ...sec,
                    body: { ...sec.body, id: e.target.value },
                  };
                  onChange({ ...doc, sections: next });
                }}
                className="text-xs bg-white"
              />
              <Textarea
                rows={2}
                placeholder="Body (EN)"
                value={sec.body.en}
                onChange={(e) => {
                  const next = [...doc.sections];
                  next[idx] = {
                    ...sec,
                    body: { ...sec.body, en: e.target.value },
                  };
                  onChange({ ...doc, sections: next });
                }}
                className="text-xs bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSiteConfigTab({
  initialConfig,
  onNotify,
  onRefresh,
}: {
  initialConfig: SiteConfigData;
  onNotify: (ok: boolean, msg: string) => void;
  onRefresh: () => void;
}) {
  const [cfg, setCfg] = React.useState<SiteConfigData>(initialConfig);
  const [stackText, setStackText] = React.useState(
    initialConfig.coreStack.join(", ")
  );
  const [domainsText, setDomainsText] = React.useState(
    initialConfig.domains.map((d) => d.id).join(", ")
  );
  const [openHighlights, setOpenHighlights] = React.useState(
    initialConfig.openSourceData.highlights.join(", ")
  );
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload: SiteConfigData = {
      ...cfg,
      coreStack: stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      domains: domainsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => ({ id: s, en: s })),
      openSourceData: {
        ...cfg.openSourceData,
        highlights: openHighlights
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };

    const res = await updateSiteConfigAction(payload);
    setSaving(false);
    onNotify(res.ok, res.message);
    if (res.ok) onRefresh();
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-zinc-500">
          Kelola Hero (/), Intro 01, Open Source 05, Menu, Footer, serta halaman Legal (/privacy & /terms).
        </p>
        <Button
          type="submit"
          disabled={saving}
          className="bg-zinc-950 text-white hover:bg-zinc-800 h-9 px-4 text-xs cursor-pointer"
        >
          {saving ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          Simpan Profil, Hero & Legal
        </Button>
      </div>

      {/* Hero & Identity */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">
        <h3 className="text-sm font-bold text-zinc-950">Identitas & Hero</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Brand Navbar
            </label>
            <Input
              value={cfg.brandName}
              onChange={(e) => setCfg({ ...cfg, brandName: e.target.value })}
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Hero First Name (Hitam)
            </label>
            <Input
              value={cfg.heroFirstName}
              onChange={(e) =>
                setCfg({ ...cfg, heroFirstName: e.target.value })
              }
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[11px] text-zinc-500">
              Hero Last Name (Abu)
            </label>
            <Input
              value={cfg.heroLastName}
              onChange={(e) => setCfg({ ...cfg, heroLastName: e.target.value })}
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1 flex flex-col justify-end pb-2">
            <label className="flex items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                checked={cfg.isAvailable}
                onChange={(e) =>
                  setCfg({ ...cfg, isAvailable: e.target.checked })
                }
              />
              Status Emerald Aktif
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Role ID"
            value={cfg.role.id}
            onChange={(e) =>
              setCfg({ ...cfg, role: { ...cfg.role, id: e.target.value } })
            }
            className="h-9 text-xs"
          />
          <Input
            placeholder="Role EN"
            value={cfg.role.en}
            onChange={(e) =>
              setCfg({ ...cfg, role: { ...cfg.role, en: e.target.value } })
            }
            className="h-9 text-xs"
          />
          <Input
            placeholder="Availability Text ID"
            value={cfg.availabilityText.id}
            onChange={(e) =>
              setCfg({
                ...cfg,
                availabilityText: { ...cfg.availabilityText, id: e.target.value },
              })
            }
            className="h-9 text-xs"
          />
          <Input
            placeholder="Availability Text EN"
            value={cfg.availabilityText.en}
            onChange={(e) =>
              setCfg({
                ...cfg,
                availabilityText: { ...cfg.availabilityText, en: e.target.value },
              })
            }
            className="h-9 text-xs"
          />
          <Textarea
            rows={2}
            placeholder="Bio ID"
            value={cfg.bio.id}
            onChange={(e) =>
              setCfg({ ...cfg, bio: { ...cfg.bio, id: e.target.value } })
            }
            className="text-xs"
          />
          <Textarea
            rows={2}
            placeholder="Bio EN"
            value={cfg.bio.en}
            onChange={(e) =>
              setCfg({ ...cfg, bio: { ...cfg.bio, en: e.target.value } })
            }
            className="text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Core Stack Strip (koma)"
            value={stackText}
            onChange={(e) => setStackText(e.target.value)}
            className="h-9 text-xs font-mono"
          />
          <Input
            placeholder="Domain Strip (koma)"
            value={domainsText}
            onChange={(e) => setDomainsText(e.target.value)}
            className="h-9 text-xs font-mono"
          />
        </div>
      </div>

      {/* 3 Bento Metrics */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
        <h3 className="text-sm font-bold text-zinc-950">
          3-Column Bento Metrics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {cfg.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-zinc-200 p-3 space-y-2"
            >
              <Input
                placeholder="Label ID"
                value={m.label.id}
                onChange={(e) => {
                  const next = [...cfg.metrics];
                  next[idx] = { ...m, label: { ...m.label, id: e.target.value } };
                  setCfg({ ...cfg, metrics: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                placeholder="Label EN"
                value={m.label.en}
                onChange={(e) => {
                  const next = [...cfg.metrics];
                  next[idx] = { ...m, label: { ...m.label, en: e.target.value } };
                  setCfg({ ...cfg, metrics: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                placeholder="Angka (10+ yrs)"
                value={m.value}
                onChange={(e) => {
                  const next = [...cfg.metrics];
                  next[idx] = { ...m, value: e.target.value };
                  setCfg({ ...cfg, metrics: next });
                }}
                className="h-8 text-xs font-bold"
              />
              <Input
                placeholder="Subteks ID"
                value={m.subtext.id}
                onChange={(e) => {
                  const next = [...cfg.metrics];
                  next[idx] = {
                    ...m,
                    subtext: { ...m.subtext, id: e.target.value },
                  };
                  setCfg({ ...cfg, metrics: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                placeholder="Subtext EN"
                value={m.subtext.en}
                onChange={(e) => {
                  const next = [...cfg.metrics];
                  next[idx] = {
                    ...m,
                    subtext: { ...m.subtext, en: e.target.value },
                  };
                  setCfg({ ...cfg, metrics: next });
                }}
                className="h-8 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Section 01 Intro */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-950">Section 01 — Intro</h3>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() =>
              setCfg({
                ...cfg,
                introParagraphs: [...cfg.introParagraphs, { id: "", en: "" }],
              })
            }
          >
            <Plus className="w-3 h-3" />
            Paragraf
          </Button>
        </div>
        {cfg.introParagraphs.map((para, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Textarea
              rows={2}
              placeholder={`Paragraf ${idx + 1} (ID)`}
              value={para.id}
              onChange={(e) => {
                const next = [...cfg.introParagraphs];
                next[idx] = { ...para, id: e.target.value };
                setCfg({ ...cfg, introParagraphs: next });
              }}
              className="text-xs"
            />
            <div className="flex gap-2">
              <Textarea
                rows={2}
                placeholder={`Paragraph ${idx + 1} (EN)`}
                value={para.en}
                onChange={(e) => {
                  const next = [...cfg.introParagraphs];
                  next[idx] = { ...para, en: e.target.value };
                  setCfg({ ...cfg, introParagraphs: next });
                }}
                className="text-xs"
              />
              {cfg.introParagraphs.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() =>
                    setCfg({
                      ...cfg,
                      introParagraphs: cfg.introParagraphs.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-600" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Section 05 Open Source */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
        <h3 className="text-sm font-bold text-zinc-950">
          Section 05 — Open Source & Tools
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Judul ID"
            value={cfg.openSourceData.title.id}
            onChange={(e) =>
              setCfg({
                ...cfg,
                openSourceData: {
                  ...cfg.openSourceData,
                  title: { ...cfg.openSourceData.title, id: e.target.value },
                },
              })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Title EN"
            value={cfg.openSourceData.title.en}
            onChange={(e) =>
              setCfg({
                ...cfg,
                openSourceData: {
                  ...cfg.openSourceData,
                  title: { ...cfg.openSourceData.title, en: e.target.value },
                },
              })
            }
            className="h-8 text-xs"
          />
          <Textarea
            rows={2}
            value={cfg.openSourceData.description.id}
            onChange={(e) =>
              setCfg({
                ...cfg,
                openSourceData: {
                  ...cfg.openSourceData,
                  description: {
                    ...cfg.openSourceData.description,
                    id: e.target.value,
                  },
                },
              })
            }
            className="text-xs"
          />
          <Textarea
            rows={2}
            value={cfg.openSourceData.description.en}
            onChange={(e) =>
              setCfg({
                ...cfg,
                openSourceData: {
                  ...cfg.openSourceData,
                  description: {
                    ...cfg.openSourceData.description,
                    en: e.target.value,
                  },
                },
              })
            }
            className="text-xs"
          />
          <Input
            placeholder="Highlights (koma)"
            value={openHighlights}
            onChange={(e) => setOpenHighlights(e.target.value)}
            className="h-8 text-xs font-mono"
          />
          <Input
            placeholder="GitHub URL"
            value={cfg.openSourceData.githubUrl}
            onChange={(e) =>
              setCfg({
                ...cfg,
                openSourceData: {
                  ...cfg.openSourceData,
                  githubUrl: e.target.value,
                },
              })
            }
            className="h-8 text-xs"
          />
        </div>
      </div>

      {/* Nav Links, Socials, Contact & Footer */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">
        <h3 className="text-sm font-bold text-zinc-950">
          Menu Navigasi, Sosial Media, Kontak & Footer
        </h3>

        <div className="space-y-2">
          <label className="font-mono text-[11px] text-zinc-500">
            Menu Navigasi Topbar (produk, 1-on-1, resume)
          </label>
          {cfg.navLinks.map((nav, idx) => (
            <div key={nav.id} className="grid grid-cols-3 gap-2">
              <Input
                value={nav.label.id}
                onChange={(e) => {
                  const next = [...cfg.navLinks];
                  next[idx] = {
                    ...nav,
                    label: { ...nav.label, id: e.target.value },
                  };
                  setCfg({ ...cfg, navLinks: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                value={nav.label.en}
                onChange={(e) => {
                  const next = [...cfg.navLinks];
                  next[idx] = {
                    ...nav,
                    label: { ...nav.label, en: e.target.value },
                  };
                  setCfg({ ...cfg, navLinks: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                value={nav.href}
                onChange={(e) => {
                  const next = [...cfg.navLinks];
                  next[idx] = { ...nav, href: e.target.value };
                  setCfg({ ...cfg, navLinks: next });
                }}
                className="h-8 text-xs font-mono"
              />
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="font-mono text-[11px] text-zinc-500">
              Tautan Sosial Media (Instagram, Threads, TikTok, X, GitHub, LinkedIn)
            </label>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setCfg({
                  ...cfg,
                  socials: [
                    ...cfg.socials,
                    { platform: "", handle: "@", url: "https://" },
                  ],
                })
              }
            >
              <Plus className="w-3 h-3" />
              Sosial Media
            </Button>
          </div>
          {cfg.socials.map((soc, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1.5fr_auto] gap-2 items-center"
            >
              <Input
                placeholder="Platform (mis. TikTok)"
                value={soc.platform}
                onChange={(e) => {
                  const next = [...cfg.socials];
                  next[idx] = { ...soc, platform: e.target.value };
                  setCfg({ ...cfg, socials: next });
                }}
                className="h-8 text-xs"
              />
              <Input
                placeholder="@username"
                value={soc.handle}
                onChange={(e) => {
                  const next = [...cfg.socials];
                  next[idx] = { ...soc, handle: e.target.value };
                  setCfg({ ...cfg, socials: next });
                }}
                className="h-8 text-xs font-mono"
              />
              <Input
                placeholder="https://..."
                value={soc.url}
                onChange={(e) => {
                  const next = [...cfg.socials];
                  next[idx] = { ...soc, url: e.target.value };
                  setCfg({ ...cfg, socials: next });
                }}
                className="h-8 text-xs"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() =>
                  setCfg({
                    ...cfg,
                    socials: cfg.socials.filter((_, i) => i !== idx),
                  })
                }
                aria-label={`Hapus ${soc.platform || "sosial media"}`}
              >
                <Trash2 className="w-3.5 h-3.5 text-red-600" />
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <Input
            placeholder="Contact Email"
            value={cfg.contactEmail}
            onChange={(e) => setCfg({ ...cfg, contactEmail: e.target.value })}
            className="h-8 text-xs font-mono"
          />
          <Input
            placeholder="Floating Pill (ID)"
            value={cfg.floatingPillText.id}
            onChange={(e) =>
              setCfg({
                ...cfg,
                floatingPillText: { ...cfg.floatingPillText, id: e.target.value },
              })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Floating Pill (EN)"
            value={cfg.floatingPillText.en}
            onChange={(e) =>
              setCfg({
                ...cfg,
                floatingPillText: { ...cfg.floatingPillText, en: e.target.value },
              })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Footer Copyright"
            value={cfg.footerCopyright}
            onChange={(e) =>
              setCfg({ ...cfg, footerCopyright: e.target.value })
            }
            className="h-8 text-xs"
          />
          <Input
            placeholder="Release Version (v2026.12)"
            value={cfg.releaseVersion}
            onChange={(e) =>
              setCfg({ ...cfg, releaseVersion: e.target.value })
            }
            className="h-8 text-xs font-mono"
          />
          <Input
            placeholder="Location ID (Kota Bekasi)"
            value={cfg.locationText.id}
            onChange={(e) =>
              setCfg({
                ...cfg,
                locationText: { ...cfg.locationText, id: e.target.value },
              })
            }
            className="h-8 text-xs font-mono"
          />
          <Input
            placeholder="Location EN (Bekasi City)"
            value={cfg.locationText.en}
            onChange={(e) =>
              setCfg({
                ...cfg,
                locationText: { ...cfg.locationText, en: e.target.value },
              })
            }
            className="h-8 text-xs font-mono"
          />
        </div>
      </div>

      {/* Legal: Privacy & Terms */}
      <LegalDocumentEditor
        title="Halaman Legal: Kebijakan Privasi (/privacy & /en/privacy)"
        doc={cfg.privacyContent}
        onChange={(privacyContent) => setCfg({ ...cfg, privacyContent })}
      />

      <LegalDocumentEditor
        title="Halaman Legal: Ketentuan Layanan (/terms & /en/terms)"
        doc={cfg.termsContent}
        onChange={(termsContent) => setCfg({ ...cfg, termsContent })}
      />
    </form>
  );
}
