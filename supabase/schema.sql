-- =====================================================================
-- CIIA website - Supabase schema
-- Run once in: Supabase Dashboard > SQL Editor > New query
-- Safe to re-run (idempotent).
-- =====================================================================

-- ---------- 1. Admin allow-list ---------------------------------------
-- Only users listed here can read leads or edit site content.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- 2. Site content (one row per admin-panel section) ---------
-- keys: hero, stats, testimonials, posts, contact, partners, faqs,
--       branding, seo, services, visibility
create table if not exists public.site_content (
  key         text primary key check (key ~ '^[a-z_]{1,40}$'),
  value       jsonb not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users(id)
);

create or replace function public.touch_site_content()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

drop trigger if exists trg_touch_site_content on public.site_content;
create trigger trg_touch_site_content
before insert or update on public.site_content
for each row execute function public.touch_site_content();

-- ---------- 3. Leads (chatbot + contact form) -------------------------
create table if not exists public.leads (
  id                uuid primary key default gen_random_uuid(),
  source            text not null check (source in ('chatbot', 'contact_form')),
  name              text not null check (char_length(name)  between 1 and 120),
  email             text          check (email is null or (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  phone             text          check (phone is null or char_length(phone) <= 40),
  message           text          check (message is null or char_length(message) <= 5000),
  original_question text          check (original_question is null or char_length(original_question) <= 1000),
  status            text not null default 'new' check (status in ('new', 'contacted', 'closed', 'spam')),
  notes             text,
  created_at        timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);

-- ---------- 4. Row Level Security -------------------------------------
alter table public.admins       enable row level security;
alter table public.site_content enable row level security;
alter table public.leads        enable row level security;

-- admins: a signed-in user may only see their own row (used by the admin login check)
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- site_content: public can read, only admins can write
drop policy if exists "content public read"  on public.site_content;
drop policy if exists "content admin insert" on public.site_content;
drop policy if exists "content admin update" on public.site_content;
drop policy if exists "content admin delete" on public.site_content;
create policy "content public read"  on public.site_content for select to anon, authenticated using (true);
create policy "content admin insert" on public.site_content for insert to authenticated with check (public.is_admin());
create policy "content admin update" on public.site_content for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "content admin delete" on public.site_content for delete to authenticated using (public.is_admin());

-- leads: anyone can submit (insert only, forced to a clean 'new' state);
--        only admins can read / triage / delete
drop policy if exists "leads public insert" on public.leads;
drop policy if exists "leads admin read"    on public.leads;
drop policy if exists "leads admin update"  on public.leads;
drop policy if exists "leads admin delete"  on public.leads;
create policy "leads public insert" on public.leads
  for insert to anon, authenticated
  with check (status = 'new' and notes is null);
create policy "leads admin read"   on public.leads for select to authenticated using (public.is_admin());
create policy "leads admin update" on public.leads for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "leads admin delete" on public.leads for delete to authenticated using (public.is_admin());

-- ---------- 4b. Table privileges --------------------------------------
-- Newer Supabase projects don't auto-grant table access to the API roles.
-- Without these you get "permission denied for table ...". RLS (above) still
-- decides which rows each role may touch.
grant usage on schema public to anon, authenticated;

grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;

grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

grant select on public.admins to authenticated;

-- ---------- 5. After creating your admin user -------------------------
-- Dashboard > Authentication > Users > Add user, then run (use your email):
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'you@example.com';
