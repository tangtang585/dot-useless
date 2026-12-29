create table if not exists public.squares (
  id bigint generated always as identity primary key,
  x integer not null check (x between 0 and 999),
  y integer not null check (y between 0 and 999),
  username text not null check (char_length(username) between 1 and 32),
  color text not null check (color ~ '^#[0-9a-fA-F]{6}$'),
  claim_mode text not null check (claim_mode in ('math','video')),
  created_at timestamptz not null default now(),
  constraint squares_unique_coordinate unique (x,y)
);
alter table public.squares enable row level security;
drop policy if exists "Anyone can read claimed squares" on public.squares;
create policy "Anyone can read claimed squares" on public.squares for select to anon, authenticated using (true);
revoke insert, update, delete on public.squares from anon, authenticated;
grant select on public.squares to anon, authenticated;
