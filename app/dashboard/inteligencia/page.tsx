import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { executiveMetrics, riskSignals } from "@/lib/mock-data";

const playbooks = [
  "Reatribuir deals enterprise com win-rate abaixo da media para executivos seniores.",
  "Disparar cobranca assistida para recebiveis acima de 10 dias de atraso.",
  "Alertar financeiro quando centro de custo ultrapassar 85% do budget mensal.",
  "Atualizar forecast semanal combinando pipeline, inadimplencia e churn de contas.",
];

export default function InteligenciaPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 lg:grid-cols-4">
        {executiveMetrics.map((metric) => (
          <Card key={metric.id} className="rounded-[30px]">
            <CardHeader>
              <CardTitle>{metric.label}</CardTitle>
              <CardDescription>{metric.description}</CardDescription>
            </CardHeader>
            <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
              {metric.value}
            </p>
            <Badge className="mt-4 w-fit">{metric.delta}</Badge>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="rounded-[34px] bg-[rgba(16,32,51,0.96)] text-white">
          <CardHeader>
            <Badge className="w-fit bg-white/12 text-white">Motor de risco</Badge>
            <CardTitle className="text-3xl">
              A leitura executiva ja nasce acoplada ao operacional.
            </CardTitle>
            <CardDescription className="text-white/72">
              A camada de inteligencia usa os mesmos dados do CRM e do financeiro
              para produzir alertas, prioridades e previsoes acionaveis.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Playbooks sugeridos</CardTitle>
            <CardDescription>
              Automacoes que fazem sentido apos conectar dados reais.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {playbooks.map((playbook) => (
              <div
                key={playbook}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 px-4 py-3 text-sm leading-7 text-[var(--muted)]"
              >
                {playbook}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="rounded-[34px]">
        <CardHeader>
          <CardTitle>Mapa de sinais</CardTitle>
          <CardDescription>
            Severidade, impacto e recomendacao de resposta por evento detectado.
          </CardDescription>
        </CardHeader>
        <div className="grid gap-4 xl:grid-cols-3">
          {riskSignals.map((signal) => (
            <Card key={signal.id} className="rounded-[28px] border bg-white/80 p-5 shadow-none">
              <CardHeader className="mb-0">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-lg">{signal.title}</CardTitle>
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
                <CardDescription>{signal.description}</CardDescription>
              </CardHeader>
              <p className="text-sm font-medium text-[var(--foreground)]">{signal.impact}</p>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
