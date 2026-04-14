# Pegasus SaaS

Base SaaS multiempresa para CRM + financeiro em `Next.js App Router`, com fundacao pronta para `Supabase`, `Vercel`, `Sentry` e `AbacatePay`.

## O que ja esta pronto

- Landing e fluxo de navegacao para o produto.
- Dashboard com modulos de `CRM`, `Financeiro`, `Inteligencia`, `Admin` e `Cobrancas`.
- Clientes Supabase para browser, server e service role.
- Server Actions para autenticacao com Supabase.
- Route Handlers para `healthcheck`, `checkout` e `webhook` da AbacatePay.
- Migration SQL com schema inicial, helper de perfil, RBAC base e RLS por organizacao.
- Estrutura visual no padrao `Tailwind + componentes estilo shadcn/ui`.

## Estrutura

```txt
app/
  api/
  dashboard/
  pricing/
  sign-in/
components/
  dashboard/
  ui/
lib/
  supabase/
modules/
  auth/
supabase/
  migrations/
types/
```

## Modos de ambiente

O projeto agora trabalha com dois modos explicitos:

- `development`: desenvolvimento local e deploy dev na Vercel via Preview
- `production`: execucao local em modo producao e deploy final na Vercel

Arquivos de exemplo:

- `.env.development.example`
- `.env.production.example`
- `.env.example` como base generica

Variaveis principais:

```bash
NEXT_PUBLIC_APP_STAGE=development|production
ABACATEPAY_DEV_MODE=true|false
```

`NEXT_PUBLIC_APP_STAGE` define o modo da aplicacao.

`ABACATEPAY_DEV_MODE` agora segue o modo da app quando nao for informado:

- `development` => `true`
- `production` => `false`

Importante:
Evite usar `.env.local` se quiser manter `dev` e `prod` separados, porque o Next.js carrega `.env.local` nos dois modos e ele sobrescreve os arquivos especificos.

## Como rodar localmente

Instale as dependencias:

```bash
npm install
```

### Versao dev

1. Copie o template dev:

```bash
cp .env.development.example .env.development.local
```

2. Rode:

```bash
npm run start:dev
```

Atalho equivalente:

```bash
npm run dev
```

### Versao prod local

1. Copie o template prod:

```bash
cp .env.production.example .env.production.local
```

2. Rode:

```bash
npm run start:prod
```

Se quiser separar build e start:

```bash
npm run build
npm run start
```

### Como validar o modo ativo

Abra:

```bash
http://localhost:3000/api/health
```

O endpoint retorna:

- `mode.app`
- `mode.node`
- `mode.vercel`
- `flags.abacatePayDevMode`

Esperado:

- local dev => `mode.app = development`
- local prod => `mode.app = production`

## Supabase

1. Criar o projeto no Supabase.
2. Aplicar a migration `supabase/migrations/202604120001_initial_schema.sql`.
3. Configurar `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`.
4. Criar usuarios no Auth para testar o fluxo real de login.

## Vercel

Na Vercel, trate assim:

- `Preview` = ambiente dev
- `Production` = ambiente prod

Primeira vinculacao do projeto:

```bash
npx vercel@latest link
```

### Subir a versao dev para a Vercel

1. Sincronize as variaveis de Preview:

```bash
npm run vercel:pull:dev
```

2. Faca o deploy Preview:

```bash
npm run vercel:dev
```

Esse comando cria uma URL de preview.

### Subir a versao prod para a Vercel

1. Sincronize as variaveis de Production:

```bash
npm run vercel:pull:prod
```

2. Faca o deploy de producao:

```bash
npm run vercel:prod
```

### Como configurar os ambientes na Vercel

- `Preview`: use os mesmos valores do `.env.development.example`
- `Production`: use os mesmos valores do `.env.production.example`

Depois do deploy, valide `/api/health`.

Esperado:

- preview/dev => `mode.app = development`
- production => `mode.app = production`

## AbacatePay

Integracao implementada em:

- `lib/abacatepay.ts`
- `app/api/billing/checkout/route.ts`
- `app/api/webhooks/abacatepay/route.ts`

Fluxo atual:

1. O frontend envia o payload para `POST /api/billing/checkout`.
2. O backend valida com Zod.
3. Quando necessario, cria o cliente na AbacatePay.
4. Em seguida cria a cobranca via `/v1/billing/create`.
5. O webhook recebe eventos como `billing.paid`, `pix.paid`, `pix.expired` e `withdraw.paid`.

Observacao:
O handler de webhook usa `webhookSecret` na query string e tenta validar HMAC via header `x-webhook-signature`, seguindo a recomendacao da documentacao v1 da AbacatePay. Se sua conta usar outro formato de assinatura, ajuste `verifyAbacatePaySignature`.

## Paginas principais

- `/`
- `/pricing`
- `/sign-in`
- `/dashboard`
- `/dashboard/crm`
- `/dashboard/financeiro`
- `/dashboard/inteligencia`
- `/dashboard/admin`
- `/dashboard/cobrancas`

## Endpoints internos

- `GET /api/health`
- `POST /api/billing/checkout`
- `POST /api/webhooks/abacatepay`

## Proximo passo recomendado

1. Aplicar a migration no Supabase.
2. Subir as variaveis de Preview e Production na Vercel.
3. Ligar Auth real.
4. Configurar webhook e token da AbacatePay.
5. Trocar os dados mockados por queries reais no Supabase.
