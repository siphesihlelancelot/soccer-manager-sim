/**
 * World Leagues - Browse all 100+ leagues across 6 continents
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { LEAGUES, NATIONS, CLUBS, getLeagueClubs } from '@/lib/worldData';
import { Card } from '@/components/ui/Card';
import { Shield, Globe } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { TranslationKey } from '@/lib/translations';

const CONFEDERATIONS: Record<string, { name: TranslationKey; color: string }> = {
  UEFA: { name: 'ui.season_short' as TranslationKey, color: 'text-blue-400' },
  CAF: { name: 'ui.season_short' as TranslationKey, color: 'text-emerald-400' },
  CONMEBOL: { name: 'ui.season_short' as TranslationKey, color: 'text-amber-400' },
  CONCACAF: { name: 'ui.season_short' as TranslationKey, color: 'text-purple-400' },
  AFC: { name: 'ui.season_short' as TranslationKey, color: 'text-rose-400' },
  OFC: { name: 'ui.season_short' as TranslationKey, color: 'text-indigo-400' },
};

export default function LeaguesPage() {
  const { clubs, standings } = useGameStore();
  const { t } = useTranslation()!;
  const [confFilter, setConfFilter] = useState('all');

  const filteredLeagues = confFilter === 'all'
    ? LEAGUES
    : LEAGUES.filter((l) => l.confederation === confFilter);

  const leaguesByConf = Object.values(CONFEDERATIONS).reduce(
    (acc, conf) => {
      acc[conf.name as any] = LEAGUES.filter((l) => l.confederation === conf.name as any);
      return acc;
    },
    {} as Record<string, typeof LEAGUES>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('leagues.title')}</h1>
          <p className="text-slate-400">{LEAGUES.length} leagues across 6 continents</p>
        </div>
        <div className="flex gap-2">
          <Globe className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setConfFilter('all')}
          className={`px-4 py-1.5 rounded text-xs font-medium transition-colors ${
            confFilter === 'all'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
          }`}
        >
          {t('leagues.all_leagues')} ({LEAGUES.length})
        </button>
        {Object.entries(CONFEDERATIONS).map(([key, conf]) => (
          <button
            key={key}
            onClick={() => setConfFilter(key)}
            className={`px-4 py-1.5 rounded text-xs font-medium transition-colors ${
              confFilter === key
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            {key} ({leaguesByConf[conf.name as any]?.length || 0})
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {filteredLeagues.map((league) => {
          const nation = NATIONS.find((n) => n.id === league.nation_id);
          const leagueClubs = getLeagueClubs(league.id);
          return (
            <Card key={league.id} padding="sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-bold text-white">{league.name}</div>
                  <div className="text-xs text-slate-400">
                    {nation?.name} • Tier {league.tier} • {league.club_count} clubs
                  </div>
                </div>
                <span className={`text-xs font-bold ${confColor(league.confederation)}`}>
                  {league.confederation}
                </span>
              </div>
              <div className="space-y-1 text-xs mb-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('leagues.promotion')}</span>
                  <span className="text-white">{league.promotion_slots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('leagues.relegation')}</span>
                  <span className="text-white">{league.relegation_slots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('leagues.foreign_quota')}</span>
                  <span className="text-white">{league.foreign_quota}</span>
                </div>
              </div>
              <div className="flex gap-1">
                {leagueClubs.slice(0, 3).map((c) => (
                  <div key={c.id} className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[9px] text-white">
                    {c.short_name?.slice(0, 2) ?? '??'}
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function confColor(conf: string): string {
  const map: Record<string, string> = {
    UEFA: 'text-blue-400',
    CAF: 'text-emerald-400',
    CONMEBOL: 'text-amber-400',
    CONCACAF: 'text-purple-400',
    AFC: 'text-rose-400',
    OFC: 'text-indigo-400',
  };
  return map[conf] || 'text-slate-400';
}