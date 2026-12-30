/**
 * Training & Youth Academy - Weekly training focus and youth prospects
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Play, Users, ShieldCheck, Trophy } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

const TRAINING_FOCUS = [
  { id: 'fitness', name: 'training.focus_fitness', description: 'training.desc_fitness' },
  { id: 'attacking', name: 'training.focus_attacking', description: 'training.desc_attacking' },
  { id: 'defending', name: 'training.focus_defending', description: 'training.desc_defending' },
  { id: 'tactical', name: 'training.focus_tactical', description: 'training.desc_tactical' },
];

export default function TrainingPage() {
  const { clubs, activeClubId, players } = useGameStore();
  const { t } = useTranslation()!;
  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const [focus, setFocus] = useState<'fitness' | 'attacking' | 'defending' | 'tactical'>('fitness');

  const clubPlayers = club ? players.filter((p) => p.club_id === club.id) : [];

  const handleTrain = () => {
    const updatedPlayers = clubPlayers.map((p) => {
      let ca = p.current_ability;
      if (focus === 'fitness') {
        p.fitness = Math.min(100, p.fitness + 5);
      } else if (focus === 'attacking') {
        ca = Math.min(100, ca + 1);
        p.shooting = Math.min(100, p.shooting + 1);
        p.dribbling = Math.min(100, p.dribbling + 1);
      } else if (focus === 'defending') {
        ca = Math.min(100, ca + 1);
        p.defending = Math.min(100, p.defending + 1);
        p.physical = Math.min(100, p.physical + 1);
      } else if (focus === 'tactical') {
        ca = Math.min(100, ca + 1);
        p.passing = Math.min(100, p.passing + 1);
        p.tactical_iq = Math.min(100, p.tactical_iq + 1);
      }
      p.fitness = Math.max(1, p.fitness - 2);
      return { ...p, current_ability: ca };
    });

    const guest = JSON.parse(localStorage.getItem('soccer_manager_guest_v1') || '{}');
    guest.players = updatedPlayers;
    localStorage.setItem('soccer_manager_guest_v1', JSON.stringify(guest));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('training.title')}</h1>
          <p className="text-slate-400">{club?.name} — {t('training.weekly_development')}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Play className="w-4 h-4" /> {t('training.weekly_training')}
            </h3>
            <div className="space-y-3">
              {TRAINING_FOCUS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFocus(f.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded border transition-colors ${
                    focus === f.id
                      ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50'
                      : 'bg-slate-800/50 text-slate-300 border-transparent hover:bg-slate-700 border-slate-700/50'
                  }`}
                >
                  <div>
                    <div className="font-medium text-sm">{t(f.name as any)}</div>
                    <div className="text-xs text-slate-500">{t(f.description as any)}</div>
                  </div>
                  {focus === f.id && <ShieldCheck className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <Button
              onClick={handleTrain}
              variant="primary"
              className="w-full py-3 mt-6"
            >
              {t('training.apply')}
            </Button>
          </Card>
        </div>

        <div className="lg:col-span-8">
          <Card padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Users className="w-4 h-4" /> {t('training.youth_academy')}
              </h3>
              <Button variant="secondary" size="sm" className="flex items-center gap-1">
                <Trophy className="w-3 h-3" /> Scout Youth
              </Button>
            </div>
            <div className="space-y-2">
              {clubPlayers.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="text-xs text-slate-400">16 y.o.</div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px]">
                        ?
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-200">{p.name}</div>
                        <div className="text-xs text-slate-500">{p.primary_position} • Youth</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-emerald-400">{p.potential_ability} PA</div>
                </div>
              ))}
              <div className="text-center text-xs text-slate-500 py-4">
                {t('training.new_intake')}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}