import { Suspense } from "react";
import { Lock, ShieldAlert } from "lucide-react";
import { signInWithGitHubAction } from "@/actions/portfolio";
import { auth } from "@/auth";
import { AdminCmsDashboard } from "@/components/admin/admin-cms-dashboard";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { getAdminPortfolioData } from "@/lib/portfolio";

async function AdminContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [session, resolvedSearch] = await Promise.all([auth(), searchParams]);
  const authError = resolvedSearch?.error;

  if (!session?.user?.isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 space-y-6 shadow-xs">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center">
              <Lock className="w-4 h-4 text-zinc-900" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-950">
              Admin CMS Access
            </h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Area pengelolaan konten bilingual, studi kasus C-A-D-R, paket
              konsultasi, dan inquiry leads. Dibatasi khusus melalui GitHub
              OAuth whitelist.
            </p>
          </div>

          {authError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-900 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>
                Akses ditolak ({authError}). Pastikan akun GitHub Anda cocok
                dengan{" "}
                <code className="font-mono">ADMIN_GITHUB_ID</code> atau{" "}
                <code className="font-mono">ADMIN_GITHUB_EMAIL</code> di{" "}
                <code className="font-mono">.env.local</code>.
              </span>
            </div>
          )}

          <form action={signInWithGitHubAction}>
            <Button
              type="submit"
              className="w-full bg-zinc-950 text-white hover:bg-zinc-800 h-10 text-sm cursor-pointer"
            >
              <GitHubIcon className="w-4 h-4" />
              Masuk dengan GitHub
            </Button>
          </form>

          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between font-mono text-xs text-zinc-500">
            <a href="/" className="hover:text-zinc-950">
              ← Kembali ke Beranda
            </a>
            <span>Auth.js v5</span>
          </div>
        </div>
      </div>
    );
  }

  const { portfolio, leads } = await getAdminPortfolioData();

  return (
    <AdminCmsDashboard
      portfolio={portfolio}
      leads={leads}
      userEmail={session.user.email ?? session.user.name ?? "Admin"}
    />
  );
}

export default function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center font-mono text-xs text-zinc-500">
          Memuat CMS...
        </div>
      }
    >
      <AdminContent searchParams={searchParams} />
    </Suspense>
  );
}
