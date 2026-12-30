/**
 * Season Engine - League progression, promotion/relegation, cups, transfer windows
 * Server-side logic for advancing matchdays and processing results
 */

import {
  Club,
  Fixture,
  GameState,
  League,
  LeagueStanding,
  Player,
  TeamTacticsInput,
  Transfer,
  TransferWindow,
} from '@/types/game';
import { MatchEngine, build_match_team } from '@/lib/matchEngine';

export interface SeasonEngineResult {
  fixtures: Fixture[];
  standings: LeagueStanding[];
  transfers: Transfer[];
  game_state: GameState;
  events: any[];
}

export function simulateMatchday(
  fixtures: Fixture[],
  clubs: Club[],
  playersByClub: Map<string, Player[]>,
  game_state: GameState
): SeasonEngineResult {
  const events: any[] = [];
  const updated_fixtures: Fixture[] = [];
  const standings_map: Map<string, LeagueStanding> = new Map();
  const updated_transfers: Transfer[] = [];

  for (const fixture of fixtures) {
    if (fixture.status !== 'scheduled') {
      updated_fixtures.push(fixture);
      continue;
    }

    const home_club = clubs.find((c) => c.id === fixture.home_club_id);
    const away_club = clubs.find((c) => c.id === fixture.away_club_id);
    if (!home_club || !away_club) continue;

    const home_players = (playersByClub.get(fixture.home_club_id!) || []).map((p, i) => ({
      ...p,
      is_starting: i < 11,
    }));
    const away_players = (playersByClub.get(fixture.away_club_id!) || []).map((p, i) => ({
      ...p,
      is_starting: i < 11,
    }));

    const home_tactics: TeamTacticsInput = {
      formation: '4-3-3',
      mentality: 'balanced',
      passing_style: 'short',
      pressing: 'mid-block',
      defensive_line: 'standard',
    };
    const away_tactics: TeamTacticsInput = {
      formation: '4-3-3',
      mentality: 'balanced',
      passing_style: 'short',
      pressing: 'mid-block',
      defensive_line: 'standard',
    };

    const home_team = build_match_team(home_club, home_tactics, home_players);
    const away_team = build_match_team(away_club, away_tactics, away_players);

    const engine = new MatchEngine(home_team, away_team);
    const result = engine.simulate(fixture.id);

    events.push(...result.events);

    updated_fixtures.push({
      ...fixture,
      home_score: result.home_score,
      away_score: result.away_score,
      home_possession: result.home_possession,
      away_possession: result.away_possession,
      status: 'completed',
      match_events: result.events,
      home_player_ratings: result.home_player_ratings,
      away_player_ratings: result.away_player_ratings,
      updated_at: new Date().toISOString(),
    });

    // Update standings
    update_standing(standings_map, fixture.league_id!, fixture.home_club_id!, result.home_score, result.away_score, game_state.current_season);
    update_standing(standings_map, fixture.league_id!, fixture.away_club_id!, result.away_score, result.home_score, game_state.current_season);
  }

  // Calculate positions
  const standings_array = Array.from(standings_map.values());
  const by_league = new Map<string, LeagueStanding[]>();
  for (const s of standings_array) {
    const list = by_league.get(s.league_id) || [];
    list.push(s);
    by_league.set(s.league_id, list);
  }

  for (const [league_id, list] of by_league) {
    list.sort((a: LeagueStanding, b: LeagueStanding) =>
      b.points - a.points || b.gd - a.gd || b.gf - a.gf
    );
    list.forEach((s: LeagueStanding, i: number) => {
      s.position = i + 1;
      s.updated_at = new Date().toISOString();
    });
  }

  const new_game_state: GameState = {
    ...game_state,
    current_matchday: game_state.current_matchday + 1,
    updated_at: new Date().toISOString(),
  };

  return {
    fixtures: updated_fixtures,
    standings: standings_array,
    transfers: updated_transfers,
    game_state: new_game_state,
    events,
  };
}

function update_standing(
  map: Map<string, LeagueStanding>,
  league_id: string,
  club_id: string,
  scored: number,
  conceded: number,
  season: number
): void {
  const key = `${league_id}-${club_id}`;
  let standing = map.get(key);
  if (!standing) {
    standing = {
      id: key,
      league_id,
      club_id,
      season,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      points: 0,
      position: 0,
      updated_at: new Date().toISOString(),
    };
    map.set(key, standing);
  }
  standing.played++;
  standing.gf += scored;
  standing.ga += conceded;
  standing.gd = standing.gf - standing.ga;
  if (scored > conceded) {
    standing.won++;
    standing.points += 3;
  } else if (scored === conceded) {
    standing.drawn++;
    standing.points += 1;
  } else {
    standing.lost++;
  }
}

export function calculatePromotionRelegation(
  standings: LeagueStanding[],
  league: League,
  all_clubs: Club[]
): { promoted: string[]; relegated: string[] } {
  const promoted: string[] = [];
  const relegated: string[] = [];

  const league_standings = standings.filter((s) => s.league_id === league.id);

  // Relegate bottom N
  const relegated_count = league.relegation_slots;
  if (relegated_count > 0) {
    const bottom = league_standings
      .sort((a: LeagueStanding, b: LeagueStanding) => a.position - b.position)
      .slice(-relegated_count);
    relegated.push(...bottom.map((s) => s.club_id));
  }

  // Promote top N from lower tier (simplified)
  if (league.promotion_slots > 0) {
    promoted.push(...league_standings.slice(0, league.promotion_slots).map((s) => s.club_id));
  }

  return { promoted, relegated };
}

export function getTransferWindow(date: Date): TransferWindow {
  const month = date.getMonth(); // 0-11
  if (month === 0) return 'winter';
  if (month >= 5 && month <= 7) return 'summer';
  return 'closed';
}

export function isTransferWindowOpen(date: Date): boolean {
  const window = getTransferWindow(date);
  return window !== 'closed';
}