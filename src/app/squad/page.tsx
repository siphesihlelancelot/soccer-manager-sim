/**
 * Squad - Player roster with filtering and details
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Search, Users, ShieldCheck } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { TranslationKey } from '@/lib/translations';

export default function SquadPage() {
  const { clubs, players, activeClubId, setActiveClub } = useGameStore();
  const { t } = useTranslation()!;
  const [search, setSearch] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const clubPlayers = club
    ? players.filter(
        (p) =>
          p.club_id === club.id &&
          p.name.toLowerCase().includes(search.toLowerCase()) &&
          (positionFilter === 'all' || p.primary_position === positionFilter)
      )
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('squad.title')}</h1>
          <p className="text-slate-400">{club?.name} — {clubPlayers.length} {t('squad.players_count')}</p>
        </div>
        <div className="flex gap-3">
          <Input
            label={t('squad.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-48"
          />
          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none"
          >
            <option value="all">{t('squad.all_positions')}</option>
            <option value="GK">{t('squad.gk')}</option>
            <option value="DEF">{t('squad.def')}</option>
            <option value="MID">{t('squad.mid')}</option>
            <option value="FWD">{t('squad.fwd')}</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {clubPlayers.map((p) => (
          <Card key={p.id} padding="sm">
            <div className="flex items-center gap-3 mb-3">
              <PlayerAvatar player={p} size={40} kitColor={club?.kit_primary} />
              <div>
                <div className="font-bold text-white">{p.name}</div>
                <div className="text-xs text-slate-400">
                  {p.primary_position} • {p.age} • {p.nation_id ? 'Intl' : 'Domestic'}
                </div>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.ca')}</span>
                <span className="text-emerald-400 font-mono">{p.current_ability}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.pa')}</span>
                <span className="text-blue-400 font-mono">{p.potential_ability}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.value')}</span>
                <span className="text-amber-400 font-mono">€{(p.market_value / 1e6).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.wage')}</span>
                <span className="text-white font-mono">€{p.wage / 1000}k/w</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.fitness')}</span>
                <span className={`font-mono ${p.fitness > 70 ? 'text-emerald-400' : p.fitness > 40 ? 'text-amber-400' : 'text-red-400'}`}>
                  {p.fitness}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('squad.morale')}</span>
                <span className={`font-mono ${p.morale > 70 ? 'text-emerald-400' : p.morale > 40 ? 'text-amber-400' : 'text-red-400'}`}>
                  {p.morale}%
                </span>
              </div>
            </div>
          </Card>
        ))}
        {clubPlayers.length === 0 && (
          <div className="col-span-3 text-center py-12 text-slate-500">
            <Users className="w-12 h-12 mb-4 opacity-50" />
            <p>{t('squad.no_players')}</p>
          </div>
        )}
      </div>
    </div>
  );
}