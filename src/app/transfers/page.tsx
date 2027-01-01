/**
 * Global Transfer Market - Search players, submit bids
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ArrowRight, EuroIcon, Globe } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

export default function TransfersPage() {
  const { clubs, players, activeClubId, submitTransferBid, transfers, error } = useGameStore();
  const { t } = useTranslation()!;
  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const [search, setSearch] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');
  const [bidPlayerId, setBidPlayerId] = useState<string | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [message, setMessage] = useState('');

  const availablePlayers = players.filter(
    (p) =>
      p.club_id && p.club_id !== club?.id &&
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (positionFilter === 'all' || p.primary_position === positionFilter)
  ).sort((a,b) => b.market_value - a.market_value);

  const handleBid = (playerId: string, amount?: number) => {
    const fee = amount ?? parseInt(bidAmount, 10);
    if (!fee || fee <= 0 || !club) { setMessage('Invalid bid amount.'); return; }
    if (club.transfer_budget < fee) { setMessage('Not enough budget for this bid.'); return; }
    submitTransferBid(playerId, club.id, fee);
    setMessage('Bid submitted. Check "My Bids" below for the result.');
    setBidPlayerId(null);
    setBidAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('transfers.title')}</h1>
          <p className="text-slate-400">{t('transfers.worldwide')} • Budget: €{((club?.transfer_budget || 0)/1e6).toFixed(1)}M</p>
        </div>
        <div className="flex gap-3"><Globe className="w-5 h-5 text-slate-400" /></div>
      </div>

      {(message || error) && <div className="rounded border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm text-emerald-300">{message || error}</div>}
      <div className="grid md:grid-cols-4 gap-1 lg:gap-4">
        <Input label={t('transfers.search_players')} value={search} onChange={(e) => setSearch(e.target.value)} className="md:col-span-2" />
        <select value={positionFilter} onChange={(e) => setPositionFilter(e.target.value as any)} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none">
          <option value="all">{t('squad.all_positions')}</option>
          <option value="GK">{t('squad.gk')}</option>
          <option value="DEF">{t('squad.def')}</option>
          <option value="MID">{t('squad.mid')}</option>
          <option value="FWD">{t('squad.fwd')}</option>
        </select>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {availablePlayers.slice(0, 18).map((p) => {
          const isBidding = bidPlayerId === p.id;
          const sellingClub = clubs.find((c) => c.id === p.club_id);
          return (
            <Card key={p.id} padding="sm">
              <div className="flex items-center gap-3 mb-3">
                <PlayerAvatar player={p} size={36} />
                <div className="flex-1">
                  <div className="font-bold text-white">{p.name}</div>
                  <div className="text-xs text-slate-400">{p.primary_position} • {p.age} • €{(p.market_value / 1e6).toFixed(1)}M</div>
                  <div className="text-[11px] text-slate-500">{sellingClub?.name || 'Free agent'}</div>
                </div>
              </div>
              <div className="space-y-1 text-xs mb-3">
                <div className="flex justify-between"><span className="text-slate-500">{t('squad.ca')}</span><span className="text-emerald-400 font-mono">{p.current_ability}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Morale</span><span className="text-white font-mono">{p.morale}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">{t('squad.wage')}</span><span className="text-white font-mono">€{p.wage / 1000}k/w</span></div>
              </div>
              {isBidding ? (
                <div className="space-y-2">
                  <Input label={t('transfers.fee')} value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} type="number" className="w-full" />
                  <div className="grid grid-cols-2 gap-2">
                    <Button onClick={() => handleBid(p.id)} disabled={!bidAmount || parseInt(bidAmount, 10) <= 0} variant="primary" className="w-full py-2 text-xs" size="sm">Bid</Button>
                    <Button onClick={() => handleBid(p.id, Math.round(p.market_value * 1.5))} variant="secondary" className="w-full py-2 text-xs" size="sm">Big Offer</Button>
                  </div>
                  <div className="text-[11px] text-slate-500">Big offer = 150% of market value (higher chance to accept).</div>
                </div>
              ) : (
                <Button onClick={() => { setBidPlayerId(bidPlayerId === p.id ? null : p.id); setBidAmount(String(Math.round(p.market_value))); }} variant="secondary" className="w-full py-2 text-xs" size="sm">
                  <EuroIcon className="w-3 h-3" /> {t('btn.bid')}
                </Button>
              )}
            </Card>
          );
        })}
        {availablePlayers.length === 0 && <div className="col-span-3 text-center py-12 text-slate-500"><p>{t('squad.no_players')}</p></div>}
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> {t('transfers.my_bids')}</h3>
        <div className="space-y-2">
          {transfers.slice(0, 12).map((tr: any) => {
            const p = players.find((x) => x.id === tr.player_id);
            return (
              <div key={tr.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
                <div>
                  <div className="text-sm text-slate-200">{p?.name || `Player #${tr.player_id.slice(-4)}`}</div>
                  <div className="text-xs text-slate-500">€{(tr.fee / 1e6).toFixed(1)}M • {tr.status}</div>
                </div>
                <span className={`text-xs font-medium ${tr.status === 'completed' || tr.status === 'accepted' ? 'text-emerald-400' : tr.status === 'pending' ? 'text-amber-400' : 'text-red-400'}`}>
                  {tr.status}
                </span>
              </div>
            );
          })}
          {transfers.length === 0 && <div className="text-center text-xs text-slate-500 py-3">{t('transfers.no_bids')}</div>}
        </div>
      </div>
    </div>
  );
}
