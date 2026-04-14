import { z } from "zod";

const appStageSchema = z.enum(["development", "production"]);

const envSchema = z.object({
  NEXT_PUBLIC_APP_STAGE: appStageSchema.optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  ABACATEPAY_API_BASE_URL: z.string().url().optional(),
  ABACATEPAY_API_KEY: z.string().min(1).optional(),
  ABACATEPAY_PUBLIC_KEY: z.string().min(1).optional(),
  ABACATEPAY_WEBHOOK_SECRET: z.string().min(1).optional(),
  ABACATEPAY_CUSTOMER_API_PATH: z.string().min(1).optional(),
  ABACATEPAY_DEV_MODE: z.enum(["true", "false"]).optional(),
  SENTRY_DSN: z.string().url().optional(),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_APP_STAGE: process.env.NEXT_PUBLIC_APP_STAGE,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  ABACATEPAY_API_BASE_URL: process.env.ABACATEPAY_API_BASE_URL,
  ABACATEPAY_API_KEY: process.env.ABACATEPAY_API_KEY,
  ABACATEPAY_PUBLIC_KEY: process.env.ABACATEPAY_PUBLIC_KEY,
  ABACATEPAY_WEBHOOK_SECRET: process.env.ABACATEPAY_WEBHOOK_SECRET,
  ABACATEPAY_CUSTOMER_API_PATH: process.env.ABACATEPAY_CUSTOMER_API_PATH,
  ABACATEPAY_DEV_MODE: process.env.ABACATEPAY_DEV_MODE,
  SENTRY_DSN: process.env.SENTRY_DSN,
});

export const env = parsed.success ? parsed.data : {};

const appStage =
  env.NEXT_PUBLIC_APP_STAGE ??
  (process.env.NODE_ENV === "production" ? "production" : "development");

export const appEnv = {
  stage: appStage,
  isDevelopment: appStage === "development",
  isProduction: appStage === "production",
  appUrl: env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supabaseUrl:
    env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co",
  supabaseAnonKey:
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-supabase-anon-key",
  supabaseServiceRoleKey:
    env.SUPABASE_SERVICE_ROLE_KEY ?? "placeholder-supabase-service-role-key",
  abacatePayBaseUrl:
    env.ABACATEPAY_API_BASE_URL ?? "https://api.abacatepay.com",
  abacatePayWebhookSecret: env.ABACATEPAY_WEBHOOK_SECRET,
  abacatePayCustomerApiPath:
    env.ABACATEPAY_CUSTOMER_API_PATH ?? "/v1/customer/create",
  abacatePayDevMode:
    env.ABACATEPAY_DEV_MODE === undefined
      ? appStage !== "production"
      : env.ABACATEPAY_DEV_MODE === "true",
  sentryDsn: env.SENTRY_DSN,
};

export const integrationStatus = {
  supabase:
    Boolean(env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  supabaseAdmin:
    Boolean(env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(env.SUPABASE_SERVICE_ROLE_KEY),
  abacatePay: Boolean(env.ABACATEPAY_API_KEY),
  abacatePayWebhook:
    Boolean(env.ABACATEPAY_PUBLIC_KEY) && Boolean(env.ABACATEPAY_WEBHOOK_SECRET),
  sentry: Boolean(env.SENTRY_DSN),
};
