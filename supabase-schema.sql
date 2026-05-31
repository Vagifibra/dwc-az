-- ══════════════════════════════════════════════════════
-- DWC.AZ — Supabase Database Schema
-- Supabase Dashboard → SQL Editor-ə yapışdırın və Run edin
-- ══════════════════════════════════════════════════════

-- ── 1. USERS ─────────────────────────────────────────
create table public.users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  name        text not null,
  bio         text,
  linkedin    text,
  avatar_url  text,
  role        text not null default 'member' check (role in ('member','editor','super_admin')),
  created_at  timestamptz not null default now()
);

-- ── 2. JOBS ──────────────────────────────────────────
create table public.jobs (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  company        text not null,
  salary         text,
  category       text not null,
  mode           text not null check (mode in ('Remote','Ofis','Hibrid')),
  type           text not null check (type in ('Tam ştat','Yarım ştat','Freelance','Equity')),
  description    text,
  tags           text[] default '{}',
  contact_email  text not null,
  status         text not null default 'pending' check (status in ('pending','active','rejected')),
  submitted_by   uuid references public.users(id) on delete set null,
  created_at     timestamptz not null default now()
);

-- ── 3. EVENTS ────────────────────────────────────────
create table public.events (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  description  text,
  date         text not null,
  time         text not null,
  location     text not null,
  type         text not null,
  capacity     integer not null default 50,
  color        text not null default '#FF6B35',
  gradient     text not null default 'linear-gradient(135deg,#FF6B35,#F7931E)',
  created_at   timestamptz not null default now()
);

-- ── 4. EVENT REGISTRATIONS ───────────────────────────
create table public.event_registrations (
  id         uuid primary key default gen_random_uuid(),
  event_id   uuid not null references public.events(id) on delete cascade,
  user_id    uuid references public.users(id) on delete set null,
  name       text not null,
  email      text not null,
  created_at timestamptz not null default now(),
  unique(event_id, email)
);

-- ── 5. NEWSLETTER SUBSCRIBERS ────────────────────────
create table public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  name       text,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

-- ── 6. ADMIN ROLES ───────────────────────────────────
create table public.admin_roles (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.users(id) on delete cascade,
  level      text not null default 'editor' check (level in ('super','editor')),
  created_at timestamptz not null default now(),
  unique(user_id)
);

-- ══════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS)
-- ══════════════════════════════════════════════════════

alter table public.users enable row level security;
alter table public.jobs enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.admin_roles enable row level security;

-- USERS: hər kəs görə bilər, yalnız özü yeniləyə bilər
create policy "Users are viewable by all" on public.users for select using (true);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.users for insert with check (auth.uid() = id);

-- JOBS: aktiv elanlar hər kəsə görünür, pending/rejected yalnız adminə
create policy "Active jobs viewable by all" on public.jobs for select using (status = 'active' or auth.uid() in (select user_id from public.admin_roles));
create policy "Authenticated users can submit jobs" on public.jobs for insert with check (auth.role() = 'authenticated');
create policy "Admins can update jobs" on public.jobs for update using (auth.uid() in (select user_id from public.admin_roles));
create policy "Admins can delete jobs" on public.jobs for delete using (auth.uid() in (select user_id from public.admin_roles));

-- EVENTS: hamı görə bilər, yalnız admin yaza bilər
create policy "Events viewable by all" on public.events for select using (true);
create policy "Admins can manage events" on public.events for all using (auth.uid() in (select user_id from public.admin_roles));

-- EVENT REGISTRATIONS
create policy "Users can see own registrations" on public.event_registrations for select using (auth.uid() = user_id or auth.uid() in (select user_id from public.admin_roles));
create policy "Authenticated users can register" on public.event_registrations for insert with check (auth.role() = 'authenticated');
create policy "Users can cancel own registration" on public.event_registrations for delete using (auth.uid() = user_id);

-- NEWSLETTER
create policy "Anyone can subscribe" on public.newsletter_subscribers for insert with check (true);
create policy "Admins can view subscribers" on public.newsletter_subscribers for select using (auth.uid() in (select user_id from public.admin_roles));
create policy "Admins can manage subscribers" on public.newsletter_subscribers for all using (auth.uid() in (select user_id from public.admin_roles));

-- ADMIN ROLES: yalnız super admin idarə edir
create policy "Anyone can check if admin" on public.admin_roles for select using (true);
create policy "Super admins can manage roles" on public.admin_roles for all using (
  auth.uid() in (select user_id from public.admin_roles where level = 'super')
);

-- ══════════════════════════════════════════════════════
-- İLK SUPER ADMIN ƏLAVƏ ETMƏYİ UNUTMAYIN!
-- Qeydiyyatdan keçdikdən sonra aşağıdakını işlədin:
-- ══════════════════════════════════════════════════════

-- insert into public.admin_roles (user_id, level)
-- values ('YOUR-USER-UUID-HERE', 'super');

-- ── 7. RESOURCES (Faza 3) ─────────────────────────────
create table if not exists public.resources (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  category    text not null,
  emoji       text not null default '📘',
  file_url    text,
  file_size   text,
  downloads   integer not null default 0,
  created_by  uuid references public.users(id) on delete set null,
  created_at  timestamptz not null default now()
);

alter table public.resources enable row level security;
create policy "Resources viewable by all" on public.resources for select using (true);
create policy "Admins can manage resources" on public.resources for all using (auth.uid() in (select user_id from public.admin_roles));

-- Storage bucket (Supabase Dashboard-dan manual yaradın):
-- Storage → New Bucket → Name: "resources" → Public: true
