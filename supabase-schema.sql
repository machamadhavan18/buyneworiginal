-- Buynew Original Products — Supabase Shared Database + Admin Allow-List Schema
-- Run this once inside Supabase Dashboard -> SQL Editor -> New Query

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  brand text default 'Curated Pick',
  category text not null default 'Gadgets & Electronics',
  price numeric,
  old_price numeric,
  rating numeric default 4.4,
  review_count integer default 120,
  tag text default 'Featured',
  is_deal boolean not null default false,
  deal_note text default '',
  emoji text default '✦',
  image text default '',
  description text default '',
  features jsonb not null default '[]'::jsonb,
  pros jsonb not null default '[]'::jsonb,
  cons jsonb not null default '[]'::jsonb,
  platforms jsonb not null default '{"amazon":true,"flipkart":true,"meesho":false}'::jsonb,
  primary_platform text default 'auto',
  amazon text default '',
  amazon_price numeric,
  flipkart text default '',
  flipkart_price numeric,
  meesho text default '',
  meesho_price numeric,
  video text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.site_settings enable row level security;

-- Public visitors can read products and channel settings
drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read settings" on public.site_settings;
create policy "Public can read settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

-- Only allow-listed admin UUIDs in public.admin_users can edit products or settings
drop policy if exists "Admins can read own admin row" on public.admin_users;
create policy "Admins can read own admin row"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can upsert settings" on public.site_settings;
create policy "Admins can upsert settings"
  on public.site_settings for all
  to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- After creating your user in Authentication -> Users, add their UUID here:
-- insert into public.admin_users (user_id) values ('YOUR-USER-UUID');
