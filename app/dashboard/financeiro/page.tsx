import { CashflowChart } from "@/components/dashboard/cashflow-chart";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cashflow, payables, receivables } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const dreSummary = [
  { label: "Receita operacional", value: 1874000 },
  { label: "Custos diretos", value: -562000 },
  { label: "Margem bruta", value: 1312000 },
  { label: "Despesas operacionais", value: -486000 },
  { label: "Resultado gerencial", value: 826000 },
];

export default function FinanceiroPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>A receber</CardTitle>
            <CardDescription>Carteira prevista e em cobranca.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {formatCurrency(receivables.reduce((sum, item) => sum + item.amount, 0))}
          </p>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>A pagar</CardTitle>
            <CardDescription>Compromissos operacionais do ciclo.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {formatCurrency(payables.reduce((sum, item) => sum + item.amount, 0))}
          </p>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Saldo liquido</CardTitle>
            <CardDescription>Resultado esperado no horizonte atual.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {formatCurrency(
              receivables.reduce((sum, item) => sum + item.amount, 0) -
                payables.reduce((sum, item) => sum + item.amount, 0),
            )}
          </p>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <CashflowChart points={cashflow} />

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>DRE gerencial</CardTitle>
            <CardDescription>
              Estrutura resumida para leitura executiva.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {dreSummary.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-[22px] border border-[var(--border)] bg-white/75 px-4 py-3"
              >
                <span className="text-sm text-[var(--muted)]">{item.label}</span>
                <strong className="font-medium">{formatCurrency(item.value)}</strong>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Contas a receber</CardTitle>
            <CardDescription>
              Cobertura de caixa com status de cobranca e vencimento.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {receivables.map((item) => (
              <div
                key={item.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.description}</p>
                  <Badge
                    variant={item.status === "Atrasado" ? "danger" : "default"}
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.counterparty} · {item.category} · {item.dueDate}
                </p>
                <p className="mt-3 font-medium">{formatCurrency(item.amount)}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Contas a pagar</CardTitle>
            <CardDescription>
              Obrigacoes por categoria para controle de margem.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {payables.map((item) => (
              <div
                key={item.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.description}</p>
                  <Badge variant="neutral">{item.status}</Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.counterparty} · {item.category} · {item.dueDate}
                </p>
                <p className="mt-3 font-medium">{formatCurrency(item.amount)}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
