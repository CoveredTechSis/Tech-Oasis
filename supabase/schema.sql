create table if not exists public.orders (
 reference text primary key,
 created_at timestamptz not null default now(),
 customer jsonb not null,
 items jsonb not null,
 subtotal integer not null check (subtotal > 0),
 delivery integer not null check (delivery >= 0),
 total integer not null check (total = subtotal + delivery),
 status text not null default 'pending' check (status in ('pending','paid')),
 paid_at timestamptz
);
create table if not exists public.consultations (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null, email text not null, phone text not null,
 service text not null, budget text not null, location text not null, details text not null
);
alter table public.orders enable row level security;
alter table public.consultations enable row level security;
revoke all on public.orders, public.consultations from anon, authenticated;
grant select, insert, update on public.orders, public.consultations to service_role;
