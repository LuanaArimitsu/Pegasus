import Link from "next/link";
import { pricingPlans } from "@/lib/mock-data";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { marketingNavigation } from "@/lib/navigation";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen py-16 px-6 lg:px-10 z-10 flex flex-col items-center">
      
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
            <Link href="/precos" className="text-white font-medium">Preços</Link>
            <Link href="/arquitetura" className="text-white/70 hover:text-white transition-colors">Arquitetura</Link>
        </nav>
      </header>

      {/* Main Pricing Content */}
      <main className="w-full max-w-7xl flex flex-col gap-24 mt-32">
        <section id="pricing">
            <div className="mb-16 flex flex-col items-center text-center">
              <Badge className="mb-4 bg-white/5 border-white/10 text-[var(--accent)] hover:bg-white/10">Previsibilidade Financeira</Badge>
              <h2 className="text-5xl lg:text-6xl font-display font-semibold tracking-[-0.03em] mb-6 text-white drop-shadow-2xl">Invista na verdadeira escala</h2>
              <p className="text-xl text-[var(--muted)] max-w-2xl">Planos projetados para escalar de operações únicas a grandes matrizes com necessidade executiva.</p>
            </div>
            
            <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.id} className="rounded-[40px] bg-[var(--card)] backdrop-blur-2xl border-[var(--border)] flex flex-col h-full hover:-translate-y-2 transition-all duration-300 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
                <CardHeader className="flex-1 p-10">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <CardTitle className="text-3xl font-display text-white">{plan.name}</CardTitle>
                    <Badge className={plan.name === "Enterprise" ? "bg-[var(--warning)] text-white hover:bg-[var(--warning)]/80" : "bg-white/10 text-[var(--accent)]"}>
                      {plan.price}
                    </Badge>
                  </div>
                  <CardDescription className="text-base text-[var(--muted)] mb-8 h-12">{plan.audience}</CardDescription>
                  
                  <div className="space-y-4 text-[0.95rem] text-white/80">
                    {plan.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-start gap-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-[var(--accent)] shrink-0" />
                        <span className="leading-tight">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardHeader>
                <div className="p-8 pt-0">
                  <Button className="w-full h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/5">Começar com {plan.name}</Button>
                </div>
              </Card>
            ))}
            </div>
        </section>

        {/* Final CTA Glass */}
        <section className="glass-card relative flex flex-col justify-center shadow-2xl w-full h-auto rounded-[40px] px-8 py-12 lg:px-14 lg:py-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between w-full relative z-10">
            <div className="space-y-6 max-w-2xl">
              <Badge className="w-fit bg-[var(--accent-soft)] text-[var(--accent)] whitespace-nowrap mb-2 border-none">
                Checkout Seguro
              </Badge>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold tracking-[-0.05em] leading-[1.1] text-white">
                Pronto para assumir o controle total dos seus fluxos?
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Button className="h-14 px-8 text-[0.95rem] bg-white text-black hover:bg-white/90 rounded-full font-semibold" asChild>
                <Link href="/">
                  Voltar ao Portal
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
