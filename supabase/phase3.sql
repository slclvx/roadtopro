-- Road to Pro — Phase 3 addition
-- Run this in the Supabase SQL editor AFTER supabase/schema.sql and supabase/phase2.sql

alter table player_profile add column if not exists date_of_birth date;
alter table player_profile add column if not exists weight_lbs numeric;
alter table player_profile add column if not exists secondary_position text;
alter table player_profile add column if not exists club text default 'Individual Training';
alter table player_profile add column if not exists jersey_number int;
alter table player_profile add column if not exists nationality text;
alter table player_profile add column if not exists city text default 'Las Vegas, NV';
alter table player_profile add column if not exists onboarding_completed boolean not null default false;

-- Snapshot of attributes + overall every time training is logged, so progress can be graphed over time
create table if not exists attribute_history (
  id uuid primary key default uuid_generate_v4(),
  recorded_at timestamptz not null default now(),
  overall int not null,
  acceleration int not null,
  sprint_speed int not null,
  finishing int not null,
  shot_power int not null,
  long_shots int not null,
  short_passing int not null,
  vision int not null,
  crossing int not null,
  ball_control int not null,
  dribbling int not null,
  agility int not null,
  interceptions int not null,
  defensive_awareness int not null,
  strength int not null,
  stamina int not null,
  balance int not null,
  soccer_iq int not null,
  composure int not null,
  confidence int not null
);
