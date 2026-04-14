import Link from "next/link";
import { Sparkles, Bot, Building2, Landmark, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const modules = [
  { icon: Building2, title: "CRM operacional", description: "Leads, contatos, empresas, oportunidades, pipeline kanban, tarefas e forecast em uma so camada." },
  { icon: Landmark, title: "Financeiro gerencial", description: "Contas a pagar, contas a receber, fluxo de caixa, centros de custo, plano de contas e DRE." },
  { icon: ShieldCheck, title: "Governanca multi-tenant", description: "RLS, RBAC, auditoria completa, organizacoes isoladas e trilha de eventos sensiveis." },
  { icon: Bot, title: "Inteligencia acionavel", description: "KPI em tempo real, previsoes financeiras, risco de churn e alertas automaticos por prioridade." },
];

const architecture = [
  "Next.js App Router com Route Handlers e Server Actions para o BFF do produto.",
  "Supabase para Auth, Postgres, Realtime e Storage, com RLS desde o primeiro deploy.",
  "Deploy e cron jobs na Vercel, com camada pronta para observabilidade e webhooks.",
  "AbacatePay para cobrancas via PIX e cartao.",
];

export default function ArchitecturePage() {
  return (
    <div className="relative min-h-screen py-16 px-6 lg:px-10 z-10 flex flex-col items-center pb-32">
      
      {/* Topbar Replicated for Navigation */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-16 py-8 z-[100] bg-gradient-to-b from-black/80 to-transparent">
        <Link href="/" className="brand flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center">
             <img src="/polaris-mark.svg" alt="Polaris Mark" className="h-full w-full" />
          </div>
          <span className="brand-label text-xl font-display font-semibold tracking-tight text-white">Polaris</span>
        </Link>
        <nav className="nav-links flex gap-8">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">Produto</Link>
            <Link href="/precos" className="text-white/70 hover:text-white transition-colors">Preços</Link>
            <Link href="/arquitetura" className="text-white font-medium">Arquitetura</Link>
        </nav>
      </header>

      {/* Main Architecture Content */}
      <main className="w-full max-w-7xl flex flex-col gap-24 mt-32">
        
        {/* Section 1: Modules */}
        <section id="modulos">
           <div className="mb-12">
             <Badge className="mb-4 gap-2 bg-white/5 hover:bg-white/10 text-white border-white/10">Blueprint Nativo</Badge>
             <h2 className="text-4xl lg:text-6xl font-display font-semibold tracking-[-0.03em] max-w-3xl text-white">Todas as camadas fundacionais num ecossistema fechado.</h2>
           </div>
           <div className="grid gap-6 lg:grid-cols-4">
            {modules.map((module) => (
              <Card key={module.title} className="rounded-[30px] border-[var(--border)] bg-[var(--card)] backdrop-blur-xl hover:bg-[var(--card-strong)] transition-all">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] mb-4">
                    <module.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl mb-2 text-white">{module.title}</CardTitle>
                  <CardDescription className="text-base text-[var(--muted)] leading-relaxed">{module.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 2: Architecture Deep Dive */}
        <section id="arquitetura" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="rounded-[34px] border border-[var(--primary-strong)] bg-gradient-to-br from-[var(--primary-strong)] to-[rgba(16,32,51,0.96)] text-white p-2">
            <CardHeader>
              <Badge className="w-fit bg-white/12 text-white border-none mt-2 mb-6 shadow-xl">Arquitetura</Badge>
              <CardTitle className="text-4xl mb-4 font-display font-semibold">
                Multi-tenant desde o primeiro deploy.
              </CardTitle>
              <CardDescription className="text-lg text-white/80 leading-7">
                Montado para separar dados transacionais e analíticos, aplicar RLS (Row Level Security) e sustentar volumetria.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            {architecture.map((item) => (
              <Card key={item} className="rounded-[28px] bg-[var(--card)] backdrop-blur-xl border-[var(--border)] p-2 hover:bg-[var(--card-strong)] transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg mb-2 text-white/90">Bloco de fundação</CardTitle>
                  <CardDescription className="text-base leading-6 text-[var(--muted)]">{item}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
