export type PlayerProfile = {
  id: number;
  name: string;
  age: number;
  position: string;
  position_es: string;
  preferred_foot: string;
  height: string;
  play_style: string;
  overall: number;
  level: number;
  xp: number;
  xp_to_next: number;
  date_of_birth: string | null;
  weight_lbs: number | null;
  secondary_position: string | null;
  club: string | null;
  jersey_number: number | null;
  nationality: string | null;
  city: string | null;
  onboarding_completed: boolean;
};

export type PlayerAttributes = {
  player_id: number;
  acceleration: number;
  sprint_speed: number;
  finishing: number;
  shot_power: number;
  long_shots: number;
  short_passing: number;
  vision: number;
  crossing: number;
  ball_control: number;
  dribbling: number;
  agility: number;
  interceptions: number;
  defensive_awareness: number;
  strength: number;
  stamina: number;
  balance: number;
  soccer_iq: number;
  composure: number;
  confidence: number;
};

export type CareerChapter = {
  id: string;
  sort_order: number;
  age_range: string;
  chapter_title: string;
  team: string;
  league: string | null;
  goal: string;
  rating_range: string | null;
  status: "locked" | "current" | "complete";
};

export type Drill = {
  id: string;
  name: string;
  nameEs?: string;
  category: "Technical" | "CAM Academy" | "Fitness";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  equipment: string;
  purpose: string;
  instructions: string[];
  commonMistakes: string[];
  proApplication: string;
  statGains: Partial<Record<keyof Omit<PlayerAttributes, "player_id">, number>>;
  xp: number;
};

export type TrainingSession = {
  id: string;
  drill_id: string;
  drill_name: string;
  category: string;
  duration_minutes: number;
  xp_earned: number;
  stat_gains: Record<string, number>;
  notes: string | null;
  difficulty: string | null;
  completed_at: string;
};

export type Achievement = {
  key: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlocked_at: string | null;
};

export type ScoutReport = {
  id: string;
  created_at: string;
  technical: number;
  physical: number;
  mental: number;
  creativity: number;
  weakness: string;
  recommendation: string;
};

export type AttributeHistoryPoint = PlayerAttributes & {
  id: string;
  recorded_at: string;
  overall: number;
};
