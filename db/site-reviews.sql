-- Reviews submitted on yatharthchauhan.me/review. Written by the server with the service role key
-- (src/lib/review-store.ts). RLS on with no policies: anon and authenticated clients cannot read or
-- write. Approve by setting status = 'approved' in the Supabase table editor; 'removed' hides it.
-- display_name is first name + surname initial, computed on the server. email is never shown.
create table if not exists public.site_reviews (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 2 and 60),
  email text not null check (char_length(email) between 5 and 200),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 20 and 1200),
  worked_with text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'removed')),
  consent_version text not null,
  created_at timestamptz not null default now(),
  approved_at timestamptz
);
create index if not exists site_reviews_status_idx on public.site_reviews (status, created_at desc);
alter table public.site_reviews enable row level security;
