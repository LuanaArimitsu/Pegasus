create extension if not exists pgcrypto;

create or replace function public.set_current_timestamp_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  plan text not null default 'Scale',
  status text not null default 'trial',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  key text not null,
  name text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (organization_id, key)
);

create table if not exists public.permissions (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  description text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (role_id, permission_id)
);

create table if not exists public.organization_users (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role_id uuid references public.roles(id) on delete set null,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (organization_id, profile_id)
);

create or replace function public.current_user_organization_ids()
returns setof uuid
language sql
stable
as $$
  select organization_id
  from public.organization_users
  where profile_id = auth.uid();
$$;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  tax_id text,
  segment text,
  website text,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  full_name text not null,
  email text,
  phone text,
  role text,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  company_name text not null,
  contact_name text,
  contact_email text,
  source text,
  status text not null default 'new',
  score integer not null default 0,
  estimated_value numeric(14,2) not null default 0,
  owner_id uuid references public.profiles(id) on delete set null,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.pipelines (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.pipeline_stages (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  pipeline_id uuid not null references public.pipelines(id) on delete cascade,
  name text not null,
  position integer not null,
  probability integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  pipeline_id uuid references public.pipelines(id) on delete set null,
  pipeline_stage_id uuid references public.pipeline_stages(id) on delete set null,
  company_id uuid references public.companies(id) on delete set null,
  contact_id uuid references public.contacts(id) on delete set null,
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  amount numeric(14,2) not null default 0,
  probability integer not null default 0,
  status text not null default 'open',
  close_date date,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  deal_id uuid references public.deals(id) on delete set null,
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  description text,
  priority text not null default 'Media',
  status text not null default 'open',
  due_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  kind text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cost_centers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  code text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.receivables (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  category_id uuid references public.categories(id) on delete set null,
  cost_center_id uuid references public.cost_centers(id) on delete set null,
  description text not null,
  amount numeric(14,2) not null,
  due_date date not null,
  status text not null default 'open',
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.payables (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  category_id uuid references public.categories(id) on delete set null,
  cost_center_id uuid references public.cost_centers(id) on delete set null,
  description text not null,
  amount numeric(14,2) not null,
  due_date date not null,
  status text not null default 'open',
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cash_entries (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  cost_center_id uuid references public.cost_centers(id) on delete set null,
  entry_date date not null,
  direction text not null,
  amount numeric(14,2) not null,
  description text not null,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.billing_customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  external_customer_id text not null,
  name text not null,
  email text,
  tax_id text,
  cellphone text,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (organization_id, external_customer_id)
);

create table if not exists public.billings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  billing_customer_id uuid references public.billing_customers(id) on delete set null,
  external_billing_id text not null,
  external_reference text,
  status text not null default 'pending',
  amount numeric(14,2) not null default 0,
  payment_url text,
  raw_payload jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (organization_id, external_billing_id)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  module text not null,
  payload jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.email),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create trigger set_organizations_updated_at
before update on public.organizations
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_profiles_updated_at
before update on public.profiles
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_roles_updated_at
before update on public.roles
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_organization_users_updated_at
before update on public.organization_users
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_companies_updated_at
before update on public.companies
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_contacts_updated_at
before update on public.contacts
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_leads_updated_at
before update on public.leads
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_pipelines_updated_at
before update on public.pipelines
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_pipeline_stages_updated_at
before update on public.pipeline_stages
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_deals_updated_at
before update on public.deals
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_tasks_updated_at
before update on public.tasks
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_categories_updated_at
before update on public.categories
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_cost_centers_updated_at
before update on public.cost_centers
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_receivables_updated_at
before update on public.receivables
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_payables_updated_at
before update on public.payables
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_cash_entries_updated_at
before update on public.cash_entries
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_billing_customers_updated_at
before update on public.billing_customers
for each row execute procedure public.set_current_timestamp_updated_at();

create trigger set_billings_updated_at
before update on public.billings
for each row execute procedure public.set_current_timestamp_updated_at();

insert into public.permissions (key, description)
values
  ('dashboard_view', 'Visualizar dashboard executivo'),
  ('crm_manage', 'Gerenciar CRM'),
  ('pipeline_manage', 'Gerenciar pipeline'),
  ('task_manage', 'Gerenciar tarefas'),
  ('receivables_manage', 'Gerenciar contas a receber'),
  ('payables_manage', 'Gerenciar contas a pagar'),
  ('dre_view', 'Visualizar DRE e relatorios'),
  ('billing_manage', 'Gerenciar cobrancas e checkout'),
  ('audit_view', 'Visualizar trilha de auditoria'),
  ('full_access', 'Acesso administrativo total')
on conflict (key) do nothing;

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.organization_users enable row level security;
alter table public.companies enable row level security;
alter table public.contacts enable row level security;
alter table public.leads enable row level security;
alter table public.pipelines enable row level security;
alter table public.pipeline_stages enable row level security;
alter table public.deals enable row level security;
alter table public.tasks enable row level security;
alter table public.categories enable row level security;
alter table public.cost_centers enable row level security;
alter table public.receivables enable row level security;
alter table public.payables enable row level security;
alter table public.cash_entries enable row level security;
alter table public.billing_customers enable row level security;
alter table public.billings enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles select self"
on public.profiles
for select
using (id = auth.uid());

create policy "profiles update self"
on public.profiles
for update
using (id = auth.uid())
with check (id = auth.uid());

create policy "permissions read all"
on public.permissions
for select
using (auth.uid() is not null);

create policy "organizations member access"
on public.organizations
for all
using (id in (select public.current_user_organization_ids()))
with check (id in (select public.current_user_organization_ids()));

create policy "roles member access"
on public.roles
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "role_permissions member access"
on public.role_permissions
for all
using (
  role_id in (
    select id from public.roles
    where organization_id in (select public.current_user_organization_ids())
  )
)
with check (
  role_id in (
    select id from public.roles
    where organization_id in (select public.current_user_organization_ids())
  )
);

create policy "organization_users member access"
on public.organization_users
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "companies member access"
on public.companies
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "contacts member access"
on public.contacts
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "leads member access"
on public.leads
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "pipelines member access"
on public.pipelines
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "pipeline_stages member access"
on public.pipeline_stages
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "deals member access"
on public.deals
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "tasks member access"
on public.tasks
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "categories member access"
on public.categories
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "cost_centers member access"
on public.cost_centers
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "receivables member access"
on public.receivables
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "payables member access"
on public.payables
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "cash_entries member access"
on public.cash_entries
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "billing_customers member access"
on public.billing_customers
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "billings member access"
on public.billings
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));

create policy "audit_logs member access"
on public.audit_logs
for all
using (organization_id in (select public.current_user_organization_ids()))
with check (organization_id in (select public.current_user_organization_ids()));
