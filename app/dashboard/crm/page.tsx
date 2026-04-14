import { PipelineBoard } from "@/components/dashboard/pipeline-board";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { leadQueue, pipelineStages, tasks } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function CrmPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Leads priorizados</CardTitle>
            <CardDescription>Fila pronta para SDR e fechamento.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {leadQueue.length}
          </p>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Valor em pipeline</CardTitle>
            <CardDescription>Somatorio das oportunidades ativas.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {formatCurrency(pipelineStages.reduce((total, stage) => total + stage.totalValue, 0))}
          </p>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Tarefas abertas</CardTitle>
            <CardDescription>Follow-ups e checkpoints comerciais.</CardDescription>
          </CardHeader>
          <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
            {tasks.filter((task) => task.module === "CRM").length}
          </p>
        </Card>
      </section>

      <Card className="rounded-[34px]">
        <CardHeader>
          <CardTitle>Pipeline kanban</CardTitle>
          <CardDescription>
            Etapas, probabilidade, dono da conta e valor consolidado.
          </CardDescription>
        </CardHeader>
        <PipelineBoard stages={pipelineStages} />
      </Card>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Fila de leads</CardTitle>
            <CardDescription>
              Exemplo de priorizacao por origem, score e valor potencial.
            </CardDescription>
          </CardHeader>
          <div className="overflow-hidden rounded-[24px] border border-[var(--border)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[rgba(16,32,51,0.05)] text-[var(--muted)]">
                <tr>
                  <th className="px-4 py-3 font-medium">Empresa</th>
                  <th className="px-4 py-3 font-medium">Contato</th>
                  <th className="px-4 py-3 font-medium">Origem</th>
                  <th className="px-4 py-3 font-medium">Score</th>
                  <th className="px-4 py-3 font-medium">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] bg-white/82">
                {leadQueue.map((lead) => (
                  <tr key={lead.id}>
                    <td className="px-4 py-3 font-medium">{lead.company}</td>
                    <td className="px-4 py-3 text-[var(--muted)]">{lead.contact}</td>
                    <td className="px-4 py-3 text-[var(--muted)]">{lead.source}</td>
                    <td className="px-4 py-3">
                      <Badge variant="neutral">{lead.score}</Badge>
                    </td>
                    <td className="px-4 py-3 text-[var(--muted)]">
                      {formatCurrency(lead.estimatedValue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Ritmo de execucao</CardTitle>
            <CardDescription>
              Tarefas do time comercial em aberto e proximos passos.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {tasks
              .filter((task) => task.module === "CRM")
              .map((task) => (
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
                    {task.owner} · Entrega em {task.dueDate}
                  </p>
                </div>
              ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
