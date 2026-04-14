import Link from "next/link";
import { ArrowLeft, CircleAlert, LockKeyhole } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { integrationStatus } from "@/lib/env";
import { signInAction } from "@/modules/auth/actions";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <Badge variant={integrationStatus.supabase ? "default" : "warning"}>
          {integrationStatus.supabase ? "Supabase conectado" : "Modo demo"}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="rounded-[34px] bg-[rgba(16,32,51,0.96)] text-white">
          <CardHeader>
            <Badge className="w-fit bg-white/12 text-white">
              Auth com Supabase
            </Badge>
            <CardTitle className="text-4xl">
              Acesso centralizado para equipes multiempresa.
            </CardTitle>
            <CardDescription className="text-white/72">
              O form usa Server Actions. Quando as variaveis do Supabase forem
              configuradas, o login real passa a funcionar no mesmo endpoint.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(13,107,87,0.12)] text-[var(--primary)]">
                <LockKeyhole className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Entrar na operacao</CardTitle>
                <CardDescription>
                  Use o dashboard demo ou conecte o Auth real.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          {params.error ? (
            <div className="mb-4 flex items-start gap-3 rounded-[24px] border border-[rgba(177,69,52,0.18)] bg-[rgba(177,69,52,0.08)] px-4 py-3 text-sm text-[var(--danger)]">
              <CircleAlert className="mt-0.5 h-4 w-4" />
              <span>{params.error}</span>
            </div>
          ) : null}

          <form action={signInAction} className="space-y-4">
            <Input
              type="email"
              name="email"
              placeholder="voce@empresa.com"
              autoComplete="email"
            />
            <Input
              type="password"
              name="password"
              placeholder="Sua senha"
              autoComplete="current-password"
            />
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Entrar com Supabase</Button>
              <Button variant="secondary" asChild>
                <Link href="/dashboard">Abrir dashboard demo</Link>
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
