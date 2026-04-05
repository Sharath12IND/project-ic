create extension if not exists pgcrypto;

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  registration_id uuid not null references public.registrations(id) on delete cascade,
  admin_username text not null,
  reason text,
  metadata jsonb not null default '{}'::jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_logs_registration_id_idx
  on public.admin_audit_logs (registration_id);

create index if not exists admin_audit_logs_created_at_idx
  on public.admin_audit_logs (created_at desc);

alter table public.admin_audit_logs enable row level security;

-- Intentionally no RLS policies.
-- This table is written only from protected server-side admin API routes.
