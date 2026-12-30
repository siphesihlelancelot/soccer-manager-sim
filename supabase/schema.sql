-- ============================================================================
-- SOCCER MANAGER SIMULATION - SUPABASE SCHEMA (Free Tier)
-- ============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------
-- Profiles (extends Supabase Auth)
-- -----------------------------------------------------
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  club_id uuid,
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Nations
-- -----------------------------------------------------
create table nations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  confederation text not null check (confederation in ('UEFA','CAF','CONMEBOL','CONCACAF','AFC','OFC')),
  flag_code text default ''
);

-- -----------------------------------------------------
-- Leagues (~100 global leagues)
-- -----------------------------------------------------
create table leagues (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  nation_id uuid references nations(id),
  confederation text not null,
  tier integer default 1,
  club_count integer default 10,
  promotion_slots integer default 0,
  relegation_slots integer default 0,
  foreign_quota integer default 99,
  transfer_window_opens date,
  transfer_window_closes date,
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Clubs
-- -----------------------------------------------------
create table clubs (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  short_name text,
  nation_id uuid references nations(id),
  league_id uuid references leagues(id),
  tier integer default 1,
  reputation integer default 50 check (reputation between 1 and 100),
  transfer_budget integer default 50000000,
  wage_budget integer default 2000000,
  wage_spent integer default 0,
  stadium_capacity integer default 30000,
  fan_confidence integer default 50 check (fan_confidence between 1 and 100),
  kit_primary text default '#ffffff',
  kit_secondary text default '#000000',
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Managers
-- -----------------------------------------------------
create table managers (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references profiles(id) on delete cascade unique,
  club_id uuid references clubs(id) on delete set null,
  tactical_style text default 'balanced',
  reputation_score integer default 50 check (reputation_score between 1 and 100),
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Players (~600 core + dynamic youth)
-- -----------------------------------------------------
create table players (
  id uuid default gen_random_uuid() primary key,
  club_id uuid references clubs(id) on delete set null,
  nation_id uuid references nations(id),
  name text not null,
  age integer check (age between 15 and 45),
  primary_position text check (primary_position in ('GK','DEF','MID','FWD')),
  current_ability integer check (current_ability between 1 and 100),
  potential_ability integer check (potential_ability between 1 and 100),
  wage integer default 0,
  market_value integer default 0,
  morale integer default 50 check (morale between 1 and 100),
  fitness integer default 100 check (fitness between 1 and 100),
  pace integer default 50 check (pace between 1 and 100),
  shooting integer default 50 check (shooting between 1 and 100),
  passing integer default 50 check (passing between 1 and 100),
  dribbling integer default 50 check (dribbling between 1 and 100),
  defending integer default 50 check (defending between 1 and 100),
  physical integer default 50 check (physical between 1 and 100),
  tactical_iq integer default 50 check (tactical_iq between 1 and 100),
  contract_expires date,
  international_caps integer default 0,
  avatar_seed text default '',
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Fixtures
-- -----------------------------------------------------
create table fixtures (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues(id),
  home_club_id uuid references clubs(id),
  away_club_id uuid references clubs(id),
  matchday integer,
  kickoff_at timestamptz,
  status text default 'scheduled' check (status in ('scheduled','live','completed','postponed')),
  home_score integer default 0,
  away_score integer default 0,
  home_possession integer default 50,
  away_possession integer default 50,
  match_events jsonb default '[]',
  home_player_ratings jsonb default '{}',
  away_player_ratings jsonb default '{}',
  season integer default 1,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- -----------------------------------------------------
-- League Standings
-- -----------------------------------------------------
create table league_standings (
  id uuid default gen_random_uuid() primary key,
  league_id uuid references leagues(id),
  club_id uuid references clubs(id),
  season integer default 1,
  played integer default 0,
  won integer default 0,
  drawn integer default 0,
  lost integer default 0,
  gf integer default 0,
  ga integer default 0,
  gd integer default 0,
  points integer default 0,
  position integer,
  updated_at timestamptz default now(),
  unique(league_id, club_id, season)
);

-- -----------------------------------------------------
-- Club Tactics
-- -----------------------------------------------------
create table club_tactics (
  id uuid default gen_random_uuid() primary key,
  club_id uuid references clubs(id) on delete cascade unique,
  formation text default '4-3-3',
  mentality text default 'balanced',
  passing_style text default 'short',
  pressing text default 'mid-block',
  defensive_line text default 'standard',
  updated_at timestamptz default now()
);

-- -----------------------------------------------------
-- Squad Selections (per fixture)
-- -----------------------------------------------------
create table squad_selections (
  id uuid default gen_random_uuid() primary key,
  club_id uuid references clubs(id),
  fixture_id uuid references fixtures(id),
  player_id uuid references players(id),
  position_on_pitch text,
  is_starting boolean default true,
  shirt_number integer,
  unique(club_id, fixture_id, player_id)
);

-- -----------------------------------------------------
-- Transfers
-- -----------------------------------------------------
create table transfers (
  id uuid default gen_random_uuid() primary key,
  player_id uuid references players(id),
  from_club_id uuid references clubs(id),
  to_club_id uuid references clubs(id),
  fee integer default 0,
  status text default 'pending' check (status in ('pending','accepted','rejected','completed')),
  offered_by_profile_id uuid references profiles(id),
  message text,
  transfer_window text default 'summer',
  created_at timestamptz default now(),
  resolved_at timestamptz
);

-- -----------------------------------------------------
-- Match Event Log
-- -----------------------------------------------------
create table match_event_log (
  id uuid default gen_random_uuid() primary key,
  fixture_id uuid references fixtures(id),
  minute integer,
  type text,
  player_id uuid references players(id),
  club_id uuid references clubs(id),
  detail text,
  created_at timestamptz default now()
);

-- -----------------------------------------------------
-- Game State (calendar, transfer window, season)
-- -----------------------------------------------------
create table game_state (
  id uuid default gen_random_uuid() primary key,
  current_season integer default 1,
  current_matchday integer default 1,
  game_date date default now()::date,
  transfer_window text default 'summer',
  transfer_window_open boolean default true,
  international_break boolean default false,
  updated_at timestamptz default now()
);

-- -----------------------------------------------------
-- Indexes
-- -----------------------------------------------------
create index idx_players_club on players(club_id);
create index idx_players_nation on players(nation_id);
create index idx_players_position on players(primary_position);
create index idx_fixtures_league on fixtures(league_id);
create index idx_fixtures_status on fixtures(status);
create index idx_standings_league on league_standings(league_id);
create index idx_transfers_status on transfers(status);
create index idx_match_events_fixture on match_event_log(fixture_id);

-- -----------------------------------------------------
-- Row Level Security
-- -----------------------------------------------------
alter table profiles enable row level security;
alter table clubs enable row level security;
alter table managers enable row level security;
alter table players enable row level security;
alter table fixtures enable row level security;
alter table league_standings enable row level security;
alter table club_tactics enable row level security;
alter table squad_selections enable row level security;
alter table transfers enable row level security;
alter table match_event_log enable row level security;
alter table game_state enable row level security;

create policy "Public read access" on profiles for select using (true);
create policy "Public read access" on clubs for select using (true);
create policy "Public read access" on managers for select using (true);
create policy "Public read access" on players for select using (true);
create policy "Public read access" on fixtures for select using (true);
create policy "Public read access" on league_standings for select using (true);
create policy "Public read access" on club_tactics for select using (true);
create policy "Public read access" on transfers for select using (true);
create policy "Public read access" on match_event_log for select using (true);
create policy "Public read access" on game_state for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Managers can update own club" on clubs for update using (
  id in (select club_id from managers where profile_id = auth.uid())
);
create policy "Users can manage own manager record" on managers for all using (
  profile_id = auth.uid()
);
create policy "Managers can update own club players" on players for update using (
  club_id in (select club_id from managers where profile_id = auth.uid())
);
create policy "Managers can update own club fixtures" on fixtures for update using (
  home_club_id in (select club_id from managers where profile_id = auth.uid()) or
  away_club_id in (select club_id from managers where profile_id = auth.uid())
);
create policy "Managers can update own club tactics" on club_tactics for update using (
  club_id in (select club_id from managers where profile_id = auth.uid())
);
create policy "Managers can manage own club squad" on squad_selections for all using (
  club_id in (select club_id from managers where profile_id = auth.uid())
);
create policy "Managers can create transfers" on transfers for insert with check (
  offered_by_profile_id in (select id from profiles where id = auth.uid())
);
create policy "Managers can update transfers involving their clubs" on transfers for update using (
  from_club_id in (select club_id from managers where profile_id = auth.uid()) or
  to_club_id in (select club_id from managers where profile_id = auth.uid())
);