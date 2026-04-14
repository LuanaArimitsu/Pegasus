import { appEnv, integrationStatus } from "@/lib/env";

export async function GET() {
  return Response.json({
    ok: true,
    mode: {
      app: appEnv.stage,
      node: process.env.NODE_ENV ?? "development",
      vercel: process.env.VERCEL_ENV ?? "local",
    },
    flags: {
      abacatePayDevMode: appEnv.abacatePayDevMode,
    },
    services: integrationStatus,
    timestamp: new Date().toISOString(),
  });
}
