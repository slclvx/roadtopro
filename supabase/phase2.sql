-- Road to Pro — Phase 2 addition
-- Run this in the Supabase SQL editor AFTER supabase/schema.sql

create table if not exists scout_reports (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamptz not null default now(),
  technical int not null,
  physical int not null,
  mental int not null,
  creativity int not null,
  weakness text not null,
  recommendation text not null
);

-- Quiz + match sim results (optional history, used for a lightweight streak/accuracy count)
create table if not exists quiz_attempts (
  id uuid primary key default uuid_generate_v4(),
  quiz_id text not null,
  quiz_type text not null, -- 'iq_quiz' | 'match_sim'
  correct boolean not null,
  completed_at timestamptz not null default now()
);
