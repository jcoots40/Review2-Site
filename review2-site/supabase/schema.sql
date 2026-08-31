-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('restaurant','movie')),
  name text not null,
  subtitle text,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) >= 15),
  status text not null default 'published' check (status in ('published','hidden','removed')),
  created_at timestamptz not null default now()
);

create table if not exists public.review_ratings (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  useful int not null check (useful between 1 and 5),
  fair int not null check (fair between 1 and 5),
  clear int not null check (clear between 1 and 5),
  credible int not null check (credible between 1 and 5),
  created_at timestamptz not null default now(),
  unique(review_id,user_id)
);

alter table public.items enable row level security;
alter table public.reviews enable row level security;
alter table public.review_ratings enable row level security;

create policy "items are publicly readable" on public.items for select using (true);
create policy "published reviews are publicly readable" on public.reviews for select using (status='published');
create policy "authenticated users create reviews" on public.reviews for insert to authenticated with check (auth.uid()=user_id);
create policy "users update own reviews" on public.reviews for update to authenticated using (auth.uid()=user_id);
create policy "review ratings publicly readable" on public.review_ratings for select using (true);
create policy "authenticated users rate reviews" on public.review_ratings for insert to authenticated with check (auth.uid()=user_id);
create policy "users update own review rating" on public.review_ratings for update to authenticated using (auth.uid()=user_id);
