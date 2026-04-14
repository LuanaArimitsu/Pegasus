import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { integrationStatus } from "@/lib/env";

const checkoutExample = JSON.stringify(
  {
    frequency: "ONE_TIME",
    methods: ["PIX", "CARD"],
    products: [
      {
        externalId: "plan-scale",
        name: "Pegasus Scale",
        description: "Assinatura mensal do plano Scale",
        quantity: 1,
        price: 149000,
      },
    ],
    returnUrl: "https://app.pegasus.com/cobrancas",
    completionUrl: "https://app.pegasus.com/cobrancas/sucesso",
    customer: {
      name: "Maria Silva",
      cellphone: "(11) 99999-0000",
      email: "maria@empresa.com",
      taxId: "123.456.789-01",
    },
    externalId: "subscription-scale-2026-04",
  },
  null,
  2,
);

const webhookEvents = [
  "billing.paid",
  "pix.paid",
  "pix.expired",
  "withdraw.paid",
];

export default function CobrancasPage() {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Checkout API</CardTitle>
            <CardDescription>POST /api/billing/checkout</CardDescription>
          </CardHeader>
          <Badge variant={integrationStatus.abacatePay ? "default" : "warning"} className="w-fit">
            {integrationStatus.abacatePay ? "Token configurado" : "Token pendente"}
          </Badge>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Webhook API</CardTitle>
            <CardDescription>POST /api/webhooks/abacatepay</CardDescription>
          </CardHeader>
          <Badge
            variant={integrationStatus.abacatePayWebhook ? "default" : "warning"}
            className="w-fit"
          >
            {integrationStatus.abacatePayWebhook ? "Assinatura pronta" : "Secret pendente"}
          </Badge>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <CardTitle>Metodos aceitos</CardTitle>
            <CardDescription>Fluxo pronto para PIX e cartao.</CardDescription>
          </CardHeader>
          <div className="flex gap-2">
            <Badge>PIX</Badge>
            <Badge variant="neutral">CARD</Badge>
          </div>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Fluxo implementado</CardTitle>
            <CardDescription>
              O backend cria cliente quando necessario, tenta consolidar o customerId
              e dispara a cobranca hospedada pela AbacatePay.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3 text-sm leading-7 text-[var(--muted)]">
            <p>1. O frontend monta o carrinho do plano ou cobranca avulsa.</p>
            <p>2. O app chama `POST /api/billing/checkout`.</p>
            <p>3. O servidor valida o payload com Zod.</p>
            <p>4. Se preciso, cria o cliente na AbacatePay.</p>
            <p>5. Em seguida cria a cobranca com PIX e cartao.</p>
            <p>6. O webhook concilia eventos de pagamento e expiracao.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" asChild>
              <a href="/api/health">Ver healthcheck</a>
            </Button>
          </div>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Payload sugerido</CardTitle>
            <CardDescription>
              Exemplo pronto para usar com o endpoint interno do app.
            </CardDescription>
          </CardHeader>
          <pre className="overflow-x-auto rounded-[24px] bg-[rgba(16,32,51,0.96)] p-5 text-sm leading-7 text-white">
            <code>{checkoutExample}</code>
          </pre>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <CardTitle>Eventos de webhook</CardTitle>
            <CardDescription>
              Eventos descritos no guia e preparados para processamento idempotente.
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {webhookEvents.map((event) => (
              <div
                key={event}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 px-4 py-3"
              >
                <p className="font-medium">{event}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[34px] bg-[rgba(16,32,51,0.96)] text-white">
          <CardHeader>
            <Badge className="w-fit bg-white/12 text-white">Nota tecnica</Badge>
            <CardTitle className="text-3xl">
              A validacao de webhook segue a recomendacao oficial.
            </CardTitle>
            <CardDescription className="text-white/72">
              O handler verifica o secret na URL e tenta validar a assinatura HMAC
              recebida no header `x-webhook-signature` quando a chave publica estiver
              presente.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>
    </div>
  );
}
