/**
 * Match Engine - Server-authoritative minute-by-minute simulation
 * 0' to 90' + stoppage time, with possession, shots, cards, injuries, goals
 */

import {
  Club,
  MatchEvent,
  MatchEventType,
  MatchPlayerInput,
  MatchResult,
  MatchTeam,
  Player,
  Position,
  TeamTacticsInput,
} from '@/types/game';

const rng = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

const roll = (probability: number): boolean => Math.random() < probability;

const clamp = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val));

const average = (nums: number[]): number =>
  nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;

export const playerOverall = (p: Player): number => {
  const weights: Record<Position, Record<string, number>> = {
    GK: { pace: 0.1, shooting: 0.05, passing: 0.15, dribbling: 0.05, defending: 0.2, physical: 0.2, tactical_iq: 0.25 },
    DEF: { pace: 0.15, shooting: 0.05, passing: 0.1, dribbling: 0.05, defending: 0.3, physical: 0.2, tactical_iq: 0.15 },
    MID: { pace: 0.1, shooting: 0.1, passing: 0.25, dribbling: 0.15, defending: 0.15, physical: 0.1, tactical_iq: 0.15 },
    FWD: { pace: 0.15, shooting: 0.25, passing: 0.1, dribbling: 0.2, defending: 0.05, physical: 0.1, tactical_iq: 0.15 },
  };
  const w = weights[p.primary_position as Position];
  return Math.round(
    w.pace * (p.pace / 100) +
    w.shooting * (p.shooting / 100) +
    w.passing * (p.passing / 100) +
    w.dribbling * (p.dribbling / 100) +
    w.defending * (p.defending / 100) +
    w.physical * (p.physical / 100) +
    w.tactical_iq * (p.tactical_iq / 100)
  ) * 100;
};

export const calculateTeamStrength = (team: MatchTeam): number => {
  const starters = team.starting_xi;
  if (!starters.length) return 30;
  const avgAbility = average(starters.map((p) => p.current_ability));
  const avgFitness = average(starters.map((p) => p.fitness));
  const avgMorale = average(starters.map((p) => p.morale));
  let tacticalBonus = 0;
  if (team.tactics.mentality === 'attacking') tacticalBonus += 3;
  if (team.tactics.pressing === 'gegenpress') tacticalBonus += 2;
  if (team.tactics.passing_style === 'short') tacticalBonus += 1;
  return Math.round((avgAbility * 0.6 + avgFitness * 0.2 + avgMorale * 0.1 + tacticalBonus * 0.1) * 100) / 100;
};

const attackRating = (team: MatchTeam): number => {
  const relevant = team.starting_xi.filter(
    (p) => p.primary_position === 'FWD' || p.primary_position === 'MID'
  );
  if (!relevant.length) return 30;
  return Math.round(
    average(
      relevant.map(
        (p) =>
          (p.shooting * 0.3 + p.passing * 0.25 + p.dribbling * 0.2 + p.pace * 0.15 + p.tactical_iq * 0.1) /
          100 *
          (p.fitness / 100) *
          (p.morale / 100) *
          100
      )
    )
  );
};

const defenceRating = (team: MatchTeam): number => {
  const relevant = team.starting_xi.filter(
    (p) => p.primary_position === 'DEF' || p.primary_position === 'GK'
  );
  if (!relevant.length) return 30;
  return Math.round(
    average(
      relevant.map(
        (p) =>
          (p.defending * 0.35 + p.physical * 0.2 + p.tactical_iq * 0.2 + p.pace * 0.15 + p.passing * 0.1) /
          100 *
          (p.fitness / 100) *
          100
      )
    )
  );
};

export class MatchEngine {
  private home: MatchTeam;
  private away: MatchTeam;
  private minute = 0;
  private home_score = 0;
  private away_score = 0;
  private home_possession = 50;
  private away_possession = 50;
  private momentum = 0;
  private events: MatchEvent[] = [];
  private momentum_chart: { minute: number; value: number }[] = [];
  private home_ratings: Record<string, number> = {};
  private away_ratings: Record<string, number> = {};
  private match_logs: Array<{
    fixture_id: string;
    minute: number;
    type: MatchEventType;
    player_id: string | null;
    club_id: string;
    detail: string;
  }> = [];

  private home_shots = 0;
  private away_shots = 0;
  private substitutions_made = { home: 0, away: 0 };

