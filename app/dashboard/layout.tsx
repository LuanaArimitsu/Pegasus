import Link from "next/link";
import { Sparkles } from "lucide-react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { OrgSwitcher } from "@/components/dashboard/org-switcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { organization } from "@/lib/mock-data";
import { signOutAction } from "@/modules/auth/actions";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto min-h-screen max-w-[1600px] px-4 py-4 lg:px-6 lg:py-6">
      <div className="grid gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="glass-panel self-start rounded-[34px] border p-5 lg:sticky lg:top-6">
          <Link href="/" className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--primary)] text-white shadow-[0_16px_40px_rgba(13,107,87,0.28)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold">Pegasus</p>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Cockpit SaaS
              </p>
            </div>
          </Link>

          <OrgSwitcher organization={organization} />

          <div className="mt-6">
            <DashboardNav />
          </div>

          <div className="mt-6 rounded-[26px] bg-[rgba(16,32,51,0.94)] p-5 text-white">
            <Badge className="w-fit bg-white/12 text-white">Checklist</Badge>
            <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em]">
              Deploy pronto para Vercel + Supabase + AbacatePay
            </p>
            <p className="mt-3 text-sm leading-6 text-white/72">
              Confira o modulo Admin para ligar variaveis, RLS e webhooks antes da
              ida para producao.
            </p>
          </div>
        </aside>

        <div className="space-y-4">
          <header className="glass-panel flex flex-col gap-4 rounded-[34px] border px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted-2)]">
                Operacao multiempresa
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.05em]">
                Dashboard Pegasus
              </h1>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Navegacao base para CRM, financeiro, inteligencia, governanca e
                cobrancas digitais.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Blueprint operacional</Badge>
              <form action={signOutAction}>
                <Button variant="secondary" type="submit">
                  Sair
                </Button>
              </form>
            </div>
          </header>

          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
