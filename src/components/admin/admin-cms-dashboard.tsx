"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Inbox,
  LogOut,
  Settings,
} from "lucide-react";
import { signOutAdminAction } from "@/actions/portfolio";
import { AdminCatalogTab } from "@/components/admin/admin-catalog-tab";
import { AdminConsultationTab } from "@/components/admin/admin-consultation-tab";
import { AdminLeadsTab } from "@/components/admin/admin-leads-tab";
import { AdminResumeTab } from "@/components/admin/admin-resume-tab";
import { AdminSiteConfigTab } from "@/components/admin/admin-site-config-tab";
import { Button } from "@/components/ui/button";
import type { DynamicPortfolioPayload, InquiryLeadData } from "@/types/portfolio";

type AdminTabId = "catalog" | "consultation" | "resume" | "config" | "leads";

export function AdminCmsDashboard({
  portfolio,
  leads,
  userEmail,
}: {
  portfolio: DynamicPortfolioPayload;
  leads: InquiryLeadData[];
  userEmail: string;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<AdminTabId>("catalog");
  const [toast, setToast] = React.useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const notify = React.useCallback((ok: boolean, message: string) => {
    setToast({ ok, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const refresh = React.useCallback(() => {
    router.refresh();
  }, [router]);

  const newLeadCount = leads.filter((l) => l.status === "NEW").length;

  const tabs: { id: AdminTabId; label: string; icon: React.ReactNode }[] = [
    {
      id: "catalog",
      label: `Produk & Layanan (${portfolio.products.length})`,
      icon: <Briefcase className="w-3.5 h-3.5" />,
    },
    {
      id: "consultation",
      label: `Konsultasi 1-on-1 (${portfolio.consultationPackages.length})`,
      icon: <Clock className="w-3.5 h-3.5" />,
    },
    {
      id: "resume",
      label: `Resume & Pengalaman (${portfolio.experiences.length})`,
      icon: <FileText className="w-3.5 h-3.5" />,
    },
    {
      id: "config",
      label: "Profil, Hero & Legal",
      icon: <Settings className="w-3.5 h-3.5" />,
    },
    {
      id: "leads",
      label: `Inquiry Leads (${newLeadCount > 0 ? `${newLeadCount} baru` : leads.length})`,
      icon: <Inbox className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-sm tracking-tight text-zinc-950">
              {portfolio.siteConfig.brandName} · CMS
            </span>
            <span className="hidden sm:inline-flex font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-100 text-zinc-600">
              source: {portfolio.source}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline font-mono text-xs text-zinc-500">
              {userEmail}
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-700 hover:bg-zinc-50"
            >
              Lihat / (ID)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/en"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-700 hover:bg-zinc-50"
            >
              /en
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <form action={signOutAdminAction}>
              <Button
                type="submit"
                variant="outline"
                size="sm"
                className="h-8 text-xs border-zinc-200 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {toast && (
          <div
            className={`rounded-lg border px-4 py-3 text-sm flex items-center gap-2 ${
              toast.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {toast.ok && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
            <span>{toast.message}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-zinc-950 text-white border-zinc-950"
                  : "bg-white text-zinc-600 border-zinc-200 hover:text-zinc-950"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "catalog" && (
          <AdminCatalogTab
            initialProducts={portfolio.products}
            initialCaseStudies={portfolio.caseStudies}
            onNotify={notify}
            onRefresh={refresh}
          />
        )}

        {activeTab === "consultation" && (
          <AdminConsultationTab
            siteConfig={portfolio.siteConfig}
            packages={portfolio.consultationPackages}
            onNotify={notify}
            onRefresh={refresh}
          />
        )}

        {activeTab === "resume" && (
          <AdminResumeTab
            siteConfig={portfolio.siteConfig}
            experiences={portfolio.experiences}
            educations={portfolio.educations}
            onNotify={notify}
            onRefresh={refresh}
          />
        )}

        {activeTab === "config" && (
          <AdminSiteConfigTab
            initialConfig={portfolio.siteConfig}
            onNotify={notify}
            onRefresh={refresh}
          />
        )}

        {activeTab === "leads" && (
          <AdminLeadsTab
            initialLeads={leads}
            onNotify={notify}
            onRefresh={refresh}
          />
        )}
      </main>
    </div>
  );
}
