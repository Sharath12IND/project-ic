create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  pass_type text not null,
  pass_label text not null,
  stall_type text,
  full_name text not null,
  company_name text,
  email text not null,
  phone text not null,
  aadhaar text,
  cin text,
  gst_number text,
  institution text,
  designation text,
  amount_expected numeric(10,2) not null,
  amount_paid numeric(10,2) not null default 0,
  currency text not null default 'INR',
  payment_status text not null default 'pending' check (payment_status in ('pending', 'initiated', 'paid', 'failed', 'refunded')),
  payment_provider text,
  payment_order_id text,
  payment_transaction_id text,
  paid_at timestamptz,
  form_data jsonb not null,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists registrations_pass_type_idx on public.registrations (pass_type);
create index if not exists registrations_payment_status_idx on public.registrations (payment_status);
create index if not exists registrations_submitted_at_idx on public.registrations (submitted_at desc);
create index if not exists registrations_email_idx on public.registrations (email);
create unique index if not exists registrations_payment_order_unique_idx on public.registrations (payment_order_id) where payment_order_id is not null;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists registrations_set_updated_at on public.registrations;
create trigger registrations_set_updated_at
before update on public.registrations
for each row execute function public.set_updated_at();

alter table public.registrations enable row level security;

-- Intentionally no RLS policies.
-- Writes are done only through server API using SUPABASE_SERVICE_ROLE_KEY.
