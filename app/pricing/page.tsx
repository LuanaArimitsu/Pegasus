import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingPlans } from "@/lib/mock-data";

export default function PricingPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <Badge>Preco orientativo do blueprint</Badge>
      </div>

      <div className="space-y-4">
        <h1 className="font-display text-5xl font-semibold tracking-[-0.06em]">
          Planos para estruturar CRM, financeiro e governanca sem remendo.
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-[var(--muted)]">
          Os cards abaixo organizam a comercializacao do produto e servem como base
          para a fase de checkout com AbacatePay.
        </p>
      </div>

      <section className="grid gap-5 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card key={plan.id} className="rounded-[32px]">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{plan.name}</CardTitle>
                <Badge variant={plan.name === "Enterprise" ? "warning" : "neutral"}>
                  {plan.price}
                </Badge>
              </div>
              <CardDescription>{plan.audience}</CardDescription>
            </CardHeader>
            <div className="space-y-3 text-sm text-[var(--muted)]">
              {plan.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--primary)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </section>

      <Card className="rounded-[32px]">
        <CardHeader>
          <CardTitle>Como isso conversa com o gateway de pagamento</CardTitle>
          <CardDescription>
            O checkout hospedado da AbacatePay pode ser acionado por plano, cupom,
            metodo de pagamento e retorno customizado. A pagina de cobrancas no
            dashboard ja traz o endpoint e o fluxo sugerido.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard/cobrancas">Ver fluxo de checkout</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/sign-in">Acessar app</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
