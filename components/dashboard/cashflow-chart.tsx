import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompactCurrency, formatCurrency } from "@/lib/utils";
import type { CashflowPoint } from "@/types/domain";

interface CashflowChartProps {
  points: CashflowPoint[];
}

export function CashflowChart({ points }: CashflowChartProps) {
  const highest = Math.max(...points.map((point) => point.inflow));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Fluxo de caixa projetado</CardTitle>
        <CardDescription>
          Entrada, saida e saldo liquido para os proximos seis meses.
        </CardDescription>
      </CardHeader>
      <div className="grid gap-4">
        <div className="grid min-h-[240px] grid-cols-6 items-end gap-3">
          {points.map((point) => (
            <div key={point.month} className="flex h-full flex-col items-center gap-3">
              <div className="flex h-full w-full items-end justify-center gap-1">
                <div
                  className="w-5 rounded-t-full bg-[rgba(13,107,87,0.85)]"
                  style={{ height: `${(point.inflow / highest) * 160}px` }}
                />
                <div
                  className="w-5 rounded-t-full bg-[rgba(255,143,63,0.7)]"
                  style={{ height: `${(point.outflow / highest) * 160}px` }}
                />
              </div>
              <div className="space-y-1 text-center">
                <p className="text-sm font-medium">{point.month}</p>
                <p className="text-xs text-[var(--muted)]">
                  {formatCompactCurrency(point.net)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {points.slice(-3).map((point) => (
            <div
              key={`${point.month}-summary`}
              className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
            >
              <p className="text-sm text-[var(--muted)]">{point.month}</p>
              <p className="mt-2 font-display text-2xl font-semibold">
                {formatCurrency(point.net)}
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Entrada {formatCompactCurrency(point.inflow)} · Saida{" "}
                {formatCompactCurrency(point.outflow)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
