-- Road to Pro — Phase 4 addition
-- Run this in the Supabase SQL editor AFTER schema.sql, phase2.sql, and phase3.sql

alter table training_sessions add column if not exists difficulty text; -- 'Easy' | 'Moderate' | 'Hard' | 'Exhausting'
