import { appEnv, env } from "@/lib/env";
import {
  parseWebhookEnvelope,
  verifyAbacatePaySignature,
} from "@/lib/abacatepay";
import { logEvent } from "@/lib/logger";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-webhook-signature");
  const url = new URL(request.url);
  const secret = url.searchParams.get("webhookSecret");

  if (appEnv.abacatePayWebhookSecret && secret !== appEnv.abacatePayWebhookSecret) {
    return Response.json({ error: "Webhook secret invalido." }, { status: 401 });
  }

  if (env.ABACATEPAY_PUBLIC_KEY) {
    if (!signature || !verifyAbacatePaySignature(rawBody, signature)) {
      return Response.json({ error: "Assinatura invalida." }, { status: 401 });
    }
  }

  try {
    const payload = parseWebhookEnvelope(JSON.parse(rawBody));

    logEvent("info", "abacatepay.webhook_received", {
      event: payload.event,
      apiVersion: payload.apiVersion ?? 1,
      devMode: payload.devMode ?? null,
    });

    return Response.json({
      ok: true,
      received: payload.event,
    });
  } catch (error) {
    logEvent("error", "abacatepay.webhook_invalid_payload", {
      message: error instanceof Error ? error.message : "Payload invalido",
    });

    return Response.json({ error: "Payload invalido." }, { status: 400 });
  }
}
