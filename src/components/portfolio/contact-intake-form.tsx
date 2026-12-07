"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ConsultationPackageData, Locale } from "@/types/portfolio";

interface ContactIntakeFormProps {
  locale: Locale;
  packages: ConsultationPackageData[];
  selectedTopic?: string;
  selectedPackageSlug?: string;
  prefilledSubject?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

const DEFAULT_PROD_API = "https://eddogustian.kanandigital.com/api/inquiries";

export function ContactIntakeForm({
  locale,
  packages,
  selectedTopic,
  selectedPackageSlug,
  prefilledSubject,
  onSuccess,
  compact = false,
}: ContactIntakeFormProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [topic, setTopic] = React.useState(selectedTopic || "consulting");
  const [packageSlug, setPackageSlug] = React.useState(
    selectedPackageSlug || ""
  );
  const [budget, setBudget] = React.useState("");
  const [message, setMessage] = React.useState(prefilledSubject || "");
  const [submitting, setSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  React.useEffect(() => {
    if (selectedTopic) setTopic(selectedTopic);
  }, [selectedTopic]);

  React.useEffect(() => {
    if (selectedPackageSlug !== undefined) setPackageSlug(selectedPackageSlug);
  }, [selectedPackageSlug]);

  React.useEffect(() => {
    if (prefilledSubject) setMessage(prefilledSubject);
  }, [prefilledSubject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const endpoint =
      process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"
        ? process.env.NEXT_PUBLIC_INQUIRY_API_URL || DEFAULT_PROD_API
        : "/api/inquiries";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          topic,
          packageSlug,
          budget,
          message,
          locale,
        }),
      });

      const res = (await response.json()) as { ok: boolean; message: string };
      setSubmitting(false);
      setFeedback(res);

      if (res.ok) {
        setName("");
        setEmail("");
        setCompany("");
        setBudget("");
        setMessage("");
        onSuccess?.();
      }
    } catch {
      setSubmitting(false);
      setFeedback({
        ok: false,
        message:
          locale === "id"
            ? "Koneksi ke server gagal. Silakan kirim langsung via email hi@eddogustian.com."
            : "Network error reaching server. Please email hi@eddogustian.com directly.",
      });
    }
  };

  const topics = [
    {
      value: "consulting",
      label:
        locale === "id"
          ? "Konsultasi Arsitektur / Proyek"
          : "Architecture / Project Consulting",
    },
    {
      value: "1-on-1",
      label: locale === "id" ? "Sesi 1-on-1 Advisory" : "1-on-1 Advisory Session",
    },
    {
      value: "product",
      label:
        locale === "id"
          ? "Layanan / Boilerplate / Produk"
          : "Services / Boilerplates / Products",
    },
    {
      value: "general",
      label: locale === "id" ? "Pertanyaan Umum" : "General Question",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div
        className={
          compact ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 gap-3"
        }
      >
        <div className="space-y-1.5">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            {locale === "id" ? "Nama *" : "Name *"}
          </label>
          <Input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={
              locale === "id" ? "Nama lengkap Anda" : "Your full name"
            }
            className="bg-white border-zinc-200 h-10 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Email *
          </label>
          <Input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="bg-white border-zinc-200 h-10 text-sm"
          />
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {locale === "id" ? "Perusahaan / Tim" : "Company / Team"}
            </label>
            <Input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={locale === "id" ? "Opsional" : "Optional"}
              className="bg-white border-zinc-200 h-10 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {locale === "id" ? "Estimasi Budget" : "Estimated Budget"}
            </label>
            <Input
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder={
                locale === "id"
                  ? "Misal: Rp 15jt - 30jt / By Request"
                  : "e.g. $1k - $5k / By Request"
              }
              className="bg-white border-zinc-200 h-10 text-sm"
            />
          </div>
        </div>
      )}

      <div
        className={
          compact ? "space-y-3" : "grid grid-cols-1 sm:grid-cols-2 gap-3"
        }
      >
        <div className="space-y-1.5">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            {locale === "id" ? "Topik" : "Topic"}
          </label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none focus:border-zinc-400"
          >
            {topics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {!compact && packages.length > 0 && (
          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {locale === "id"
                ? "Paket 1-on-1 (Opsional)"
                : "1-on-1 Package (Optional)"}
            </label>
            <select
              value={packageSlug}
              onChange={(e) => setPackageSlug(e.target.value)}
              className="w-full h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            >
              <option value="">
                {locale === "id"
                  ? "— Tidak memilih paket —"
                  : "— None selected —"}
              </option>
              {packages.map((pkg) => (
                <option key={pkg.id} value={pkg.slug}>
                  {pkg.durationLabel[locale] || pkg.durationLabel.id} ·{" "}
                  {pkg.sessionsLabel[locale] || pkg.sessionsLabel.id} (
                  {pkg.minutes} min)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          {locale === "id" ? "Ringkasan Kebutuhan *" : "Project / Question Brief *"}
        </label>
        <Textarea
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            locale === "id"
              ? "Jelaskan konteks sistem, target waktu, atau pertanyaan Anda..."
              : "Share your system context, timeline, or questions..."
          }
          className="bg-white border-zinc-200 text-sm resize-y"
        />
      </div>

      {feedback && (
        <div
          className={`rounded-lg border px-3.5 py-2.5 text-sm flex items-start gap-2 ${
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {feedback.ok && (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="font-mono text-[11px] text-zinc-500">
          {locale === "id"
            ? "Tersimpan aman & langsung ternotifikasi"
            : "Saved securely with instant notification"}
        </span>
        <Button
          type="submit"
          disabled={submitting}
          className="bg-zinc-950 text-white hover:bg-zinc-800 h-10 px-5"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          {locale === "id" ? "Kirim Pesan" : "Send Inquiry"}
        </Button>
      </div>
    </form>
  );
}
