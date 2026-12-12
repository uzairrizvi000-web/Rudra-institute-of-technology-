-- Rudra Institute of Technology (RIT) — Supabase Database Schema
-- Run this script once in your Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

create table if not exists public.admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  student_name text not null check (char_length(trim(student_name)) between 2 and 120),
  mobile text not null check (mobile ~ '^[6-9][0-9]{9}$'),
  email text not null check (char_length(trim(email)) between 5 and 160),
  interested_course text not null check (char_length(trim(interested_course)) between 1 and 120),
  previous_qualification text not null check (char_length(trim(previous_qualification)) between 2 and 160),
  message text not null default '' check (char_length(message) <= 1000),
  source_page text not null default 'admissions'
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 160),
  phone text not null default '' check (phone = '' or phone ~ '^[6-9][0-9]{9}$'),
  subject text not null check (char_length(trim(subject)) between 2 and 160),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  source_page text not null default 'contact'
);

alter table public.admission_enquiries enable row level security;
alter table public.contact_messages enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.admission_enquiries to anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;

-- Public website visitors can submit new enquiries/messages only.
-- Reading rows remains restricted to authenticated dashboard/service-role admins.
drop policy if exists "Allow public admission enquiry inserts" on public.admission_enquiries;
create policy "Allow public admission enquiry inserts"
  on public.admission_enquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(student_name)) >= 2
    and mobile ~ '^[6-9][0-9]{9}$'
    and char_length(trim(email)) >= 5
  );

drop policy if exists "Allow public contact message inserts" on public.contact_messages;
create policy "Allow public contact message inserts"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) >= 2
    and char_length(trim(email)) >= 5
    and char_length(trim(message)) >= 10
  );
