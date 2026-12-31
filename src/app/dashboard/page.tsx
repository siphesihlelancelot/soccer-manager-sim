/**
 * Dashboard - Manager overview with club stats, next match, news
 */

'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { Club } from '@/types/game';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Trophy, Wallet, Clock, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { TranslationKey } from '@/lib/translations';

export default function DashboardPage() {
  const {
    clubs,
    players,
    fixtures,
    standings,
    game_state,
    activeClubId,
    setActiveClub,
    initGame,
    isLoading,
    error,
  } = useGameStore();
  const { t } = useTranslation()!;

  useEffect(() => {
    if (!clubs || clubs.length === 0) {
      initGame();
    }
  }, [clubs, initGame]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-slate-400">{t('ui.loading_world')}</div>
      </div>
    );
  }

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const clubPlayers = club ? players.filter((p) => p.club_id === club.id) : [];
  const nextFixture = fixtures.find(
    (f) => (f.home_club_id === club?.id || f.away_club_id === club?.id) && f.status === 'scheduled'
  );
  const myStanding = club ? standings.find((s) => s.club_id === club.id && s.league_id === club.league_id) : null;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
        <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
        <h2 className="text-xl font-semibold">{error}</h2>
        <Button onClick={() => window.location.reload()} variant="primary">
          {t('btn.retry')}
        </Button>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
        <Users className="w-12 h-12 mb-4 opacity-50" />
        <h2 className="text-xl font-semibold">{t('ui.no_club')}</h2>
        <p className="text-sm text-slate-500 mt-2 mb-4">Click below to generate the game world.</p>
        <Button onClick={() => initGame()} variant="primary">
          Load Game World
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
          <p className="text-slate-400">{t('dashboard.managing')} {club.name}</p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => setActiveClub(club.id)}
            variant="primary"
            className="flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" /> {t('btn.view_league')}
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <Clock className="w-4 h-4" /> {t('nav.matchday')}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('dashboard.league_position')}</h3>
            <Trophy className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white">{myStanding?.position ?? '—'}</div>
          <p className="text-xs text-slate-500 mt-2">
            {myStanding ? `${myStanding.played} ${t('dashboard.played')} • ${myStanding.points} ${t('dashboard.points')} • GD ${myStanding.gd}` : 'No matches yet'}
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('dashboard.transfer_budget')}</h3>
            <Wallet className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            €{(club.transfer_budget / 1e6).toFixed(1)}M
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Wage: €{(club.wage_budget / 1e6).toFixed(1)}M • Spent: €{(club.wage_spent / 1e6).toFixed(1)}M
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('dashboard.fan_confidence')}</h3>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white">{club.fan_confidence}%</div>
          <p className="text-xs text-slate-500 mt-2">
            {t('dashboard.reputation')}: {club.reputation}/100
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4" /> {t('dashboard.next_match')}
          </h3>
          {nextFixture ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <div className="font-bold text-white">{nextFixture.home_club_id === club.id ? club.name : 'Opponent'}</div>
                </div>
                <div className="text-2xl font-mono font-bold text-emerald-400">–</div>
                <div className="text-left">
                  <div className="font-bold text-white">
                    {nextFixture.home_club_id === club.id ? 'Opponent' : club.name}
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-500 text-center">
                {t('dashboard.matchday')} {nextFixture.matchday ?? '?'}
              </div>
              <Button variant="secondary" className="w-full py-2 text-xs">
                {t('btn.set_tactics')}
              </Button>
            </div>
          ) : (
            <div className="text-center text-slate-500 text-sm py-4">
              {t('dashboard.no_upcoming')}
            </div>
          )}
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
            <Users className="w-4 h-4" /> Squad ({clubPlayers.length})
          </h3>
          <div className="space-y-2">
            {clubPlayers.slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50"
              >
                <div className="flex items-center gap-3">
                  <PlayerAvatar player={p} size={24} />
                  <div>
                    <div className="text-sm font-medium text-slate-200">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.primary_position} • {p.age}</div>
                  </div>
                  <div className="text-xs font-mono text-emerald-400">{p.current_ability}</div>
                </div>
              </div>
            ))}
            {clubPlayers.length > 6 && (
              <div className="text-xs text-slate-500 text-center py-2">
                +{clubPlayers.length - 6} {t('squad.more_players')}
              </div>
            )}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
            <Users className="w-4 h-4" /> Game State
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t('dashboard.season')}</span>
              <span className="text-white font-mono">{game_state?.current_season ?? 1}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t('dashboard.matchday')}</span>
              <span className="text-white font-mono">{game_state?.current_matchday ?? 1}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t('dashboard.transfer_window')}</span>
              <span className={`text-xs font-mono ${game_state?.transfer_window_open ? 'text-emerald-400' : 'text-red-400'}`}>
                {game_state?.transfer_window === 'summer' ? 'Summer' : 'Winter'} {game_state?.transfer_window_open ? t('dashboard.window_open') : t('dashboard.window_closed')}
              </span>
            </div>
            <Button variant="secondary" className="w-full py-2 text-xs" onClick={() => {}}>
              {t('btn.advance_matchday')}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}