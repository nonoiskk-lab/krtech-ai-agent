-- Run this in the Supabase SQL Editor when lead storage is enabled.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  business_name text,
  email text,
  phone text,
  requirement text,
  source text not null default 'website-chat',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
-- No public read/write policies are intentionally created.
-- Insert leads through a server-side route using the service role key only.