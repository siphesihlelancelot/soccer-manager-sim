# Soccer Manager Simulation — Strictly Online (Free Tier)

Football Manager (FM) inspired **online-only** soccer management game.  
**100% free to host**: Supabase Free Tier + Vercel Free Tier + GitHub Free.

## Tech Stack (All Free)

| Service | Purpose | Free Tier Limits |
|---------|---------|------------------|
| **Supabase** | PostgreSQL DB, Auth, Realtime | 500MB DB, 2GB bandwidth, Realtime included |
| **Vercel** | Next.js hosting | Unlimited bandwidth, hobby tier |
| **GitHub** | Code repository | Unlimited public/private repos |

## Architecture — Server-Authoritative

**Clients can never simulate matches or modify game state directly.**

- All mutations go through **Next.js Server Actions** (`app/actions/*`)
- Match simulation runs in `lib/match-engine-server.ts` (server only)
- Supabase Realtime pushes live match events, transfer bids, and league updates to all connected managers
- Row Level Security (RLS) prevents unauthorized DB writes

## Project Structure

```
schema.sql              # DB schema + RLS + seed data + drain_fitness_after_match RPC
types/game.ts           # TypeScript interfaces
lib/supabase.ts         # Supabase browser client
lib/match-engine-server.ts  # Server-only match simulation engine
lib/realtime.ts         # Supabase Realtime subscriptions
app/actions/matches.ts  # Server Action: simulate match (server only)
app/actions/tactics.ts  # Server Action: update tactics & squad
app/actions/transfers.ts # Server Action: submit/respond to bids
app/dashboard/page.tsx  # Manager dashboard
app/tactics/page.tsx    # Tactics & squad board (server actions)
app/transfers/page.tsx  # Transfer market (server actions + realtime)
app/league/page.tsx     # League table (realtime)
app/match/[id]/page.tsx # Live match (simulate via server action, watch events via realtime)
app/login/page.tsx      # Sign in
app/register/page.tsx   # Register manager profile
components/pitch.tsx    # 2D SVG tactics pitch
components/ui/*         # Toast, toaster primitives
```

## Setup — Completely Free

### 1. Clone & Install

```bash
cd C:\Users\Lenovo\Documents\Default Project
npm install
```

### 2. Supabase (Free)

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project (Free Tier)
3. Copy **Project URL** and **Anon Key** from Settings → API
4. Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

5. Open the **SQL Editor** in Supabase Dashboard and run the full contents of `schema.sql`

### 3. Seed the Database (Required for Playability)

Run these in the Supabase SQL Editor after `schema.sql`:

```sql
-- Insert a league
insert into leagues (name, country, tier, club_count) values ('Premier League', 'England', 1, 10);

-- Insert 10 clubs (example)
insert into clubs (name, short_name, league_id, transfer_budget, wage_budget, stadium_capacity, fan_confidence, reputation)
select 'Manchester United','MUN',id,80000000,3500000,74000,70,85 from leagues where name='Premier League';
-- Repeat for 9 more clubs...

-- Insert 20 players per club
-- (Use the seed script or generate via your own script)
```

### 4. Run Locally

```bash
npm run dev
```
Open **http://localhost:3000**

### 5. Deploy to Vercel (Free Public URL)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Add New Project → Import your GitHub repo
3. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy — Vercel gives you a public URL like `https://soccer-manager.vercel.app`

## Core Systems

| System | Status | Location |
|--------|--------|----------|
| Server-authoritative match engine | ✅ | `lib/match-engine-server.ts` |
| Server Actions (mutations only) | ✅ | `app/actions/*` |
| Realtime match events | ✅ | `lib/realtime.ts` + Supabase Realtime |
| Dashboard | ✅ | `app/dashboard/page.tsx` |
| Tactics & squad | ✅ | `app/tactics/page.tsx` |
| Transfer market | ✅ | `app/transfers/page.tsx` |
| League table | ✅ | `app/league/page.tsx` |
| Auth | ✅ | Supabase Auth |
| Client-side match simulation | ❌ Blocked | Server only |

## Match Engine (Server Only)

The server simulates minutes 1–90 (+ stoppage time):
- Possession battle based on team strength, tactics, momentum
- Chance creation scaled by attack vs defence ratings
- Shot outcome: goal / save / miss
- Momentum swings and decay
- Player ratings (6.0–10.0)
- Post-match fitness drain

## Free Tier Considerations

- Supabase Realtime: included in free tier (concurrent connections limited, fine for small leagues)
- Supabase DB: 500MB — plenty for a text-based soccer manager
- Vercel: unlimited bandwidth on hobby tier
- No paid services required