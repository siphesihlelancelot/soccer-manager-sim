/**
 * Soccer Manager Simulation - TypeScript Interfaces
 * Mirrors Supabase schema (snake_case) + guest mode state
 */

export type Position = 'GK' | 'DEF' | 'MID' | 'FWD';
export type Mentality = 'defensive' | 'balanced' | 'attacking';
export type PassingStyle = 'short' | 'direct';
export type PressingIntensity = 'low' | 'mid-block' | 'gegenpress';
export type FixtureStatus = 'scheduled' | 'live' | 'completed' | 'postponed';
export type MatchEventType = 'goal' | 'chance' | 'save' | 'yellow' | 'red' | 'injury' | 'sub' | 'halftime' | 'fulltime';
export type TransferStatus = 'pending' | 'accepted' | 'rejected' | 'completed';
export type Formation = '4-3-3' | '4-2-3-1' | '3-5-2' | '4-4-2';
export type Confederation = 'UEFA' | 'CAF' | 'CONMEBOL' | 'CONCACAF' | 'AFC' | 'OFC';
export type TrainingFocus = 'fitness' | 'attacking' | 'defending' | 'tactical';
export type TransferWindow = 'summer' | 'winter' | 'closed';

export interface Nation {
  id: string;
  name: string;
  confederation: Confederation;
  flag_code: string;
}

export interface League {
  id: string;
  name: string;
  nation_id?: string | null;
  confederation: Confederation;
  tier: number;
  club_count: number;
  promotion_slots: number;
  relegation_slots: number;
  foreign_quota: number;
  transfer_window_opens?: string | null;
  transfer_window_closes?: string | null;
  created_at?: string;
}

export interface Stadium {
  id: string;
  name: string;
  capacity: number;
  style: 'classic' | 'modern' | 'dome' | 'ultra' | 'community';
  pitch_color: string;
  seat_color: string;
  roof_color: string;
  tier: number;
  cost: number;
}

export interface CoachProfile {
  name: string;
  age: number;
  nationality: string;
  avatar_seed: string;
  skin: string;
  hair: string;
  hair_style: 'short' | 'fade' | 'afro' | 'bald' | 'long';
  outfit: string;
  beard: 'none' | 'beard' | 'stubble' | 'mustache';
}

export interface Club {
  id: string;
  name: string;
  short_name?: string | null;
  nation_id?: string | null;
  league_id?: string | null;
  tier: number;
  reputation: number;
  transfer_budget: number;
  wage_budget: number;
  wage_spent: number;
  stadium_capacity: number;
  fan_confidence: number;
  kit_primary: string;
  kit_secondary: string;
  stadium_id?: string | null;
  stadium_name?: string | null;
  created_at: string;
}

export interface Manager {
  id: string;
  profile_id: string;
  club_id?: string | null;
  tactical_style: Mentality;
  reputation_score: number;
  created_at: string;
}

export interface Player {
  id: string;
  club_id?: string | null;
  nation_id?: string | null;
  name: string;
  age: number;
  primary_position: Position;
  current_ability: number;
  potential_ability: number;
  wage: number;
  market_value: number;
  morale: number;
  fitness: number;
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  tactical_iq: number;
  contract_expires?: string | null;
  international_caps: number;
  avatar_seed: string;
  created_at: string;
}

export interface PlayerCard extends Player {
  overall: number;
  form: number;
}

export interface Fixture {
  id: string;
  league_id?: string | null;
  home_club_id?: string | null;
  away_club_id?: string | null;
  matchday?: number;
  kickoff_at?: string | null;
  status: FixtureStatus;
  home_score: number;
  away_score: number;
  home_possession: number;
  away_possession: number;
  match_events: any[];
  home_player_ratings: Record<string, number>;
  away_player_ratings: Record<string, number>;
  season: number;
  created_at: string;
  updated_at: string;
  home_club?: Club;
  away_club?: Club;
}

export interface LeagueStanding {
  id: string;
  league_id: string;
  club_id: string;
  season: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
  position: number;
  updated_at: string;
  club?: Club;
}

export interface ClubTactics {
  id: string;
  club_id: string;
  formation: Formation;
  mentality: Mentality;
  passing_style: PassingStyle;
  pressing: PressingIntensity;
  defensive_line: 'deep' | 'standard' | 'high';
  updated_at: string;
}

export interface SquadSelection {
  id: string;
  club_id: string;
  fixture_id: string;
  player_id: string;
  position_on_pitch: string;
  is_starting: boolean;
  shirt_number?: number | null;
  created_at: string;
  player?: Player;
}

export interface Transfer {
  id: string;
  player_id: string;
  from_club_id?: string | null;
  to_club_id?: string | null;
  fee: number;
  status: TransferStatus;
  offered_by_profile_id?: string | null;
  message?: string | null;
  transfer_window: TransferWindow;
  created_at: string;
  resolved_at?: string | null;
  player?: Player;
  from_club?: Club;
  to_club?: Club;
}

export interface MatchEventLog {
  id: string;
  fixture_id: string;
  minute: number;
  type: MatchEventType;
  player_id?: string | null;
  club_id?: string | null;
  detail: string;
  created_at: string;
}

export interface GameState {
  id: string;
  current_season: number;
  current_matchday: number;
  current_date?: string | null;
  transfer_window: TransferWindow;
  transfer_window_open: boolean;
  international_break: boolean;
  updated_at: string;
}

// ----------------------------------------------------------------------------
// Match Engine Types
// ----------------------------------------------------------------------------

export interface TeamTacticsInput {
  formation: Formation;
  mentality: Mentality;
  passing_style: PassingStyle;
  pressing: PressingIntensity;
  defensive_line: 'deep' | 'standard' | 'high';
}

export interface MatchPlayerInput extends Player {
  position_on_pitch: string;
  is_starting: boolean;
  fatigue: number;
}

export interface MatchTeam {
  club: Club;
  tactics: TeamTacticsInput;
  players: MatchPlayerInput[];
  starting_xi: MatchPlayerInput[];
  substitutes: MatchPlayerInput[];
}

export interface MatchEvent {
  minute: number;
  type: MatchEventType;
  player_id?: string;
  club_id?: string;
  detail: string;
  home_score: number;
  away_score: number;
  momentum: number;
}

export interface MatchResult {
  fixture_id: string;
  home_club_id: string;
  away_club_id: string;
  home_score: number;
  away_score: number;
  home_possession: number;
  away_possession: number;
  events: MatchEvent[];
  home_player_ratings: Record<string, number>;
  away_player_ratings: Record<string, number>;
  momentum_chart: { minute: number; value: number }[];
  match_event_logs: Omit<MatchEventLog, 'id' | 'created_at'>[];
}

// ----------------------------------------------------------------------------
// Guest Mode (localStorage) State
// ----------------------------------------------------------------------------

export interface NewsItem {
  id: string;
  type: string;
  title: string;
  body: string;
  date: string;
}

export interface GuestState {
  version: number;
  clubs: Club[];
  players: Player[];
  fixtures: Fixture[];
  standings: LeagueStanding[];
  tactics: ClubTactics[];
  transfers: Transfer[];
  game_state: GameState | null;
  managers: Manager[];
  news?: NewsItem[];
  coach?: CoachProfile;
  custom_stadiums?: Stadium[];
}