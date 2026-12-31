'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Mail, ArrowRightLeft } from 'lucide-react';

export default function InboxPage() {
  const { transfers, players, clubs, respondToTransfer } = useGameStore();
  const [counterFees, setCounterFees] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Transfer Inbox</h1>
        <p className="text-slate-400">Negotiations, counter-offers, and contract decisions.</p>
      </div>

      <Card padding="md">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Mail className="w-4 h-4" /> Negotiations</h3>
        <div className="space-y-3">
          {transfers.map((tr: any) => {
            const player = players.find((p) => p.id === tr.player_id);
            const from = clubs.find((c) => c.id === tr.from_club_id);
            const to = clubs.find((c) => c.id === tr.to_club_id);
            const counter = counterFees[tr.id] ?? String(Math.round((tr.fee || 0) * 1.15));
            return (
              <div key={tr.id} className="p-3 rounded border border-slate-700 bg-slate-800/50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <div className="text-white font-medium">{player?.name || 'Player'} <span className="text-slate-500 text-xs">({player?.primary_position || '—'})</span></div>
                    <div className="text-xs text-slate-400">{from?.name || 'From club'} → {to?.name || 'To club'}</div>
                    <div className="text-xs text-slate-500">Offer: €{((tr.fee||0)/1e6).toFixed(1)}M • Status: <span className={tr.status==='completed'?'text-emerald-400':tr.status==='pending'?'text-amber-400':'text-red-400'}>{tr.status}</span></div>
                    {tr.message && <div className="text-xs text-slate-400 mt-1">{tr.message}</div>}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                    <input className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white w-32" value={counter} onChange={(e)=>setCounterFees({...counterFees, [tr.id]: e.target.value})} />
                    <Button size="sm" variant="secondary" className="text-xs" onClick={()=>respondToTransfer(tr.id, 'counter', parseInt(counter,10) || 0)}>Counter</Button>
                    <Button size="sm" variant="primary" className="text-xs" onClick={()=>respondToTransfer(tr.id, 'accept')}>Accept</Button>
                    <Button size="sm" variant="danger" className="text-xs" onClick={()=>respondToTransfer(tr.id, 'reject')}>Reject</Button>
                  </div>
                </div>
              </div>
            );
          })}
          {transfers.length === 0 && <div className="text-sm text-slate-500">No transfer negotiations yet. Make a bid in the Transfer Market.</div>}
        </div>
      </Card>

      <Card padding="md">
        <h3 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2"><ArrowRightLeft className="w-4 h-4" /> Contracts (Simple)</h3>
        <p className="text-xs text-slate-400">Accepted deals apply a default contract automatically in local career mode. Counter-offers can be used to negotiate transfer fee before acceptance.</p>
      </Card>
    </div>
  );
}
