function localDayStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export type StreakStats = {
  current: number;
  longest: number;
  consistency: number; // % of the last 30 days with at least one session
};

export function computeStreaks(sessionTimestamps: string[]): StreakStats {
  const daySet = new Set(sessionTimestamps.map((iso) => localDayStr(new Date(iso))));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Current streak — count backward from today; if today has no session yet,
  // start from yesterday so an in-progress day doesn't zero out the streak.
  let current = 0;
  const cursor = new Date(today);
  if (!daySet.has(localDayStr(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (daySet.has(localDayStr(cursor))) {
    current++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak — scan all unique trained days in order
  const sortedDays = Array.from(daySet).sort();
  let longest = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const dayStr of sortedDays) {
    const d = new Date(`${dayStr}T00:00:00`);
    if (prev && d.getTime() - prev.getTime() === 86400000) {
      run++;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
    prev = d;
  }

  // Consistency — % of the trailing 30 days with at least one session
  let trained30 = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (daySet.has(localDayStr(d))) trained30++;
  }
  const consistency = Math.round((trained30 / 30) * 100);

  return { current, longest, consistency };
}
