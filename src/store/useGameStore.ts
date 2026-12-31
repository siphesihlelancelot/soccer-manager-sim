/**
 * Zustand Store - Game state management
 * Supabase sync with seamless localStorage Guest Mode fallback
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  Club,
  Fixture,
  GameState,
  GuestState,
  League,
  LeagueStanding,
  Manager,
  Nation,
  Player,
  Transfer,
} from '@/types/game';
import { loadGuestState, saveGuestState, clearGuestState } from '@/lib/supabase';
import { buildWorldState } from '@/lib/worldGenerator';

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
  game_state: GameState | null;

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
      game_state: null,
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
              userId: userId || null,
              isGuest: !userId,
              isLoading: false,
            });
            return;
          }

          // Build fresh world
          const world = buildWorldState();

          // Assign user to first club if no user (guest mode)
          let activeClubId = null;
          if (world.clubs.length > 0) {
            activeClubId = world.clubs[0].id;
          }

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

          set({
            ...initialState,
            nations: world.nations,
            leagues: world.leagues,
            activeClubId,
            userId: userId || null,
            isGuest: !userId,
            isLoading: false,
          });

          saveGuestState(initialState);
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
        const fromClub = state.clubs.find((c) => c.id === state.activeClubId);
        if (!player || !fromClub) return;
        if (fromClub.transfer_budget < fee) {
          set({ error: 'Insufficient transfer budget' });
          return;
        }

        const transfer: Transfer = {
          id: `tr_${Date.now()}`,
          player_id,
          from_club_id: player.club_id,
          to_club_id,
          fee,
          status: 'pending',
          offered_by_profile_id: state.userId || 'guest',
          message,
          transfer_window: 'summer',
          created_at: new Date().toISOString(),
        };

        const newTransfers = [...state.transfers, transfer];
        set({ transfers: newTransfers, error: null });

        const guest = loadGuestState();
        if (guest) {
          guest.transfers = newTransfers;
          saveGuestState(guest);
        }
      },

      advanceMatchday: () => {
        const state = get();
        const nextMatchday = (state.game_state?.current_matchday || 1) + 1;
        set({
          game_state: {
            ...state.game_state!,
            current_matchday: nextMatchday,
            updated_at: new Date().toISOString(),
          } as GameState,
        });

        const guest = loadGuestState();
        if (guest && guest.game_state) {
          guest.game_state.current_matchday = nextMatchday;
          guest.game_state.updated_at = new Date().toISOString();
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
          game_state: null,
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
        game_state: state.game_state,
        activeClubId: state.activeClubId,
      }),
    }
  )
);