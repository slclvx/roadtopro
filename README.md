# Road to Pro: Sebastian's Football Journey

Personal soccer career simulator — editable player profile, Academy Evaluation onboarding, EA FC-style dashboard, career roadmap, academy-grade training log, soccer knowledge base, Spanish dictionary, IQ quizzes, match simulation, scout reports, progress graphs, and achievements. Backed by Supabase.

## 1. Set up Supabase

Run these in order in the Supabase **SQL Editor**:

1. `supabase/schema.sql` — core tables (profile, attributes, training log, career, achievements)
2. `supabase/phase2.sql` — scout report + quiz history tables
3. `supabase/phase3.sql` — editable profile fields + attribute history (for progress graphs)
4. `supabase/phase4.sql` — session difficulty rating (for streaks + adaptive coaching)

Then go to **Project Settings → API** and copy the **Project URL** and **anon public key**.

## 2. Local setup

```bash
npm install
cp .env.local.example .env.local
# paste your Supabase URL + anon key into .env.local
npm run dev
```

Open http://localhost:3000 — without `.env.local` filled in, the app still runs on local defaults (you'll see a banner saying it isn't saving progress).

## 3. First deploy to Vercel

```bash
git init
git add .
git commit -m "Road to Pro: phase 3"
git remote add origin https://github.com/slclvx/YOUR-REPO-NAME.git
git push -u origin main
```

In Vercel: **New Project → import the repo** → add the two env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under Project Settings → Environment Variables → Deploy.

## 4. Updating your already-live Vercel deployment (this and future phases)

Once the project is already connected to Vercel, you don't reimport anything — Vercel auto-deploys on every push to `main`:

```bash
# from your local project folder, with the new files merged in
git add .
git commit -m "Phase 3: profile, evaluation, OVR formula, mission, progress graphs"
git push
```

That's it — Vercel picks up the push and redeploys automatically. You can watch it build under your project's **Deployments** tab.

If a phase adds new Supabase tables/columns (like phase 2 and phase 3 do), run the new `supabase/phaseN.sql` file in the SQL Editor **before or right after** you push — the app is written to degrade gracefully if a column/table isn't there yet, but new features in that phase won't work until the migration runs.

If a phase ever adds a *new* environment variable (none needed yet beyond the original two), add it under Project Settings → Environment Variables and hit **Redeploy** for it to take effect.

## 5. Install as a PWA on iPhone

Open the deployed URL in Safari → Share → **Add to Home Screen**.

## What's in Phase 1

- **Dashboard** — EA FC-style player card (dossier styling), XP/level bar, hexagon attribute radar, full stat breakdown by category
- **Career** — the four-chapter journey timeline, framed as a guide, not a fixed schedule
- **Training** — a full drill library (Technical, CAM Academy, Fitness) with instructions, common mistakes, and pro application. Logging a session writes XP + stat gains to Supabase and recalculates level and OVR automatically.

## What's in Phase 2

- **Academy** tab — Rules, Positions, Spanish Dictionary, Soccer IQ Quizzes, Match Simulation
- **Report** tab (previously "Profile") — Scout Report (generated on demand from training data) + Achievements (auto and manual)

## What's in Phase 3

- **Career tab removed from navigation** — it's now a "Career Roadmap" link near the bottom of the Dashboard, since it's read occasionally rather than daily. The full page still lives at `/career`.
- **New Profile tab** — a real editable identity page: name, date of birth (age is calculated automatically), height, weight, preferred foot, primary/secondary position, club, jersey number, nationality, and city. Saved to Supabase.
- **Academy Evaluation onboarding** (`/onboarding`) — replaces hardcoded starting stats. 8 self-administered tests (juggling, passing accuracy, dribbling slalom, sprint, endurance, weak foot, first touch under pressure, a soccer IQ quiz) estimate starting attributes. Clearly labeled throughout as in-app estimates, not a professional scouting evaluation. New players are prompted from the Dashboard until they complete it.
- **OVR is now fully calculated**, never manually set: Pace 20% / Passing 20% / Dribbling 20% / Shooting 15% / Physical 10% / Defending 5% / Mental 10%, computed live from the underlying attributes (see `lib/ovr.ts`).
- **Today's Mission** card on the Dashboard — 4 recommended drills targeting your current weakest attributes, with one-tap logging.
- **Progress graphs** — every logged session snapshots your attributes to `attribute_history`; the Report tab now graphs OVR, Ball Control, and Vision over time.
- **Daily Briefing** line on the Dashboard — a short coach-style note calling out your current focus area.
- Fixed the attribute radar chart overlapping its own labels.

## What's in Phase 4

- **Streaks** — a 🔥 current-streak counter, 30-day training consistency %, and longest-streak record, computed live from your training log and shown at the top of the Dashboard.
- **Adaptive difficulty check-in** — after logging any drill (from Training or Today's Mission), you're asked how hard it felt: Easy / Moderate / Hard / Exhausting.
- **Adaptive coaching** — Today's Mission reads your last few difficulty ratings: several Hard/Exhausting sessions in a row shifts tomorrow's recommendations toward lighter, non-Fitness technical work; several Easy sessions shifts them toward tougher Advanced/Fitness drills instead of the same static list every day.

## Not yet built

Profile picture upload / AI-cropped player portrait — flagged in the original feedback as a "later" feature, not built yet.