  constructor(home: MatchTeam, away: MatchTeam) {
    this.home = home;
    this.away = away;
    home.starting_xi.concat(home.substitutes).forEach((p) => {
      this.home_ratings[p.id] = 6.0 + (p.current_ability / 100) * 2;
    });
    away.starting_xi.concat(away.substitutes).forEach((p) => {
      this.away_ratings[p.id] = 6.0 + (p.current_ability / 100) * 2;
    });
  }

  simulate(fixture_id: string): MatchResult {
    this.add_event(fixture_id, 0, 'sub', this.home.club.id, 'Kickoff', 0, 0);

    for (this.minute = 1; this.minute <= 45; this.minute++) {
      this.simulate_minute(fixture_id);
      if (this.minute === 45) {
        this.add_event(fixture_id, 45, 'halftime', this.home.club.id, 'Halftime', this.home_score, this.away_score);
      }
    }

    const stoppage_time = Math.floor(rng(1, 5));
    for (this.minute = 46; this.minute <= 90 + stoppage_time; this.minute++) {
      this.simulate_minute(fixture_id);
      if (this.minute === 90 + stoppage_time) {
        this.add_event(fixture_id, this.minute, 'fulltime', this.home.club.id, 'Full Time', this.home_score, this.away_score);
      }
    }

    const total_possession = this.home_possession + this.away_possession || 100;
    return {
      fixture_id,
      home_club_id: this.home.club.id,
      away_club_id: this.away.club.id,
      home_score: this.home_score,
      away_score: this.away_score,
      home_possession: Math.round((this.home_possession / total_possession) * 100),
      away_possession: Math.round((this.away_possession / total_possession) * 100),
      events: this.events,
      home_player_ratings: this.home_ratings,
      away_player_ratings: this.away_ratings,
      momentum_chart: this.momentum_chart,
      match_event_logs: this.match_logs,
    };
  }

  private simulate_minute(fixture_id: string): void {
    const home_strength = calculateTeamStrength(this.home);
    const away_strength = calculateTeamStrength(this.away);
    const home_attack = attackRating(this.home);
    const away_attack = attackRating(this.away);
    const home_defence = defenceRating(this.home);
    const away_defence = defenceRating(this.away);

    const home_mentality_mod =
      this.home.tactics.mentality === 'attacking' ? 1.1 : this.home.tactics.mentality === 'defensive' ? 0.9 : 1.0;
    const away_mentality_mod =
      this.away.tactics.mentality === 'attacking' ? 1.1 : this.away.tactics.mentality === 'defensive' ? 0.9 : 1.0;

    const home_press_mod =
      this.home.tactics.pressing === 'gegenpress' ? 1.08 : this.home.tactics.pressing === 'low' ? 0.95 : 1.0;
    const away_press_mod =
      this.away.tactics.pressing === 'gegenpress' ? 1.08 : this.away.tactics.pressing === 'low' ? 0.95 : 1.0;

    const momentum_effect = this.momentum * 0.002;
    const home_effective = home_strength * home_mentality_mod * home_press_mod * (1 + momentum_effect);
    const away_effective = away_strength * away_mentality_mod * away_press_mod * (1 - momentum_effect);

    const possession_roll = home_effective / (home_effective + away_effective);
    const home_has_ball = roll(possession_roll);

    if (home_has_ball) {
      this.home_possession += 1;
      this.momentum += 0.3;
      this.attack_phase(fixture_id, 'home', this.home, this.away, home_attack, away_defence);
    } else {
      this.away_possession += 1;
      this.momentum -= 0.3;
      this.attack_phase(fixture_id, 'away', this.away, this.home, away_attack, home_defence);
    }

    this.momentum *= 0.98;
    this.momentum = clamp(this.momentum, -100, 100);
    this.momentum_chart.push({ minute: this.minute, value: this.momentum });

    this.drain_fitness();
  }

