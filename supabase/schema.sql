-- Supabase starter schema for The Million Square.
-- Apply only when ready to build the live purchase backend.
create table if not exists public.squares (
  x integer not null check (x >= 0 and x < 1000),
  y integer not null check (y >= 0 and y < 1000),
  status text not null default 'available' check (status in ('available','reserved','sold')),
  display_name text,
  website_url text,
  image_url text,
  country text,
  order_id text,
  purchased_at timestamptz,
  primary key (x, y)
);
create index if not exists squares_status_idx on public.squares(status);
alter table public.squares enable row level security;
-- Public read access for the wall only. Writes must go through trusted server code.
create policy "Anyone can view squares" on public.squares for select using (true);
