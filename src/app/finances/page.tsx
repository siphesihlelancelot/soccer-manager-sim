/**
 * Finances - Club budget, wages, transfer balance
 */

'use client';

import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Wallet, DollarSign, TrendingDown, TrendingUp, Clock } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

export default function FinancesPage() {
  const { clubs, activeClubId, transfers, players } = useGameStore();
  const { t } = useTranslation()!;
  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];

  if (!club) return <div className="text-slate-400">{t('ui.no_club')}</div>;

  const clubPlayers = players.filter((p) => p.club_id === club.id);
  const totalWages = clubPlayers.reduce((sum, p) => sum + p.wage, 0);
  const totalMarketValue = clubPlayers.reduce((sum, p) => sum + p.market_value, 0);
  const pendingBids = transfers.filter(
    (t: any) => (t.from_club_id === club.id || t.to_club_id === club.id) && t.status === 'pending'
  );
  const incomingTransfers = transfers.filter(
    (t: any) => t.to_club_id === club.id && t.status === 'accepted'
  );
  const outgoingTransfers = transfers.filter(
    (t: any) => t.from_club_id === club.id && t.status === 'accepted'
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('finances.title')}</h1>
          <p className="text-slate-400">{club.name} — {t('finances.overview')}</p>
        </div>
        <Wallet className="w-8 h-8 text-emerald-400" />
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('finances.transfer_budget')}</h3>
            <DollarSign className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            €{(club.transfer_budget / 1e6).toFixed(2)}M
          </div>
          <p className="text-xs text-slate-500 mt-2">Available for transfers</p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('finances.wage_budget')}</h3>
            <Wallet className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            €{(club.wage_budget / 1e6).toFixed(2)}M
          </div>
          <p className="text-xs text-slate-500 mt-2">Total wage allowance</p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('finances.wages_spent')}</h3>
            <TrendingDown className="w-5 h-5 text-red-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            €{(totalWages / 1e6).toFixed(2)}M
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {clubPlayers.length} {t('finances.players')} • {((totalWages / club.wage_budget) * 100).toFixed(0)}% {t('finances.used')}
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400">{t('finances.squad_value')}</h3>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            €{(totalMarketValue / 1e6).toFixed(2)}M
          </div>
          <p className="text-xs text-slate-500 mt-2">{t('finances.combined_value')}</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">{t('finances.pending_bids')}</h3>
          <div className="space-y-2">
            {pendingBids.length > 0 ? (
              pendingBids.map((t: any) => (
                <div key={t.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
                  <div>
                    <div className="text-sm text-slate-200">Bid: €{t.fee / 1e6}M</div>
                    <div className="text-xs text-slate-500">Player #{t.player_id.slice(-4)}</div>
                  </div>
                  <span className="text-xs text-amber-400 font-medium">{t('transfers.status_pending')}</span>
                </div>
              ))
            ) : (
              <div className="text-center text-xs text-slate-500 py-3">{t('finances.no_pending')}</div>
            )}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">{t('finances.incoming')}</h3>
          <div className="space-y-2">
            {incomingTransfers.length > 0 ? (
              incomingTransfers.map((t: any) => (
                <div key={t.id} className="flex items-center justify-between px-3 py-2 rounded bg-emerald-500/10 border border-emerald-500/30">
                  <div>
                    <div className="text-sm text-emerald-400">€{t.fee / 1e6}M</div>
                    <div className="text-xs text-slate-500">Player #{t.player_id.slice(-4)}</div>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium">{t('transfers.status_accepted')}</span>
                </div>
              ))
            ) : (
              <div className="text-center text-xs text-slate-500 py-3">{t('finances.no_incoming')}</div>
            )}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">{t('finances.outgoing')}</h3>
          <div className="space-y-2">
            {outgoingTransfers.length > 0 ? (
              outgoingTransfers.map((t: any) => (
                <div key={t.id} className="flex items-center justify-between px-3 py-2 rounded bg-red-500/10 border border-red-500/30">
                  <div>
                    <div className="text-sm text-red-400">€{t.fee / 1e6}M</div>
                    <div className="text-xs text-slate-500">Player #{t.player_id.slice(-4)}</div>
                  </div>
                  <span className="text-xs text-red-400 font-medium">{t('transfers.status_accepted')}</span>
                </div>
              ))
            ) : (
              <div className="text-center text-xs text-slate-500 py-3">{t('finances.no_outgoing')}</div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}