  private attack_phase(
    fixture_id: string,
    team: 'home' | 'away',
    attacking: MatchTeam,
    defending: MatchTeam,
    attack_rating: number,
    defence_rating: number
  ): void {
    const is_home = team === 'home';
    const chance_base = 0.04;
    const attack_mod = attack_rating / 100;
    const defend_mod = defence_rating / 100;
    const chance_prob = chance_base * attack_mod * (2 - defend_mod);

    if (!roll(chance_prob)) return;

    const shooter = this.pick_attacker(attacking);
    const shot_quality = (shooter.shooting * 0.5 + shooter.pace * 0.2 + shooter.dribbling * 0.2 + shooter.tactical_iq * 0.1) / 100;
    const keeper = this.pick_keeper(defending);
    const save_quality = (keeper.pace * 0.2 + keeper.defending * 0.3 + keeper.physical * 0.2 + keeper.tactical_iq * 0.3) / 100;

    const goal_prob = shot_quality * 0.5 * (1.2 - save_quality * 0.5);
    const save_prob = save_quality * 0.4;

    if (roll(goal_prob)) {
      if (is_home) this.home_score += 1;
      else this.away_score += 1;

      this.adjust_rating(is_home ? this.home_ratings : this.away_ratings, shooter.id, +0.4);
      defending.starting_xi.forEach((p) => {
        if (p.primary_position === 'DEF' || p.primary_position === 'GK') {
          this.adjust_rating(is_home ? this.away_ratings : this.home_ratings, p.id, -0.15);
        }
      });
      this.momentum += is_home ? +15 : -15;
      this.add_event(
        fixture_id,
        this.minute,
        'goal',
        is_home ? this.home.club.id : this.away.club.id,
        `${shooter.name} scores!`,
        this.home_score,
        this.away_score,
        shooter.id
      );
    } else if (roll(save_prob)) {
      this.adjust_rating(is_home ? this.away_ratings : this.home_ratings, keeper.id, +0.2);
      this.adjust_rating(is_home ? this.home_ratings : this.away_ratings, shooter.id, -0.1);
      this.add_event(
        fixture_id,
        this.minute,
        'save',
        is_home ? this.away.club.id : this.home.club.id,
        `Great save by ${keeper.name}!`,
        this.home_score,
        this.away_score,
        keeper.id
      );
    } else {
      this.adjust_rating(is_home ? this.home_ratings : this.away_ratings, shooter.id, -0.1);
      this.add_event(
        fixture_id,
        this.minute,
        'chance',
        is_home ? this.home.club.id : this.away.club.id,
        `Chance missed by ${shooter.name}.`,
        this.home_score,
        this.away_score,
        shooter.id
      );
    }
  }

  private pick_attacker(team: MatchTeam): Player {
    const attackers = team.starting_xi.filter(
      (p) => p.primary_position === 'FWD' || p.primary_position === 'MID'
    );
    const pool = attackers.length ? attackers : team.starting_xi;
    const weights = pool.map((p) => p.shooting + p.dribbling + p.current_ability * 0.2);
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  private pick_keeper(team: MatchTeam): Player {
    const keepers = team.starting_xi.filter((p) => p.primary_position === 'GK');
    return keepers[0] || team.starting_xi[0];
  }

  private drain_fitness(): void {
    const press_drain =
      this.home.tactics.pressing === 'gegenpress' || this.away.tactics.pressing === 'gegenpress' ? 0.4 : 0.2;
    const high_line_drain =
      this.home.tactics.defensive_line === 'high' || this.away.tactics.defensive_line === 'high' ? 0.2 : 0.1;

    [...this.home.starting_xi, ...this.away.starting_xi].forEach((p) => {
      p.fitness = clamp(p.fitness - press_drain - high_line_drain - rng(0, 0.3), 1, 100);
    });
  }

  private adjust_rating(ratings: Record<string, number>, player_id: string, delta: number): void {
    ratings[player_id] = clamp((ratings[player_id] || 6.0) + delta, 4.0, 10.0);
  }

  private add_event(
    fixture_id: string,
    minute: number,
    type: MatchEventType,
    club_id: string,
    detail: string,
    home_score: number,
    away_score: number,
    player_id?: string
  ): void {
    const event: MatchEvent = {
      minute,
      type,
      player_id,
      club_id,
      detail,
      home_score,
      away_score,
      momentum: this.momentum,
    };
    this.events.push(event);
    this.match_logs.push({
      fixture_id,
      minute,
      type,
      player_id: player_id ?? null,
      club_id,
      detail,
    });
  }
}

export const build_match_team = (
  club: Club,
  tactics: TeamTacticsInput,
  players: Player[]
): MatchTeam => {
  const starters = players.map((p, i) => ({ ...p, is_starting: i < 11, position_on_pitch: '', fatigue: 0 }));
  const subs = players.slice(11).map((p) => ({ ...p, is_starting: false, position_on_pitch: '', fatigue: 0 }));
  return {
    club,
    tactics,
    players: starters.concat(subs),
    starting_xi: starters,
    substitutes: subs,
  };
};