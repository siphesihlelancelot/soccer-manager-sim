/**
 * Matchday - Live match simulation and results
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Play, Clock, Trophy, Activity, RefreshCw } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

export default function MatchdayPage() {
  const { fixtures, clubs, simulateFixture, advanceMatchday, activeClubId, setActiveClub } = useGameStore();
  const { t } = useTranslation()!;
  const [simulating, setSimulating] = useState<string | null>(null);

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const myFixtures = fixtures.filter(
    (f) => f.home_club_id === club?.id || f.away_club_id === club?.id
  );
  const upcoming = myFixtures.filter((f) => f.status === 'scheduled');
  const completed = myFixtures.filter((f) => f.status === 'completed').slice(0, 5);

  const handleSimulate = (fixtureId: string) => {
    setSimulating(fixtureId);
    simulateFixture(fixtureId);
    setTimeout(() => setSimulating(null), 500);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl overflow-hidden border border-slate-800 relative">
        <div className="h-40 bg-cover bg-center" style={{backgroundImage:'url(https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=60)'}} />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <h1 className="text-2xl font-bold text-white">{t('matchday.title')}</h1>
          <p className="text-slate-200">{t('matchday.watch_matches')} • TV stadium view</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" /> {t('matchday.upcoming')}
            </h3>
            <div className="space-y-3">
              {upcoming.length > 0 ? (
                upcoming.map((f) => {
                  const homeClub = clubs.find((c) => c.id === f.home_club_id);
                  const awayClub = clubs.find((c) => c.id === f.away_club_id);
                  const isMyClub = f.home_club_id === club?.id || f.away_club_id === club?.id;
                  return (
                    <div
                      key={f.id}
                      className={`flex items-center justify-between px-3 py-3 rounded border ${isMyClub ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-800/50 border-slate-700/50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-[10px]">
                          {homeClub?.short_name?.slice(0, 2) ?? '??'}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-slate-200">{homeClub?.name}</div>
                          <div className="text-xs text-slate-500">{t('matchday.home')}</div>
                        </div>
                        <div className="text-2xl font-mono font-bold text-emerald-400">–</div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-slate-200">{awayClub?.name}</div>
                          <div className="text-xs text-slate-500">{t('matchday.away')}</div>
                        </div>
                        <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-[10px]">
                          {awayClub?.short_name?.slice(0, 2) ?? '??'}
                        </div>
                      </div>
                      <Button
                        onClick={() => handleSimulate(f.id)}
                        disabled={simulating === f.id}
                        variant="primary"
                        size="sm"
                        className="px-3 py-1.5 text-xs"
                      >
                        {simulating === f.id ? <Clock className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                      </Button>
                    </div>
                  );
                })
              ) : (
                <div className="text-center text-slate-500 text-sm py-8">
                  <p>{t('matchday.no_upcoming')}</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" /> {t('matchday.recent_results')}
            </h3>
            <div className="space-y-2">
              {completed.length > 0 ? (
                completed.map((f) => {
                  const homeClub = clubs.find((c) => c.id === f.home_club_id);
                  const awayClub = clubs.find((c) => c.id === f.away_club_id);
                  return (
                    <div key={f.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center text-[9px]">
                          {homeClub?.short_name?.slice(0, 2) ?? '??'}
                        </div>
                        <div className="text-xs text-slate-300">{homeClub?.short_name}</div>
                      </div>
                      <div className="text-xs font-mono font-bold text-slate-200">
                        {f.home_score} – {f.away_score}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-slate-300">{awayClub?.short_name}</div>
                        <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center text-[9px]">
                          {awayClub?.short_name?.slice(0, 2) ?? '??'}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center text-slate-500 text-sm py-4">
                  {t('matchday.no_results')}
                </div>
              )}
            </div>
          </Card>

          <Card padding="md" className="mt-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button
                onClick={() => window.location.assign('/dashboard')}
                variant="secondary"
                className="w-full py-2 text-xs"
              >
                {t('btn.select_your_club')}
              </Button>
              <Button onClick={() => advanceMatchday()} variant="primary" className="w-full py-2 text-xs">
                {t('btn.advance_matchday')}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}