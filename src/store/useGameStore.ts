/**
 * Zustand Store - Game state management
 * Supabase sync with seamless localStorage Guest Mode fallback
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  Club,
  CoachProfile,
  Fixture,
  GameState,
  GuestState,
  League,
  LeagueStanding,
  Manager,
  Nation,
  Player,
  Stadium,
  Transfer,
} from '@/types/game';
import { loadGuestState, saveGuestState, clearGuestState } from '@/lib/supabase';
import { buildWorldState } from '@/lib/worldGenerator';
import { STADIUM_TEMPLATES, getDefaultStadiumForClub } from '@/lib/stadiums';
import { SPONSORS } from '@/lib/sponsors';

function shuffle<T>(arr: T[], seed = 1): T[] {
  const a = [...arr];
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateRoundRobinFixtures(clubs: Club[], leagueId: string, season: number) {
  const ids = clubs.map((c) => c.id);
  const list = ids.length % 2 === 0 ? [...ids] : [...ids, 'BYE'];
  const n = list.length;
  const half = n / 2;
  const rounds: Array<Array<{ home: string; away: string }>> = [];

  let arr = [...list];
  for (let r = 0; r < n - 1; r++) {
    const pairs: Array<{ home: string; away: string }> = [];
    for (let i = 0; i < half; i++) {
      const home = arr[i];
      const away = arr[n - 1 - i];
      if (home !== 'BYE' && away !== 'BYE') {
        pairs.push(r % 2 === 0 ? { home, away } : { home: away, away: home });
      }
    }
    rounds.push(pairs);
    arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }

  // second half (reverse)
  const reverseRounds = rounds.map((pairs) => pairs.map((p) => ({ home: p.away, away: p.home })));
  const all = [...rounds, ...reverseRounds];

  const fixtures: Fixture[] = [];
  let matchday = 1;
  for (const round of all) {
    for (const p of round) {
      fixtures.push({
        id: `fx_${leagueId}_${season}_${matchday}_${p.home}_${p.away}`,
        league_id: leagueId,
        home_club_id: p.home,
        away_club_id: p.away,
        matchday,
        kickoff_at: null,
        status: 'scheduled',
        home_score: 0,
        away_score: 0,
        home_possession: 50,
        away_possession: 50,
        match_events: [],
        home_player_ratings: {},
        away_player_ratings: {},
        season,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    }
    matchday++;
  }
  return fixtures;
}

function buildInitialStandings(clubs: Club[], leagueId: string, season: number): LeagueStanding[] {
  return clubs.map((c, i) => ({
    id: `st_${leagueId}_${season}_${c.id}`,
    league_id: leagueId,
    club_id: c.id,
    season,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    points: 0,
    position: i + 1,
    updated_at: new Date().toISOString(),
  }));
}

function makeNews(type: string, title: string, body: string) {
  return { id: `news_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, type, title, body, date: new Date().toISOString() };
}

interface GameStore {
  // Data
  nations: Nation[];
  leagues: League[];
  clubs: Club[];
  players: Player[];
  fixtures: Fixture[];
  standings: LeagueStanding[];
  managers: Manager[];
  tactics: any[];
  transfers: Transfer[];
  news: any[];
  game_state: GameState | null;
  coach: CoachProfile | null;
  stadiums: Stadium[];
  staff: any[];

  // UI
  activeClubId: string | null;
  userId: string | null;
  isGuest: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  initGame: (userId?: string) => void;
  ensureWorldMeta: () => void;
  setActiveClub: (club_id: string | null) => void;
  updateClubTactics: (club_id: string, tactics: any) => void;
  setSquadSelection: (fixtureId: string, club_id: string, selections: any[]) => void;
  simulateFixture: (fixtureId: string) => void;
  submitTransferBid: (player_id: string, to_club_id: string, fee: number, message?: string) => void;
  advanceMatchday: () => void;
  resetGame: () => void;
  chooseClub: (clubId: string) => void;
  setCoach: (coach: CoachProfile) => void;
  upgradeStadium: (stadiumId: string) => void;
  hireCoach: (name: string) => void;
  fireCoach: () => void;
  buildCustomStadium: (name: string, capacity: number, seatColor: string, pitchColor: string) => void;
  hireStaff: (role: string, name: string) => void;
  fireStaff: (id: string) => void;
  respondToTransfer: (transferId: string, action: 'accept' | 'reject' | 'counter', counterFee?: number) => void;
  applyTraining: (focus: 'fitness'|'attacking'|'defending'|'tactical') => void;
  recordMatchResult: (fixtureId: string, homeScore: number, awayScore: number, events: any[]) => void;
  setClubKit: (primary: string, secondary: string) => void;
  signSponsor: (sponsorId: string) => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // Initial empty state
      nations: [],
      leagues: [],
      clubs: [],
      players: [],
      fixtures: [],
      standings: [],
      managers: [],
      tactics: [],
      transfers: [],
      news: [],
      game_state: null,
      coach: null,
      stadiums: STADIUM_TEMPLATES,
      staff: [],
      activeClubId: null,
      userId: null,
      isGuest: true,
      isLoading: false,
      error: null,

      initGame: (userId?: string) => {
        set({ isLoading: true, error: null });

        try {
          // Try guest mode first (instant), then Supabase if configured
          const guest = loadGuestState();
          const hasWorldData = guest && guest.clubs && guest.clubs.length > 0;

          if (guest && hasWorldData) {
            const world = buildWorldState();
            set({
              ...guest,
              nations: world.nations,
              leagues: world.leagues,
              news: (guest as any).news || [],
              coach: (guest as any).coach || null,
              stadiums: ((guest as any).stadiums && (guest as any).stadiums.length > 0) ? (guest as any).stadiums : STADIUM_TEMPLATES,
              staff: (guest as any).staff || [],
              userId: userId || null,
              isGuest: !userId,
              isLoading: false,
            });
            return;
          }

          // Build fresh world
          const world = buildWorldState();

          // Let user choose their club in setup flow
          let activeClubId: string | null = null;

          const starterNews = [
            makeNews('world', 'Global season kicks off', 'Managers around the world prepare for a new season. Choose your club and set your tactics.'),
            makeNews('transfer', 'Transfer window open', 'Clubs are scouting the market for reinforcements as the summer window opens.'),
            makeNews('rumour', 'Coaching carousel begins', 'Several clubs are evaluating managerial changes after pre-season performances.'),
          ];

          const initialState: GuestState = {
            version: 1,
            clubs: world.clubs,
            players: world.players,
            fixtures: [],
            standings: [],
            tactics: world.clubs.map((c) => ({
              id: `t_${c.id}`,
              club_id: c.id,
              formation: '4-3-3',
              mentality: 'balanced',
              passing_style: 'short',
              pressing: 'mid-block',
              defensive_line: 'standard',
              updated_at: new Date().toISOString(),
            })),
            transfers: [],
            game_state: {
              id: 'gs_1',
              current_season: 1,
              current_matchday: 1,
              current_date: new Date().toISOString(),
              transfer_window: 'summer',
              transfer_window_open: true,
              international_break: false,
              updated_at: new Date().toISOString(),
            },
            managers: [],
          };

          const defaultCoach: CoachProfile = {
            name: 'New Manager',
            age: 35,
            nationality: 'International',
            avatar_seed: 'coach_default',
            skin: '#c68642',
            hair: '#2b1f14',
            hair_style: 'short',
            outfit: '#0f766e',
            beard: 'stubble',
          };

          const defaultStaff = [
            { id: 's1', role: 'Assistant Coach', name: 'Alex Morgan', rating: 68, salary: 15000 },
            { id: 's2', role: 'Scout', name: 'Rui Silva', rating: 70, salary: 12000 },
            { id: 's3', role: 'Fitness Coach', name: 'Marta Klein', rating: 66, salary: 10000 },
          ];
          set({
            ...initialState,
            news: starterNews,
            coach: defaultCoach,
            stadiums: STADIUM_TEMPLATES,
            staff: defaultStaff,
            nations: world.nations,
            leagues: world.leagues,
            activeClubId,
            userId: userId || null,
            isGuest: !userId,
            isLoading: false,
          });

          saveGuestState({ ...initialState, ...( { news: starterNews, coach: defaultCoach, staff: defaultStaff } as any ) });
        } catch (e: any) {
          set({ isLoading: false, error: e.message || 'Failed to initialize game' });
        }
      },

      ensureWorldMeta: () => {
        const state = get();
        if (state.nations.length > 0 && state.leagues.length > 0) return;
        const world = buildWorldState();
        set({ nations: world.nations, leagues: world.leagues });
      },

      setActiveClub: (club_id) => set({ activeClubId: club_id }),

      updateClubTactics: (club_id, tactics) => {
        const state = get();
        const existing = state.tactics.find((t: any) => t.club_id === club_id);
        const updated = {
          ...tactics,
          club_id,
          updated_at: new Date().toISOString(),
        };

        let newTactics: any[];
        if (existing) {
          newTactics = state.tactics.map((t: any) => (t.club_id === club_id ? updated : t));
        } else {
          newTactics = [...state.tactics, { id: `t_${club_id}`, ...updated }];
        }

        set({ tactics: newTactics });

        // Persist
        const guest = loadGuestState();
        if (guest) {
          guest.tactics = newTactics;
          saveGuestState(guest);
        }
      },

      setSquadSelection: (fixtureId, club_id, selections) => {
        const state = get();
        const guest = loadGuestState();
        if (guest) {
          if (!guest.squadSelections) guest.squadSelections = {};
          guest.squadSelections[fixtureId] = selections;
          saveGuestState(guest);
        }
        set({});
      },

      simulateFixture: (fixtureId) => {
        const state = get();
        const fixture = state.fixtures.find((f) => f.id === fixtureId);
        if (!fixture || fixture.status !== 'scheduled') return;

        const homeClub = state.clubs.find((c) => c.id === fixture.home_club_id);
        const awayClub = state.clubs.find((c) => c.id === fixture.away_club_id);
        if (!homeClub || !awayClub) return;

        const homePlayers = state.players.filter((p) => p.club_id === homeClub.id);
        const awayPlayers = state.players.filter((p) => p.club_id === awayClub.id);

        // Mark starting XI (first 11)
        const homeWithStarting = homePlayers.map((p, i) => ({ ...p, is_starting: i < 11 }));
        const awayWithStarting = awayPlayers.map((p, i) => ({ ...p, is_starting: i < 11 }));

        // Simple deterministic simulation (fallback when server not available)
        const homeStrength = homeWithStarting.reduce((sum, p) => sum + p.current_ability, 0) / homeWithStarting.length;
        const awayStrength = awayWithStarting.reduce((sum, p) => sum + p.current_ability, 0) / awayWithStarting.length;

        let homeScore = 0;
        let awayScore = 0;
        const diff = homeStrength - awayStrength;
        if (diff > 5) homeScore = Math.floor(Math.random() * 3);
        else if (diff < -5) awayScore = Math.floor(Math.random() * 3);
        else {
          homeScore = Math.floor(Math.random() * 2);
          awayScore = Math.floor(Math.random() * 2);
        }

        const updatedFixture: Fixture = {
          ...fixture,
          home_score: homeScore,
          away_score: awayScore,
          status: 'completed',
          updated_at: new Date().toISOString(),
        };

        const newFixtures = state.fixtures.map((f) => (f.id === fixtureId ? updatedFixture : f));

        // Update standings
        const newStandings = [...state.standings];
        const updateOrCreate = (club_id: string, gf: number, ga: number, won: boolean, drawn: boolean) => {
          let s = newStandings.find((st) => st.club_id === club_id && st.league_id === fixture.league_id);
          if (!s) {
            s = {
              id: `st_${fixture.league_id}_${club_id}`,
              league_id: fixture.league_id!,
              club_id,
              season: 1,
              played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, points: 0, position: 0,
              updated_at: new Date().toISOString(),
            };
            newStandings.push(s);
          }
          s.played++;
          s.gf += gf;
          s.ga += ga;
          s.gd = s.gf - s.ga;
          if (won) { s.won++; s.points += 3; }
          else if (drawn) { s.drawn++; s.points += 1; }
          else { s.lost++; }
        };

        const homeWon = homeScore > awayScore;
        const awayWon = awayScore > homeScore;
        const drawn = homeScore === awayScore;

        updateOrCreate(fixture.home_club_id!, homeScore, awayScore, homeWon, drawn);
        updateOrCreate(fixture.away_club_id!, awayScore, homeScore, awayWon, drawn);

        newStandings.forEach((s, i) => { s.position = i + 1; });

        const guest = loadGuestState();
        if (guest) {
          guest.fixtures = newFixtures;
          guest.standings = newStandings;
          saveGuestState(guest);
        }

        set({ fixtures: newFixtures, standings: newStandings });
      },

      submitTransferBid: (player_id, to_club_id, fee, message) => {
        const state = get();
        const player = state.players.find((p) => p.id === player_id);
        const buyingClub = state.clubs.find((c) => c.id === state.activeClubId);
        const sellingClub = state.clubs.find((c) => c.id === player?.club_id);
        if (!player || !buyingClub) return;
        if (buyingClub.transfer_budget < fee) {
          set({ error: 'Insufficient transfer budget' });
          return;
        }

        const value = player.market_value || 1000000;
        const ratio = fee / Math.max(1, value);
        const reputationGap = (buyingClub.reputation - (sellingClub?.reputation || 50)) / 100;
        const acceptChance = Math.min(0.95, Math.max(0.05, 0.25 + (ratio - 0.8) * 0.8 + reputationGap));
        const accepted = Math.random() < acceptChance;

        let transfers = [...state.transfers];
        let players = [...state.players];
        let clubs = [...state.clubs];
        let news = [...(state.news || [])];

        const transfer: Transfer = {
          id: `tr_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,
          player_id,
          from_club_id: player.club_id,
          to_club_id,
          fee,
          status: accepted ? 'completed' : 'rejected',
          offered_by_profile_id: state.userId || 'guest',
          message,
          transfer_window: 'summer',
          created_at: new Date().toISOString(),
          resolved_at: new Date().toISOString(),
        };
        transfers = [transfer, ...transfers].slice(0, 50);

        if (accepted) {
          players = players.map((p) => p.id === player_id ? { ...p, club_id: to_club_id, morale: Math.min(100, (p.morale || 50) + 8) } : p);
          clubs = clubs.map((c) => {
            if (c.id === buyingClub.id) return { ...c, transfer_budget: c.transfer_budget - fee };
            if (sellingClub && c.id === sellingClub.id) return { ...c, transfer_budget: c.transfer_budget + fee };
            return c;
          });
          news = [makeNews('transfer', `Transfer completed: ${player.name}`, `${buyingClub.name} signed ${player.name} from ${sellingClub?.name || 'another club'} for €${(fee/1e6).toFixed(1)}M.`), ...news].slice(0,40);
        } else {
          const reason = ratio < 0.85 ? 'The offer was below market value.' : 'The selling club rejected the deal.';
          news = [makeNews('transfer', `Bid rejected for ${player.name}`, `${sellingClub?.name || 'Selling club'} rejected ${buyingClub.name}'s €${(fee/1e6).toFixed(1)}M offer. ${reason}`), ...news].slice(0,40);
        }

        set({ transfers, players, clubs, news, error: null });
        const guest = loadGuestState();
        if (guest) {
          guest.transfers = transfers;
          guest.players = players;
          guest.clubs = clubs as any;
          (guest as any).news = news;
          saveGuestState(guest);
        }
      },

      chooseClub: (clubId: string) => {
        const state = get();
        const club = state.clubs.find((c) => c.id === clubId);
        if (!club) return;

        let fixtures = [...state.fixtures];
        let standings = [...state.standings];
        let news = [...(state.news || [])];
        let clubs = [...state.clubs];

        // assign default stadium if missing
        if (!club.stadium_id) {
          const st = getDefaultStadiumForClub(club.id, club.tier || 3);
          clubs = clubs.map((c) => c.id === club.id ? { ...c, stadium_id: st.id, stadium_name: st.name, stadium_capacity: st.capacity } : c);
        }

        const season = state.game_state?.current_season || 1;
        const leagueId = club.league_id;
        if (leagueId) {
          const leagueClubs = clubs.filter((c) => c.league_id === leagueId);
          const hasFixtures = fixtures.some((f) => f.league_id === leagueId && f.season === season);
          if (!hasFixtures && leagueClubs.length >= 2) {
            const newFixtures = generateRoundRobinFixtures(leagueClubs, leagueId, season);
            fixtures = [...fixtures, ...newFixtures];
            const newStandings = buildInitialStandings(leagueClubs, leagueId, season);
            standings = [...standings.filter((s) => !(s.league_id === leagueId && s.season === season)), ...newStandings];
            news = [
              makeNews('club', `You are now manager of ${club.name}`, `The board welcomes you. Start in the lower division and work your way up.`),
              makeNews('league', 'Season fixtures released', `${leagueClubs.length} clubs will battle this season. Matchday 1 is ready.`),
              makeNews('manager', 'New coach appointed', `${state.coach?.name || 'A new manager'} has taken charge at ${club.name}.`),
              ...news,
            ].slice(0, 40);
          }
        }

        set({ activeClubId: clubId, fixtures, standings, news, clubs });
        const guest = loadGuestState();
        if (guest) {
          guest.fixtures = fixtures;
          guest.standings = standings;
          guest.clubs = clubs as any;
          (guest as any).news = news;
          saveGuestState(guest);
        }
      },

      setCoach: (coach: CoachProfile) => {
        const state = get();
        const news = [makeNews('manager', `Coach profile updated: ${coach.name}`, `The manager's profile and appearance were updated.`), ...(state.news || [])].slice(0, 40);
        set({ coach, news });
        const guest = loadGuestState();
        if (guest) { (guest as any).coach = coach; (guest as any).news = news; saveGuestState(guest); }
      },

      hireCoach: (name: string) => {
        const state = get();
        const club = state.clubs.find((c) => c.id === state.activeClubId);
        const coach: CoachProfile = {
          name: name || 'New Coach',
          age: 40,
          nationality: 'International',
          avatar_seed: `${name}-${Date.now()}`,
          skin: '#c68642',
          hair: '#2b1f14',
          hair_style: 'short',
          outfit: '#1d4ed8',
          beard: 'none',
        };
        const news = [makeNews('manager', `Coach hired: ${coach.name}`, `${club?.name || 'Club'} appointed ${coach.name} as the new coach.`), ...(state.news || [])].slice(0,40);
        set({ coach, news });
        const guest = loadGuestState();
        if (guest) { (guest as any).coach = coach; (guest as any).news = news; saveGuestState(guest); }
      },

      fireCoach: () => {
        const state = get();
        const club = state.clubs.find((c) => c.id === state.activeClubId);
        const oldName = state.coach?.name || 'The coach';
        const news = [makeNews('manager', `Coach fired: ${oldName}`, `${club?.name || 'Club'} parted ways with ${oldName}. Fans are waiting for a new appointment.`), ...(state.news || [])].slice(0,40);
        set({ coach: null, news });
        const guest = loadGuestState();
        if (guest) { (guest as any).coach = null; (guest as any).news = news; saveGuestState(guest); }
      },

      buildCustomStadium: (name: string, capacity: number, seatColor: string, pitchColor: string) => {
        const state = get();
        const club = state.clubs.find((c) => c.id === state.activeClubId);
        if (!club) return;
        const cap = Math.max(5000, Math.min(120000, Math.floor(capacity || 10000)));
        const cost = Math.floor(cap * 3000);
        if (club.transfer_budget < cost) { set({ error: 'Not enough transfer budget to build this custom stadium.' }); return; }
        const stadium: Stadium = {
          id: `custom_${Date.now()}`,
          name: name || `${club.name} Arena`,
          capacity: cap,
          style: 'modern',
          pitch_color: pitchColor || '#2f8f4e',
          seat_color: seatColor || '#1d4ed8',
          roof_color: '#334155',
          tier: club.tier || 3,
          cost,
        };
        const stadiums = [stadium, ...state.stadiums];
        const clubs = state.clubs.map((c) => c.id === club.id ? { ...c, transfer_budget: c.transfer_budget - cost, stadium_id: stadium.id, stadium_name: stadium.name, stadium_capacity: stadium.capacity } : c);
        const news = [makeNews('stadium', `${club.name} built ${stadium.name}`, `Custom stadium completed (${cap.toLocaleString()} seats). Cost €${(cost/1e6).toFixed(1)}M.`), ...(state.news || [])].slice(0,40);
        set({ stadiums, clubs, news, error: null });
        const guest = loadGuestState();
        if (guest) { guest.clubs = clubs as any; (guest as any).news = news; (guest as any).stadiums = stadiums; saveGuestState(guest); }
      },

      hireStaff: (role: string, name: string) => {
        const state = get();
        const staff = [{ id: `staff_${Date.now()}`, role, name: name || role, rating: 60 + Math.floor(Math.random()*25), salary: 8000 + Math.floor(Math.random()*12000) }, ...(state.staff || [])];
        const news = [makeNews('staff', `${role} hired: ${name || role}`, `${name || role} joined your backroom staff as ${role}.`), ...(state.news || [])].slice(0,40);
        set({ staff, news });
        const guest = loadGuestState();
        if (guest) { (guest as any).staff = staff; (guest as any).news = news; saveGuestState(guest); }
      },

      fireStaff: (id: string) => {
        const state = get();
        const target = (state.staff || []).find((s:any) => s.id === id);
        const staff = (state.staff || []).filter((s:any) => s.id !== id);
        const news = [makeNews('staff', `Staff departed: ${target?.name || 'Staff member'}`, `${target?.name || 'A staff member'} left the club.`), ...(state.news || [])].slice(0,40);
        set({ staff, news });
        const guest = loadGuestState();
        if (guest) { (guest as any).staff = staff; (guest as any).news = news; saveGuestState(guest); }
      },

      applyTraining: (focus) => {
        const state = get();
        const clubId = state.activeClubId;
        if (!clubId) return;
        const players = state.players.map((p) => {
          if (p.club_id !== clubId) return p;
          const np = { ...p };
          if (focus === 'fitness') np.fitness = Math.min(100, (np.fitness || 70) + 6);
          if (focus === 'attacking') { np.shooting = Math.min(100, np.shooting + 1); np.dribbling = Math.min(100, np.dribbling + 1); }
          if (focus === 'defending') { np.defending = Math.min(100, np.defending + 1); np.physical = Math.min(100, np.physical + 1); }
          if (focus === 'tactical') { np.passing = Math.min(100, np.passing + 1); np.tactical_iq = Math.min(100, np.tactical_iq + 1); }
          np.morale = Math.min(100, (np.morale || 50) + 1);
          np.fitness = Math.max(1, (np.fitness || 70) - 2);
          return np;
        });
        const news = [makeNews('training', 'Training session completed', `The squad completed a ${focus} training session.`), ...(state.news||[])].slice(0,40);
        set({ players, news });
        const guest = loadGuestState();
        if (guest) { guest.players = players; (guest as any).news = news; saveGuestState(guest); }
      },

      recordMatchResult: (fixtureId, homeScore, awayScore, events) => {
        const state = get();
        const fx = state.fixtures.find((f) => f.id === fixtureId);
        if (!fx || fx.status === 'completed') return;
        const season = state.game_state?.current_season || 1;
        let fixtures = state.fixtures.map((f) => f.id === fixtureId ? { ...f, home_score: homeScore, away_score: awayScore, status: 'completed' as const, match_events: events, updated_at: new Date().toISOString() } : f);
        let standings = [...state.standings];
        const update = (clubId: string, gf: number, ga: number) => {
          let s = standings.find((st) => st.club_id === clubId && st.league_id === fx.league_id && st.season === season);
          if (!s) {
            s = { id: `st_${fx.league_id}_${season}_${clubId}`, league_id: fx.league_id!, club_id: clubId, season, played:0,won:0,drawn:0,lost:0,gf:0,ga:0,gd:0,points:0, position:0, updated_at:new Date().toISOString() };
            standings.push(s);
          }
          s.played += 1; s.gf += gf; s.ga += ga; s.gd = s.gf - s.ga;
          if (gf > ga) { s.won += 1; s.points += 3; } else if (gf === ga) { s.drawn += 1; s.points += 1; } else { s.lost += 1; }
        };
        update(fx.home_club_id!, homeScore, awayScore);
        update(fx.away_club_id!, awayScore, homeScore);
        const lids = Array.from(new Set(standings.map((s) => s.league_id)));
        for (const lid of lids) {
          const table = standings.filter((s) => s.league_id === lid && s.season === season).sort((a,b)=>b.points-a.points || b.gd-a.gd || b.gf-a.gf);
          table.forEach((r,i)=>{ r.position = i+1; });
        }
        const home = state.clubs.find(c=>c.id===fx.home_club_id)?.name || 'Home';
        const away = state.clubs.find(c=>c.id===fx.away_club_id)?.name || 'Away';
        const news = [makeNews('match', `FT: ${home} ${homeScore}-${awayScore} ${away}`, `Matchday ${fx.matchday || ''} produced a ${homeScore}-${awayScore} result.`), ...(state.news||[])].slice(0,40);
        set({ fixtures, standings, news });
        const guest = loadGuestState();
        if (guest) { guest.fixtures = fixtures; guest.standings = standings; (guest as any).news = news; saveGuestState(guest); }
      },

      setClubKit: (primary, secondary) => {
        const state = get();
        const clubId = state.activeClubId;
        if (!clubId) return;
        const clubs = state.clubs.map((c:any)=> c.id===clubId ? { ...c, kit_primary: primary, kit_secondary: secondary } : c);
        const news = [makeNews('club','Kit updated','Your club kit colors were updated.'), ...(state.news||[])].slice(0,40);
        set({ clubs, news });
        const guest = loadGuestState();
        if (guest) { guest.clubs = clubs as any; (guest as any).news = news; saveGuestState(guest); }
      },

      signSponsor: (sponsorId) => {
        const state = get();
        const club = state.clubs.find((c:any)=>c.id===state.activeClubId) as any;
        const sponsor = SPONSORS.find(s=>s.id===sponsorId);
        if (!club || !sponsor) return;
        const clubs = state.clubs.map((c:any)=> c.id===club.id ? { ...c, sponsor_name: sponsor.name, sponsor_bonus: sponsor.bonus, transfer_budget: (c.transfer_budget||0) + sponsor.bonus } : c);
        const news = [makeNews('sponsor', `Sponsor signed: ${sponsor.name}`, `${club.name} signed ${sponsor.name} for a €${(sponsor.bonus/1e6).toFixed(1)}M bonus.`), ...(state.news||[])].slice(0,40);
        set({ clubs, news });
        const guest = loadGuestState();
        if (guest) { guest.clubs = clubs as any; (guest as any).news = news; saveGuestState(guest); }
      },

      respondToTransfer: (transferId: string, action: 'accept' | 'reject' | 'counter', counterFee?: number) => {
        const state = get();
        const tr = state.transfers.find((t:any) => t.id === transferId);
        if (!tr) return;
        let transfers = [...state.transfers];
        let players = [...state.players];
        let clubs = [...state.clubs];
        let news = [...(state.news || [])];
        const player = players.find((p) => p.id === tr.player_id);
        const buyingClub = clubs.find((c) => c.id === tr.to_club_id);
        const sellingClub = clubs.find((c) => c.id === tr.from_club_id);

        if (action === 'counter') {
          const fee = counterFee || Math.round((tr.fee || 0) * 1.15);
          transfers = transfers.map((t:any) => t.id === transferId ? { ...t, fee, status: 'pending', message: `Counter-offer: €${(fee/1e6).toFixed(1)}M` } : t);
          news = [makeNews('transfer', `Counter-offer for ${player?.name || 'player'}`, `${sellingClub?.name || 'Selling club'} asked for €${(fee/1e6).toFixed(1)}M.`), ...news].slice(0,40);
        } else if (action === 'accept') {
          const fee = tr.fee || 0;
          if (buyingClub && buyingClub.transfer_budget < fee) { set({ error: 'Buying club cannot afford this deal.' }); return; }
          transfers = transfers.map((t:any) => t.id === transferId ? { ...t, status: 'completed', resolved_at: new Date().toISOString() } : t);
          players = players.map((p) => p.id === tr.player_id ? { ...p, club_id: tr.to_club_id, morale: Math.min(100,(p.morale||50)+5) } : p);
          clubs = clubs.map((c) => {
            if (c.id === tr.to_club_id) return { ...c, transfer_budget: c.transfer_budget - fee };
            if (c.id === tr.from_club_id) return { ...c, transfer_budget: c.transfer_budget + fee };
            return c;
          });
          news = [makeNews('transfer', `Deal agreed: ${player?.name || 'player'}`, `${player?.name || 'Player'} moves to ${buyingClub?.name || 'new club'} for €${(fee/1e6).toFixed(1)}M.`), ...news].slice(0,40);
        } else {
          transfers = transfers.map((t:any) => t.id === transferId ? { ...t, status: 'rejected', resolved_at: new Date().toISOString() } : t);
          news = [makeNews('transfer', `Negotiation ended: ${player?.name || 'player'}`, `Talks ended without agreement.`), ...news].slice(0,40);
        }

        set({ transfers, players, clubs, news, error: null });
        const guest = loadGuestState();
        if (guest) { guest.transfers = transfers; guest.players = players; guest.clubs = clubs as any; (guest as any).news = news; saveGuestState(guest); }
      },

      upgradeStadium: (stadiumId: string) => {
        const state = get();
        const club = state.clubs.find((c) => c.id === state.activeClubId);
        const stadium = state.stadiums.find((s) => s.id === stadiumId);
        if (!club || !stadium) return;
        if (club.transfer_budget < stadium.cost) {
          set({ error: 'Not enough transfer budget to build this stadium.' });
          return;
        }
        const clubs = state.clubs.map((c) => c.id === club.id ? { ...c, transfer_budget: c.transfer_budget - stadium.cost, stadium_id: stadium.id, stadium_name: stadium.name, stadium_capacity: stadium.capacity } : c);
        const news = [makeNews('stadium', `${club.name} unveil ${stadium.name}`, `New stadium project completed. Capacity: ${stadium.capacity.toLocaleString()}.`), ...(state.news || [])].slice(0,40);
        set({ clubs, news, error: null });
        const guest = loadGuestState();
        if (guest) { guest.clubs = clubs as any; (guest as any).news = news; saveGuestState(guest); }
      },

      advanceMatchday: () => {
        const state = get();
        const season = state.game_state?.current_season || 1;
        const currentMatchday = state.game_state?.current_matchday || 1;
        const activeClub = state.clubs.find((c) => c.id === state.activeClubId);
        const leagueId = activeClub?.league_id;

        // Simulate all scheduled fixtures in the active league for current matchday
        let fixtures = [...state.fixtures];
        let standings = [...state.standings];
        let news = [...(state.news || [])];
        const toPlay = fixtures.filter((f) => f.status === 'scheduled' && f.matchday === currentMatchday && (!leagueId || f.league_id === leagueId));

        for (const fx of toPlay) {
          const homeClub = state.clubs.find((c) => c.id === fx.home_club_id);
          const awayClub = state.clubs.find((c) => c.id === fx.away_club_id);
          if (!homeClub || !awayClub) continue;
          const homePlayers = state.players.filter((p) => p.club_id === homeClub.id);
          const awayPlayers = state.players.filter((p) => p.club_id === awayClub.id);
          const homeMorale = homePlayers.reduce((s, p) => s + (p.morale || 50), 0) / Math.max(1, homePlayers.length);
          const awayMorale = awayPlayers.reduce((s, p) => s + (p.morale || 50), 0) / Math.max(1, awayPlayers.length);
          const homeStr = (homePlayers.reduce((s, p) => s + p.current_ability, 0) / Math.max(1, homePlayers.length)) + (homeClub.reputation / 20) + ((homeMorale - 50) / 20);
          const awayStr = (awayPlayers.reduce((s, p) => s + p.current_ability, 0) / Math.max(1, awayPlayers.length)) + (awayClub.reputation / 20) + ((awayMorale - 50) / 20);
          const diff = homeStr - awayStr;
          let homeScore = Math.max(0, Math.round((Math.random() * 2.2) + (diff > 2 ? 1 : 0)));
          let awayScore = Math.max(0, Math.round((Math.random() * 1.8) + (diff < -2 ? 1 : 0)));
          if (Math.random() < 0.12) { homeScore = Math.max(homeScore, awayScore + 1); }
          if (Math.random() < 0.10) { awayScore = Math.max(awayScore, homeScore); }

          fixtures = fixtures.map((f) => f.id === fx.id ? { ...f, home_score: homeScore, away_score: awayScore, status: 'completed', updated_at: new Date().toISOString() } : f);

          const update = (clubId: string, gf: number, ga: number) => {
            let s = standings.find((st) => st.club_id === clubId && st.league_id === fx.league_id && st.season === season);
            if (!s) {
              s = { id: `st_${fx.league_id}_${season}_${clubId}`, league_id: fx.league_id!, club_id: clubId, season, played:0,won:0,drawn:0,lost:0,gf:0,ga:0,gd:0,points:0, position:0, updated_at:new Date().toISOString() };
              standings.push(s);
            }
            s.played += 1; s.gf += gf; s.ga += ga; s.gd = s.gf - s.ga;
            if (gf > ga) { s.won += 1; s.points += 3; }
            else if (gf === ga) { s.drawn += 1; s.points += 1; }
            else { s.lost += 1; }
          };
          update(fx.home_club_id!, homeScore, awayScore);
          update(fx.away_club_id!, awayScore, homeScore);

          if (Math.abs(homeScore - awayScore) >= 3) {
            const winner = homeScore > awayScore ? homeClub.name : awayClub.name;
            const loser = homeScore > awayScore ? awayClub.name : homeClub.name;
            news.unshift(makeNews('match', `Big result: ${winner} dominate ${loser}`, `${homeClub.name} ${homeScore}-${awayScore} ${awayClub.name}. Fans are buzzing after a statement performance.`));
          }
        }

        // random world news
        const randomClub = state.clubs[Math.floor(Math.random() * Math.max(1, state.clubs.length))];
        const randomPlayer = state.players[Math.floor(Math.random() * Math.max(1, state.players.length))];
        const extra = [
          makeNews('transfer', `Transfer rumour: ${randomPlayer?.name || 'Star player'} attracting interest`, `${randomClub?.name || 'A top club'} is monitoring the situation ahead of a possible bid.`),
          makeNews('offpitch', `${randomPlayer?.name || 'A player'} makes headlines off the pitch`, `Media reports highlight off-pitch drama that could affect morale and selection.`),
          makeNews('manager', `Pressure builds on manager at ${randomClub?.name || 'a club'}`, `Board members are unhappy with recent form; a coaching change could happen soon.`),
        ];
        news = [...news, ...extra].slice(0, 40);

        // recompute positions per league
        const leagueIds = Array.from(new Set(standings.map((s) => s.league_id)));
        for (const lid of leagueIds) {
          const table = standings.filter((s) => s.league_id === lid && s.season === season)
            .sort((a,b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf);
          table.forEach((row, idx) => { row.position = idx + 1; });
        }

        const nextMatchday = currentMatchday + 1;
        const newGameState = {
          ...state.game_state!,
          current_matchday: nextMatchday,
          updated_at: new Date().toISOString(),
        } as GameState;

        set({ fixtures, standings, news, game_state: newGameState });

        const guest = loadGuestState();
        if (guest) {
          guest.fixtures = fixtures;
          guest.standings = standings;
          (guest as any).news = news;
          guest.game_state = newGameState as any;
          saveGuestState(guest);
        }
      },

      resetGame: () => {
        clearGuestState();
        set({
          nations: [],
          leagues: [],
          clubs: [],
          players: [],
          fixtures: [],
          standings: [],
          managers: [],
          tactics: [],
          transfers: [],
          news: [],
          game_state: null,
          coach: null,
          stadiums: STADIUM_TEMPLATES,
          staff: [],
          activeClubId: null,
          userId: null,
          isGuest: true,
          isLoading: false,
          error: null,
        });
      },
    }),
    {
      name: 'soccer_manager_store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        clubs: state.clubs,
        players: state.players,
        fixtures: state.fixtures,
        standings: state.standings,
        tactics: state.tactics,
        transfers: state.transfers,
        news: state.news,
        game_state: state.game_state,
        activeClubId: state.activeClubId,
        coach: state.coach,
        staff: state.staff,
      }),
    }
  )
);