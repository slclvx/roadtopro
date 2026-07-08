# Road to Pro: Sebastian's Football Journey

Personal soccer career simulator — EA FC-style player card, career timeline, and an academy-grade training log for developing as a CAM from Las Vegas toward Club Tijuana.

Phase 1 (this build): Player Card + Career Timeline + Training Academy, backed by Supabase.

## 1. Set up Supabase

1. Create a project at supabase.com
2. Open **SQL Editor** → New query → paste everything in `supabase/schema.sql` → Run
3. Go to **Project Settings → API** and copy the **Project URL** and **anon public key**

## 2. Local setup

```bash
npm install
cp .env.local.example .env.local
# paste your Supabase URL + anon key into .env.local
npm run dev
```

Open http://localhost:3000 — without `.env.local` filled in, the app still runs on local defaults (you'll see a banner saying it isn't saving progress).

## 3. Deploy to Vercel

```bash
git init
git add .
git commit -m "Road to Pro: phase 1"
git remote add origin https://github.com/slclvx/YOUR-REPO-NAME.git
git push -u origin main
```

Then in Vercel: **New Project → import the repo** → add the two env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under Project Settings → Environment Variables → redeploy.

## 4. Install as a PWA on iPhone

Open the deployed URL in Safari → Share → **Add to Home Screen**.

## What's in Phase 1

- **Dashboard** — EA FC-style player card (dossier styling), XP/level bar, hexagon attribute radar, full stat breakdown by category
- **Career** — the four-chapter journey timeline (Beginning → Vegas Prospect → Mexico Dream → Professional), explicitly framed as a guide, not a fixed schedule
- **Training** — a real drill library (Technical, CAM Academy, Fitness) with full instructions, common mistakes, and pro application for each drill. Logging a session writes XP + stat gains to Supabase and recalculates level and OVR automatically.

## Not yet built (future phases)

Soccer knowledge database (rules/positions), Spanish football dictionary, Soccer IQ quizzes, monthly scout reports, match simulation scenarios, and achievement badges — all planned in the original spec, not in this phase.
