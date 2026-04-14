import crypto from "node:crypto";
import { z } from "zod";
import { appEnv, env } from "@/lib/env";

const customerSchema = z.object({
  name: z.string().min(3),
  cellphone: z.string().min(8),
  email: z.string().email(),
  taxId: z.string().min(11),
});

const productSchema = z.object({
  externalId: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  quantity: z.number().int().min(1),
  price: z.number().int().min(100),
});

export const checkoutSchema = z.object({
  frequency: z.enum(["ONE_TIME", "MULTIPLE_PAYMENTS"]).default("ONE_TIME"),
  methods: z.array(z.enum(["PIX", "CARD"])).min(1).max(2),
  products: z.array(productSchema).min(1),
  returnUrl: z.string().url(),
  completionUrl: z.string().url(),
  customerId: z.string().optional(),
  customer: customerSchema.optional(),
  allowCoupons: z.boolean().optional(),
  coupons: z.array(z.string()).max(50).optional(),
  externalId: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

const webhookEnvelopeSchema = z.object({
  event: z.string(),
  apiVersion: z.number().optional(),
  devMode: z.boolean().optional(),
  data: z.unknown().optional(),
});

export type CheckoutPayload = z.infer<typeof checkoutSchema>;
export type CustomerPayload = z.infer<typeof customerSchema>;
export type AbacatePayWebhook = z.infer<typeof webhookEnvelopeSchema>;

class AbacatePayError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly payload?: unknown,
  ) {
    super(message);
  }
}

async function requestAbacatePay<T>(
  path: string,
  init: RequestInit,
): Promise<T> {
  if (!env.ABACATEPAY_API_KEY) {
    throw new AbacatePayError(
      "ABACATEPAY_API_KEY nao configurada.",
      503,
    );
  }

  const response = await fetch(`${appEnv.abacatePayBaseUrl}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${env.ABACATEPAY_API_KEY}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new AbacatePayError(
      "Falha ao comunicar com a AbacatePay.",
      response.status,
      payload,
    );
  }

  return payload as T;
}

export async function createCustomer(payload: CustomerPayload) {
  return requestAbacatePay<{
    data: { id: string; metadata: CustomerPayload };
    error: unknown;
  }>(appEnv.abacatePayCustomerApiPath, {
    method: "POST",
    body: JSON.stringify(customerSchema.parse(payload)),
  });
}

export async function createBillingCheckout(payload: CheckoutPayload) {
  const parsed = checkoutSchema.parse(payload);
  let customerId = parsed.customerId;

  if (!customerId && parsed.customer) {
    try {
      const customer = await createCustomer(parsed.customer);
      customerId = customer.data.id;
    } catch {
      // Fallback para o fluxo nativo da billing, que aceita customer inline.
    }
  }

  const requestBody = {
    ...parsed,
    customerId,
    customer: customerId ? undefined : parsed.customer,
  };

  return requestAbacatePay<{
    data: {
      id: string;
      url: string;
      amount: number;
      status: string;
      methods: string[];
      devMode: boolean;
    };
    error: unknown;
  }>("/v1/billing/create", {
    method: "POST",
    body: JSON.stringify(requestBody),
  });
}

export function verifyAbacatePaySignature(
  rawBody: string,
  signatureFromHeader: string,
) {
  if (!env.ABACATEPAY_PUBLIC_KEY) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac("sha256", env.ABACATEPAY_PUBLIC_KEY)
    .update(Buffer.from(rawBody, "utf8"))
    .digest("base64");

  const left = Buffer.from(expectedSignature);
  const right = Buffer.from(signatureFromHeader);

  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

export function parseWebhookEnvelope(rawPayload: unknown) {
  return webhookEnvelopeSchema.parse(rawPayload);
}

export { AbacatePayError };
