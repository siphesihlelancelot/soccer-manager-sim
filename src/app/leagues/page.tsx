/**
 * World Leagues - Browse leagues and standings
 */

'use client';

import { useMemo, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Globe } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

const CONFS = ['UEFA','CAF','CONMEBOL','CONCACAF','AFC','OFC'] as const;

export default function LeaguesPage() {
  const { clubs, standings, leagues, activeClubId } = useGameStore();
  const { t } = useTranslation()!;
  const [confFilter, setConfFilter] = useState('all');
  const activeClub = clubs.find((c) => c.id === activeClubId);
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>(activeClub?.league_id || '');

  const filteredLeagues = useMemo(() => (confFilter === 'all' ? leagues : leagues.filter((l) => l.confederation === confFilter)), [leagues, confFilter]);
  const selectedLeague = leagues.find((l) => l.id === (selectedLeagueId || activeClub?.league_id)) || filteredLeagues[0];
  const table = standings.filter((s) => s.league_id === selectedLeague?.id).sort((a,b)=> (a.position||999)-(b.position||999) || b.points-a.points || b.gd-a.gd);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('leagues.title')}</h1>
          <p className="text-slate-400">{leagues.length} leagues across 6 continents</p>
        </div>
        <Globe className="w-5 h-5 text-slate-400" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setConfFilter('all')} className={`px-4 py-1.5 rounded text-xs font-medium ${confFilter==='all'?'bg-emerald-600 text-white':'bg-slate-800 text-slate-400 hover:text-white'}`}>{t('leagues.all_leagues')} ({leagues.length})</button>
        {CONFS.map((c) => (
          <button key={c} onClick={() => setConfFilter(c)} className={`px-4 py-1.5 rounded text-xs font-medium ${confFilter===c?'bg-emerald-600 text-white':'bg-slate-800 text-slate-400 hover:text-white'}`}>{c} ({leagues.filter(l=>l.confederation===c).length})</button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3 max-h-[700px] overflow-y-auto pr-1">
          {filteredLeagues.map((league) => (
            <button key={league.id} onClick={()=>setSelectedLeagueId(league.id)} className={`w-full text-left p-3 rounded border ${selectedLeague?.id===league.id?'border-emerald-500 bg-emerald-500/10':'border-slate-700 bg-slate-800/40 hover:bg-slate-800'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white text-sm">{league.name}</div>
                  <div className="text-xs text-slate-400">Tier {league.tier} • {league.club_count} clubs</div>
                </div>
                <span className="text-xs text-slate-400">{league.confederation}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4">{selectedLeague?.name || 'League Table'}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="text-slate-400 border-b border-slate-800"><th className="py-2 text-left">#</th><th className="py-2 text-left">Club</th><th className="py-2">P</th><th className="py-2">W</th><th className="py-2">D</th><th className="py-2">L</th><th className="py-2">GD</th><th className="py-2">Pts</th></tr></thead>
                <tbody>
                  {table.map((row) => {
                    const c = clubs.find((x)=>x.id===row.club_id);
                    const mine = c?.id === activeClubId;
                    return (
                      <tr key={row.id} className={`border-b border-slate-800/60 ${mine ? 'bg-emerald-500/10 text-emerald-300' : 'text-slate-300'}`}>
                        <td className="py-2">{row.position}</td>
                        <td className="py-2">{c?.name || row.club_id.slice(0,8)}</td>
                        <td className="py-2 text-center">{row.played}</td>
                        <td className="py-2 text-center">{row.won}</td>
                        <td className="py-2 text-center">{row.drawn}</td>
                        <td className="py-2 text-center">{row.lost}</td>
                        <td className="py-2 text-center">{row.gd}</td>
                        <td className="py-2 text-center font-semibold">{row.points}</td>
                      </tr>
                    );
                  })}
                  {table.length === 0 && <tr><td colSpan={8} className="py-6 text-center text-slate-500">No standings yet. Choose a club and advance matchday.</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
