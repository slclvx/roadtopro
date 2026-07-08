-- Road to Pro: Sebastian's Football Journey
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query)

create extension if not exists "uuid-ossp";

-- Single player profile row
create table if not exists player_profile (
  id int primary key default 1,
  name text not null default 'Sebastian',
  age int not null default 14,
  position text not null default 'CAM',
  position_es text not null default 'Mediapunta',
  preferred_foot text not null default 'Right',
  height text not null default '5''7"-5''8"',
  play_style text not null default 'Complete Midfielder + Explosive Creator',
  overall int not null default 48,
  level int not null default 1,
  xp int not null default 0,
  xp_to_next int not null default 500,
  constraint single_row check (id = 1)
);

insert into player_profile (id) values (1) on conflict (id) do nothing;

-- Attributes (EA FC style, 0-99)
create table if not exists player_attributes (
  player_id int primary key references player_profile(id) default 1,
  acceleration int not null default 50,
  sprint_speed int not null default 55,
  finishing int not null default 45,
  shot_power int not null default 48,
  long_shots int not null default 45,
  short_passing int not null default 50,
  vision int not null default 55,
  crossing int not null default 40,
  ball_control int not null default 48,
  dribbling int not null default 50,
  agility int not null default 55,
  interceptions int not null default 35,
  defensive_awareness int not null default 35,
  strength int not null default 40,
  stamina int not null default 45,
  balance int not null default 55,
  soccer_iq int not null default 40,
  composure int not null default 45,
  confidence int not null default 60
);

insert into player_attributes (player_id) values (1) on conflict (player_id) do nothing;

-- Training session log
create table if not exists training_sessions (
  id uuid primary key default uuid_generate_v4(),
  drill_id text not null,
  drill_name text not null,
  category text not null,
  duration_minutes int not null,
  xp_earned int not null,
  stat_gains jsonb not null default '{}'::jsonb,
  notes text,
  completed_at timestamptz not null default now()
);

-- Career timeline chapters
create table if not exists career_chapters (
  id text primary key,
  sort_order int not null,
  age_range text not null,
  chapter_title text not null,
  team text not null,
  league text,
  goal text not null,
  rating_range text,
  status text not null default 'locked' -- locked | current | complete
);

insert into career_chapters (id, sort_order, age_range, chapter_title, team, league, goal, rating_range, status) values
  ('the-beginning', 1, 'Age 14-15', 'The Beginning', 'Individual Training', 'None', 'Build foundations', '48 -> 60', 'current'),
  ('vegas-prospect', 2, 'Age 15-17', 'The Vegas Prospect', 'Competitive Youth Club', 'Las Vegas Youth League', 'Become noticeable', '60 -> 70', 'locked'),
  ('mexico-dream', 3, 'Age 17-19', 'Mexico Dream', 'Club Tijuana Academy', 'Liga MX Sub-19', 'Earn a professional opportunity', '70 -> 78', 'locked'),
  ('professional-career', 4, 'Age 19+', 'Professional Career', 'Club Tijuana (Xolos)', 'Liga MX', 'Establish a first-team career, chase an elite European move', '78+', 'locked')
on conflict (id) do nothing;

-- Achievements
create table if not exists achievements (
  key text primary key,
  name text not null,
  description text not null,
  unlocked boolean not null default false,
  unlocked_at timestamptz
);

insert into achievements (key, name, description) values
  ('first-touches', 'First 1,000 Touches', 'Log your first 1,000 ball touches in training'),
  ('weak-foot-goal', 'First Weak-Foot Goal', 'Score your first goal with your weak foot'),
  ('first-assist', 'First Assist', 'Record your first assist'),
  ('hundred-sessions', '100 Training Sessions', 'Complete 100 logged training sessions'),
  ('first-match', 'First Competitive Match', 'Play your first competitive match'),
  ('cam-master', 'CAM Master', 'Complete every lesson in the CAM Academy'),
  ('xolos-dreamer', 'Xolos Dreamer', 'Reach OVR 70 and unlock the Mexico Dream chapter')
on conflict (key) do nothing;
