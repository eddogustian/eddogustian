"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Download } from "lucide-react";
import { SectionHeader } from "@/components/portfolio/editorial-primitives";
import { HeroGridBackdrop } from "@/components/portfolio/hero-grid-backdrop";
import { Button } from "@/components/ui/button";
import { tLoc } from "@/lib/i18n-routes";
import type { DynamicPortfolioPayload, Locale } from "@/types/portfolio";

export function ResumeView({
  locale,
  data,
}: {
  locale: Locale;
  data: DynamicPortfolioPayload;
}) {
  const { siteConfig, experiences, educations } = data;
  const [showAllExp, setShowAllExp] = React.useState(false);

  const visibleExperiences = showAllExp
    ? experiences
    : experiences.slice(0, 4);
  const hasMoreExp = experiences.length > 4;

  return (
    <div className="space-y-16">
      {/* Hero Resume */}
      <section className="relative hero-grid-section space-y-5">
        <HeroGridBackdrop />
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Curriculum Vitae
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
              Resume {siteConfig.brandName}.
            </h1>
            <p className="text-base text-zinc-600 max-w-[65ch] leading-relaxed">
              {tLoc(siteConfig.bio, locale)}
            </p>
          </div>

          <a
            href={
              siteConfig.resumePdfUrl.startsWith("/")
                ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${siteConfig.resumePdfUrl}`
                : siteConfig.resumePdfUrl
            }
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 h-10 text-xs font-medium text-white hover:bg-zinc-800 transition-colors shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            {locale === "id" ? "Unduh PDF" : "Download PDF"}
          </a>
        </div>

        {/* Metadata Strip */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700">
            <span className="text-zinc-400 mr-1.5">BASED:</span>
            {tLoc(siteConfig.locationText, locale)}
          </span>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 hover:border-zinc-300"
          >
            <span className="text-zinc-400 mr-1.5">EMAIL:</span>
            {siteConfig.contactEmail}
          </a>
          <span className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700">
            <span className="text-zinc-400 mr-1.5">SITE:</span>
            eddogustian.com
          </span>
        </div>
      </section>

      {/* 01 - Ringkasan */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "01",
            title: { id: "Ringkasan", en: "Summary" },
            subtitle: { id: "in one paragraph", en: "in one paragraph" },
          }}
          locale={locale}
        />
        <p className="text-[15px] sm:text-base text-zinc-700 leading-relaxed max-w-[65ch]">
          {tLoc(siteConfig.resumeSummary, locale)}
        </p>
      </section>

      {/* 02 - Keahlian Teknis */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "02",
            title: { id: "Keahlian Teknis", en: "Technical Skills" },
            subtitle: { id: "stack & tooling", en: "stack & tooling" },
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {siteConfig.technicalSkills.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[#E4E4E7] bg-white p-5 space-y-3"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {tLoc(group.category, locale)}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 - Pengalaman Kerja */}
      <section className="space-y-5">
        <SectionHeader
          meta={{
            number: "03",
            title: { id: "Pengalaman Kerja", en: "Work Experience" },
            subtitle: { id: "most recent first", en: "most recent first" },
          }}
          locale={locale}
        />

        <div className="space-y-4">
          {visibleExperiences.map((exp) => (
            <article
              key={exp.id}
              className="rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="text-base font-bold tracking-tight text-zinc-950">
                    {tLoc(exp.role, locale)}
                  </h3>
                  <p className="text-sm font-medium text-zinc-700">
                    {exp.company}{" "}
                    <span className="text-zinc-400">·</span>{" "}
                    <span className="font-mono text-xs text-zinc-500">
                      {tLoc(exp.employmentType, locale)}
                    </span>
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-xs font-semibold text-zinc-900">
                    {tLoc(exp.period, locale)}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    {locale === "en"
                      ? exp.location.replace(/Kota Bekasi/gi, "Bekasi City")
                      : exp.location.replace(/Bekasi City/gi, "Kota Bekasi")}
                  </p>
                </div>
              </div>

              <p className="max-w-[65ch] text-sm text-zinc-600 leading-relaxed">
                {tLoc(exp.description, locale)}
              </p>

              {exp.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {hasMoreExp && (
          <div className="flex justify-center pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAllExp((v) => !v)}
              className="border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 font-mono text-xs h-9 cursor-pointer"
            >
              {showAllExp ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  {locale === "id"
                    ? "Sembunyikan pengalaman sebelumnya"
                    : "Show fewer roles"}
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  {locale === "id"
                    ? `Tampilkan pengalaman sebelumnya (${experiences.length - 4})`
                    : `Show earlier experience (${experiences.length - 4})`}
                </>
              )}
            </Button>
          </div>
        )}
      </section>

      {/* 04 - Proyek Tambahan & Sorotan */}
      {siteConfig.resumeNotableProjects.length > 0 && (
        <section className="space-y-5">
          <SectionHeader
            meta={{
              number: "04",
              title: {
                id: "Proyek Tambahan & Sorotan",
                en: "Notable Projects & Highlights",
              },
              subtitle: { id: "notable work", en: "notable work" },
            }}
            locale={locale}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {siteConfig.resumeNotableProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-[#E4E4E7] bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-400">
                      {proj.year}
                    </span>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-zinc-950"
                        aria-label={tLoc(proj.title, locale)}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950 leading-snug">
                    {tLoc(proj.title, locale)}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {tLoc(proj.description, locale)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 05 - Pendidikan */}
      {educations.length > 0 && (
        <section className="space-y-5">
          <SectionHeader
            meta={{
              number: "05",
              title: { id: "Pendidikan", en: "Education" },
              subtitle: { id: "formal training", en: "formal training" },
            }}
            locale={locale}
          />

          <div className="space-y-3">
            {educations.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-[#E4E4E7] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-zinc-950">
                    {tLoc(edu.degree, locale)}
                  </h3>
                  <p className="text-sm text-zinc-600">{edu.institution}</p>
                  {edu.note && (
                    <p className="text-xs text-zinc-500">
                      {tLoc(edu.note, locale)}
                    </p>
                  )}
                </div>
                <span className="font-mono text-xs font-semibold text-zinc-700 shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
