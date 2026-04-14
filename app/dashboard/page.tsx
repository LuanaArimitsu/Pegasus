import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { CashflowChart } from "@/components/dashboard/cashflow-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PipelineBoard } from "@/components/dashboard/pipeline-board";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auditFeed, cashflow, executiveMetrics, pipelineStages, riskSignals, tasks } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 xl:grid-cols-4">
        {executiveMetrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Pipeline executivo</CardTitle>
            <CardDescription>
              Visao consolidada do forecast comercial com etapas e probabilidades.
            </CardDescription>
          </CardHeader>
          <PipelineBoard stages={pipelineStages} />
        </Card>
        <CashflowChart points={cashflow} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.8fr_0.8fr_1fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Tarefas criticas</CardTitle>
            <CardDescription>
              Agenda operacional puxada do CRM, financeiro e admin.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{task.title}</p>
                  <Badge variant={task.priority === "Alta" ? "danger" : "neutral"}>
                    {task.priority}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {task.owner} · {task.module} · {task.dueDate}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Alertas inteligentes</CardTitle>
            <CardDescription>
              Sinais operacionais e financeiros para acao imediata.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {riskSignals.map((signal) => (
              <div
                key={signal.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{signal.title}</p>
                  <Badge
                    variant={
                      signal.severity === "Critico"
                        ? "danger"
                        : signal.severity === "Moderado"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {signal.severity}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{signal.description}</p>
                <p className="mt-3 text-sm font-medium text-[var(--foreground)]">
                  {signal.impact}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Auditoria recente</CardTitle>
            <CardDescription>
              Eventos de usuario e webhooks processados pelo sistema.
            </CardDescription>
          </CardHeader>
          <ActivityFeed entries={auditFeed} />
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        {pipelineStages.slice(0, 3).map((stage) => (
          <Card key={stage.id} className="rounded-[30px]">
            <CardHeader>
              <CardTitle>{stage.title}</CardTitle>
              <CardDescription>
                Total atual {formatCurrency(stage.totalValue)}
              </CardDescription>
            </CardHeader>
            <p className="text-sm leading-7 text-[var(--muted)]">
              {stage.deals.length} deals ativos nessa etapa, com foco nas contas de
              maior probabilidade para manter o forecast sob controle.
            </p>
          </Card>
        ))}
      </section>
    </div>
  );
}
