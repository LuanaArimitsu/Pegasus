import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { integrationStatus } from "@/lib/env";
import { auditFeed, integrations } from "@/lib/mock-data";

const checklist = [
  "Criar projeto no Supabase e aplicar a migration inicial em supabase/migrations.",
  "Preencher NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY e SUPABASE_SERVICE_ROLE_KEY.",
  "Conectar o repositorio na Vercel e configurar variaveis de ambiente.",
  "Cadastrar webhook da AbacatePay apontando para /api/webhooks/abacatepay com secret.",
  "Subir DSN do Sentry e ativar monitoramento de erros e logs.",
];

const rbacMatrix = [
  { role: "owner", permissions: "full_access, billing_manage, audit_view" },
  { role: "finance", permissions: "payables_manage, receivables_manage, dre_view" },
  { role: "sales", permissions: "crm_manage, pipeline_manage, task_manage" },
  { role: "viewer", permissions: "dashboard_view, reports_view" },
];

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 lg:grid-cols-4">
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Supabase</CardTitle>
            <CardDescription>Auth e banco transacional.</CardDescription>
          </CardHeader>
          <Badge variant={integrationStatus.supabase ? "default" : "warning"} className="w-fit">
            {integrationStatus.supabase ? "Configurado" : "Pendente"}
          </Badge>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Service role</CardTitle>
            <CardDescription>Automacoes seguras e jobs internos.</CardDescription>
          </CardHeader>
          <Badge
            variant={integrationStatus.supabaseAdmin ? "default" : "warning"}
            className="w-fit"
          >
            {integrationStatus.supabaseAdmin ? "Configurado" : "Pendente"}
          </Badge>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>AbacatePay</CardTitle>
            <CardDescription>Checkout e webhooks financeiros.</CardDescription>
          </CardHeader>
          <Badge variant={integrationStatus.abacatePay ? "default" : "warning"} className="w-fit">
            {integrationStatus.abacatePay ? "Configurado" : "Pendente"}
          </Badge>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Sentry</CardTitle>
            <CardDescription>Observabilidade e rastreamento.</CardDescription>
          </CardHeader>
          <Badge variant={integrationStatus.sentry ? "default" : "warning"} className="w-fit">
            {integrationStatus.sentry ? "Configurado" : "Pendente"}
          </Badge>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Checklist de producao</CardTitle>
            <CardDescription>
              Passos restantes para sair do demo e ligar a operacao real.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {checklist.map((item) => (
              <div
                key={item}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 px-4 py-3 text-sm leading-7 text-[var(--muted)]"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Matriz RBAC</CardTitle>
            <CardDescription>
              Base de roles e permissoes para o modelo multiempresa.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {rbacMatrix.map((row) => (
              <div
                key={row.role}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{row.role}</p>
                  <Badge variant="neutral">{row.permissions.split(",").length} permissoes</Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{row.permissions}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Integracoes previstas</CardTitle>
            <CardDescription>
              Camadas ja preparadas para deploy e operacao.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{integration.name}</p>
                  <Badge variant="neutral">
                    {integration.status === "pending" ? "Pendente" : "Pronto"}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{integration.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Auditoria</CardTitle>
            <CardDescription>
              Base para trilha de eventos administrativos.
            </CardDescription>
          </CardHeader>
          <ActivityFeed entries={auditFeed} />
        </Card>
      </section>
    </div>
  );
}
