/**
 * Dashboard - Manager overview with club stats, next match, news
 */

'use client';

import { useEffect, useMemo, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Trophy, Wallet, Clock, Users, TrendingUp, AlertCircle, Globe, Newspaper } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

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
    chooseClub,
    advanceMatchday,
    isLoading,
    error,
    news,
    leagues,
    nations,
  } = useGameStore();
  const { t } = useTranslation()!;

  const [selectedNation, setSelectedNation] = useState<string>('');
  const [selectedLeague, setSelectedLeague] = useState<string>('');

  useEffect(() => {
    if (!clubs || clubs.length === 0) initGame();
  }, [clubs, initGame]);

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : null;
  const clubPlayers = club ? players.filter((p) => p.club_id === club.id) : [];
  const nextFixture = fixtures.find(
    (f) => (f.home_club_id === club?.id || f.away_club_id === club?.id) && f.status === 'scheduled'
  );
  const myStanding = club ? standings.find((s) => s.club_id === club.id && s.league_id === club.league_id) : null;

  const nationList = useMemo(() => {
    const ids = new Set(leagues.map((l) => l.nation_id).filter(Boolean));
    return nations.filter((n) => ids.has(n.id)).sort((a, b) => a.name.localeCompare(b.name));
  }, [nations, leagues]);

  const leagueList = useMemo(() => {
    return leagues.filter((l) => !selectedNation || l.nation_id === selectedNation).sort((a, b) => a.name.localeCompare(b.name));
  }, [leagues, selectedNation]);

  const clubList = useMemo(() => {
    return clubs
      .filter((c) => !selectedLeague || c.league_id === selectedLeague)
      .sort((a, b) => b.reputation - a.reputation || a.name.localeCompare(b.name));
  }, [clubs, selectedLeague]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-slate-400">{t('ui.loading_world')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
        <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
        <h2 className="text-xl font-semibold">{error}</h2>
        <Button onClick={() => window.location.reload()} variant="primary">{t('btn.retry')}</Button>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Start Your Career</h1>
          <p className="text-slate-400">Choose a country, league, and club to begin.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><Globe className="w-4 h-4" /> Country</h3>
            <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={selectedNation} onChange={(e) => { setSelectedNation(e.target.value); setSelectedLeague(''); }}>
              <option value="">All countries</option>
              {nationList.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
            </select>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">League</h3>
            <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={selectedLeague} onChange={(e) => setSelectedLeague(e.target.value)}>
              <option value="">Select a league</option>
              {leagueList.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </Card>
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Your Club</h3>
            <div className="text-sm text-slate-400">{selectedLeague ? `${clubList.length} clubs available` : 'Pick a league to see clubs'}</div>
          </Card>
        </div>
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Available Clubs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
            {clubList.slice(0, 60).map((c) => (
              <button key={c.id} onClick={() => chooseClub(c.id)} className="text-left p-3 rounded border border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-emerald-600 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{c.name}</div>
                    <div className="text-xs text-slate-400">Rep {c.reputation} • Budget €{(c.transfer_budget / 1e6).toFixed(1)}M</div>
                  </div>
                  <div className="text-xs text-emerald-400">Choose</div>
                </div>
              </button>
            ))}
            {clubList.length === 0 && <div className="text-slate-500 text-sm">Select a league to view clubs.</div>}
          </div>
        </Card>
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
          <Button onClick={() => advanceMatchday()} variant="primary" className="flex items-center gap-2">
            <Clock className="w-4 h-4" /> {t('btn.advance_matchday')}
          </Button>
          <Button onClick={() => setActiveClub(null as any)} variant="secondary" className="flex items-center gap-2">
            <Users className="w-4 h-4" /> Change Club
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
          <div className="text-3xl font-bold text-white">€{(club.transfer_budget / 1e6).toFixed(1)}M</div>
          <p className="text-xs text-slate-500 mt-2">Wage: €{(club.wage_budget / 1e6).toFixed(1)}M • Spent: €{(club.wage_spent / 1e6).toFixed(1)}M</p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('dashboard.fan_confidence')}</h3>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white">{club.fan_confidence}%</div>
          <p className="text-xs text-slate-500 mt-2">{t('dashboard.reputation')}: {club.reputation}/100</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> {t('dashboard.next_match')}</h3>
          {nextFixture ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold text-white text-sm">{clubs.find((c) => c.id === nextFixture.home_club_id)?.name || 'Home'}</div>
                <div className="text-xl font-mono font-bold text-emerald-400">vs</div>
                <div className="font-bold text-white text-sm text-right">{clubs.find((c) => c.id === nextFixture.away_club_id)?.name || 'Away'}</div>
              </div>
              <div className="text-xs text-slate-500 text-center">{t('dashboard.matchday')} {nextFixture.matchday ?? '?'}</div>
              <div className="text-xs text-slate-400 text-center">Go to Matchday to simulate this fixture.</div>
            </div>
          ) : (
            <div className="text-center text-slate-500 text-sm py-4">{t('dashboard.no_upcoming')}</div>
          )}
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> Squad ({clubPlayers.length})</h3>
          <div className="space-y-2">
            {clubPlayers.slice(0, 6).map((p) => (
              <div key={p.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-3">
                  <PlayerAvatar player={p} size={24} />
                  <div>
                    <div className="text-sm font-medium text-slate-200">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.primary_position} • {p.age}</div>
                  </div>
                </div>
                <div className="text-xs font-mono text-emerald-400">{p.current_ability}</div>
              </div>
            ))}
            {clubPlayers.length > 6 && <div className="text-xs text-slate-500 text-center py-2">+{clubPlayers.length - 6} {t('squad.more_players')}</div>}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Newspaper className="w-4 h-4" /> News</h3>
          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {(news || []).slice(0, 8).map((n: any) => (
              <div key={n.id} className="border-b border-slate-800 pb-2 last:border-0">
                <div className="text-xs text-emerald-400 uppercase">{n.type}</div>
                <div className="text-sm text-slate-200 font-medium">{n.title}</div>
                <div className="text-xs text-slate-500 mt-1">{n.body}</div>
              </div>
            ))}
            {(!news || news.length === 0) && <div className="text-sm text-slate-500">No news yet.</div>}
          </div>
        </Card>
      </div>
    </div>
  );
}
