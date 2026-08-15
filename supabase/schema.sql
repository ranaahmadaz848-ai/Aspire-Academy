-- ============================================================
-- AspireAcademy — Core Database Schema (Supabase / Postgres)
-- Run this in Supabase SQL Editor after creating your project.
-- ============================================================

-- Student profiles (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  city text,
  language_pref text default 'en' check (language_pref in ('en','ur')),
  education_level text,          -- e.g. Intermediate, A-Levels
  intended_field text,           -- Medicine, Engineering, CS, Business...
  budget_range text,
  plan text default 'free' check (plan in ('free','premium')),
  onboarding_completed boolean default false,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "profiles are self-managed" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- Universities directory
create table if not exists public.universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  type text check (type in ('public','private')),
  sector text,                    -- Medicine, Engineering, Business...
  website text,
  logo_url text,
  min_merit numeric,
  source text,                    -- where data was verified
  last_updated date,
  created_at timestamptz default now()
);
alter table public.universities enable row level security;
create policy "universities are publicly readable" on public.universities
  for select using (true);

-- Programs offered per university
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references public.universities(id) on delete cascade,
  name text not null,
  degree_level text,              -- Bachelor's, Master's
  duration_years numeric,
  annual_fee numeric,
  merit_formula jsonb,            -- weighting used by merit calculator
  created_at timestamptz default now()
);
alter table public.programs enable row level security;
create policy "programs are publicly readable" on public.programs
  for select using (true);

-- Scholarships
create table if not exists public.scholarships (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  provider text,
  eligibility text,
  benefit text,
  deadline date,
  apply_url text,
  source text,
  last_updated date,
  created_at timestamptz default now()
);
alter table public.scholarships enable row level security;
create policy "scholarships are publicly readable" on public.scholarships
  for select using (true);

-- Saved universities / scholarships (student's saved list)
create table if not exists public.saved_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  item_type text check (item_type in ('university','scholarship')),
  item_id uuid not null,
  created_at timestamptz default now(),
  unique (profile_id, item_type, item_id)
);
alter table public.saved_items enable row level security;
create policy "saved items are self-managed" on public.saved_items
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Merit calculation records
create table if not exists public.merit_records (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  program_id uuid references public.programs(id) on delete set null,
  matric_pct numeric,
  fsc_pct numeric,
  test_pct numeric,
  aggregate numeric,
  created_at timestamptz default now()
);
alter table public.merit_records enable row level security;
create policy "merit records are self-managed" on public.merit_records
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Application tracker
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  university_id uuid references public.universities(id) on delete set null,
  program_id uuid references public.programs(id) on delete set null,
  status text default 'planning' check (status in ('planning','submitted','under_review','accepted','rejected','waitlisted')),
  deadline date,
  notes text,
  created_at timestamptz default now()
);
alter table public.applications enable row level security;
create policy "applications are self-managed" on public.applications
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Deadlines / reminders
create table if not exists public.deadlines (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  category text check (category in ('exam','application','scholarship','other')),
  due_date date not null,
  created_at timestamptz default now()
);
alter table public.deadlines enable row level security;
create policy "deadlines are self-managed" on public.deadlines
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
