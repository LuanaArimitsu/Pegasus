import {
  AbacatePayError,
  checkoutSchema,
  createBillingCheckout,
} from "@/lib/abacatepay";
import { logEvent } from "@/lib/logger";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = checkoutSchema.parse(json);
    const checkout = await createBillingCheckout(payload);

    logEvent("info", "billing.checkout_created", {
      externalId: payload.externalId,
      methods: payload.methods,
    });

    return Response.json(checkout, { status: 201 });
  } catch (error) {
    if (error instanceof AbacatePayError) {
      logEvent("error", "billing.checkout_failed", {
        message: error.message,
        status: error.status,
      });

      return Response.json(
        {
          error: error.message,
          details: error.payload ?? null,
        },
        { status: error.status },
      );
    }

    logEvent("error", "billing.checkout_invalid_payload", {
      message: error instanceof Error ? error.message : "Erro desconhecido",
    });

    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Nao foi possivel criar a cobranca.",
      },
      { status: 400 },
    );
  }
}
