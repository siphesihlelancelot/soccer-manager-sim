/**
 * Tactics - Formation selector, team instructions, pitch visualization
 */

'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Save, RotateCcw, Settings, ShieldCheck, Layout } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

const FORMATIONS = ['4-3-3', '4-2-3-1', '3-5-2', '4-4-2'];

const MENTALITY_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'defensive', label: 'tactics.defensive' },
  { value: 'balanced', label: 'tactics.balanced' },
  { value: 'attacking', label: 'tactics.attacking' },
];

const PASSING_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'short', label: 'tactics.short' },
  { value: 'direct', label: 'tactics.direct' },
];

const PRESSING_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'low', label: 'tactics.low' },
  { value: 'mid-block', label: 'tactics.mid_block' },
  { value: 'gegenpress', label: 'tactics.gegenpress' },
];

const DEFENSIVE_LINE_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'deep', label: 'tactics.deep' },
  { value: 'standard', label: 'tactics.standard' },
  { value: 'high', label: 'tactics.high' },
];

export default function TacticsPage() {
  const { clubs, activeClubId, tactics, updateClubTactics } = useGameStore();
  const { t } = useTranslation()!;
  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const currentTactic = tactics.find((t: any) => t.club_id === club?.id) || {
    formation: '4-3-3',
    mentality: 'balanced',
    passing_style: 'short',
    pressing: 'mid-block',
    defensive_line: 'standard',
  };

  const [formation, setFormation] = useState(currentTactic.formation);
  const [mentality, setMentality] = useState(currentTactic.mentality);
  const [passingStyle, setPassingStyle] = useState(currentTactic.passing_style);
  const [pressing, setPressing] = useState(currentTactic.pressing);
  const [defensiveLine, setDefensiveLine] = useState(currentTactic.defensive_line);

  const handleSave = () => {
    updateClubTactics(club!.id, {
      formation,
      mentality,
      passing_style: passingStyle,
      pressing,
      defensive_line: defensiveLine,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('tactics.title')}</h1>
          <p className="text-slate-400">{club?.name} — {formation}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSave} variant="primary" className="flex items-center gap-2">
            <Save className="w-4 h-4" /> {t('btn.save_tactics')}
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> {t('btn.confirm_squad')}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <Card padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Layout className="w-4 h-4" /> {t('tactics.formation')}
              </h3>
              <div className="flex gap-1">
                {FORMATIONS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormation(f as any)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      formation === f
                        ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative bg-[#0b4f3c]/40 border border-emerald-900/50 rounded-lg h-72 flex items-center justify-center">
              <div className="text-slate-500 text-sm">{t('tactics.available_players')}</div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 text-[10px] text-slate-500">
                GK LCB RCB LDM CDM RDM LM CM RM LW ST RW
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4" /> {t('tactics.team_instructions')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-2">{t('tactics.mentality')}</label>
                <div className="flex gap-2">
                  {MENTALITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setMentality(opt.value as any);
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                        mentality === opt.value ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {t(opt.label as any)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">{t('tactics.passing_style')}</label>
                <div className="flex gap-2">
                  {PASSING_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setPassingStyle(opt.value as any);
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                        passingStyle === opt.value ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {t(opt.label as any)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">{t('tactics.pressing')}</label>
                <div className="flex gap-2">
                  {PRESSING_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setPressing(opt.value as any);
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                        pressing === opt.value ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {t(opt.label as any)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">{t('tactics.defensive_line')}</label>
                <div className="flex gap-2">
                  {DEFENSIVE_LINE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setDefensiveLine(opt.value as any);
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                        defensiveLine === opt.value ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {t(opt.label as any)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}