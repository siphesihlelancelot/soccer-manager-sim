/**
 * Matchday - Live match simulation and results
 */

'use client';

import { useMemo, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Play, Clock, Activity } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

type LiveEvent = { minute: number; text: string; type: string; clubId?: string };
type LiveMatch = {
  fixtureId: string;
  minute: number;
  phase: 'pre' | 'first' | 'ht' | 'second' | 'ft';
  homeScore: number;
  awayScore: number;
  homePoss: number;
  awayPoss: number;
  events: LiveEvent[];
  homeFormation: string;
  awayFormation: string;
  homeXI: string[];
  awayXI: string[];
  homeBench: string[];
  awayBench: string[];
  subsUsedHome: number;
  subsUsedAway: number;
};

const FORMATIONS = ['4-3-3','4-2-3-1','3-5-2','4-4-2'];

function formationSlots(formation: string) {
  if (formation === '4-2-3-1') return [{x:50,y:88,role:'GK'},{x:15,y:72,role:'DEF'},{x:38,y:72,role:'DEF'},{x:62,y:72,role:'DEF'},{x:85,y:72,role:'DEF'},{x:35,y:56,role:'MID'},{x:65,y:56,role:'MID'},{x:20,y:40,role:'MID'},{x:50,y:38,role:'MID'},{x:80,y:40,role:'MID'},{x:50,y:20,role:'FWD'}];
  const [d,m,f] = formation.split('-').map(Number);
  const slots = [{x:50,y:88,role:'GK'}];
  for(let i=0;i<d;i++) slots.push({x:(100/(d+1))*(i+1),y:72,role:'DEF'});
  for(let i=0;i<m;i++) slots.push({x:(100/(m+1))*(i+1),y:48,role:'MID'});
  for(let i=0;i<f;i++) slots.push({x:(100/(f+1))*(i+1),y:24,role:'FWD'});
  return slots;
}

export default function MatchdayPage() {
  const { fixtures, clubs, players, simulateFixture, advanceMatchday, activeClubId, recordMatchResult } = useGameStore();
  const { t } = useTranslation()!;
  const [simulating, setSimulating] = useState<string | null>(null);
  const [live, setLive] = useState<LiveMatch | null>(null);
  const [subOut, setSubOut] = useState('');
  const [subIn, setSubIn] = useState('');
  const [view3d, setView3d] = useState(true);

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const [showAll, setShowAll] = useState(true);
  const leagueFixtures = fixtures.filter((f) => !club?.league_id || f.league_id === club.league_id);
  const myFixtures = fixtures.filter((f) => f.home_club_id === club?.id || f.away_club_id === club?.id);
  const base = showAll ? leagueFixtures : myFixtures;
  const upcoming = base.filter((f) => f.status === 'scheduled').slice(0, 30);
  const completed = base.filter((f) => f.status === 'completed').slice(0, 8);

  const liveFixture = live ? fixtures.find(f=>f.id===live.fixtureId) : null;
  const homeClub = liveFixture ? clubs.find(c=>c.id===liveFixture.home_club_id) : null;
  const awayClub = liveFixture ? clubs.find(c=>c.id===liveFixture.away_club_id) : null;
  const homePlayers = useMemo(()=> players.filter(p=>p.club_id===homeClub?.id), [players, homeClub?.id]);
  const awayPlayers = useMemo(()=> players.filter(p=>p.club_id===awayClub?.id), [players, awayClub?.id]);

  const startLive = (fixtureId: string) => {
    const fx = fixtures.find(f=>f.id===fixtureId);
    if (!fx) return;
    const hp = players.filter(p=>p.club_id===fx.home_club_id);
    const ap = players.filter(p=>p.club_id===fx.away_club_id);
    const sort = (arr:any[]) => [...arr].sort((a,b)=>b.current_ability-a.current_ability);
    const h = sort(hp); const a = sort(ap);
    setLive({
      fixtureId, minute: 0, phase: 'pre', homeScore:0, awayScore:0, homePoss:50, awayPoss:50,
      events: [{minute:0, text:'Kickoff coming up...', type:'info'}],
      homeFormation: '4-3-3', awayFormation: '4-3-3',
      homeXI: h.slice(0,11).map(p=>p.id), awayXI: a.slice(0,11).map(p=>p.id),
      homeBench: h.slice(11,18).map(p=>p.id), awayBench: a.slice(11,18).map(p=>p.id),
      subsUsedHome:0, subsUsedAway:0,
    });
  };

  const strengthFor = (ids:string[], formation:string) => {
    const ps = ids.map(id=>players.find(p=>p.id===id)).filter(Boolean) as any[];
    const base = ps.reduce((s,p)=>s+(p.current_ability||50),0)/Math.max(1,ps.length);
    const morale = ps.reduce((s,p)=>s+(p.morale||50),0)/Math.max(1,ps.length);
    const formBonus = formation==='4-3-3'?1:formation==='3-5-2'?0.5:0;
    return base + (morale-50)/20 + formBonus;
  };

  const simChunk = (targetMinute:number) => {
    if (!live || !liveFixture) return;
    let m = { ...live, events:[...live.events] };
    if (m.phase === 'pre') m.phase = 'first';
    if (m.phase === 'ht') m.phase = 'second';
    const homeStr = strengthFor(m.homeXI, m.homeFormation);
    const awayStr = strengthFor(m.awayXI, m.awayFormation);
    const total = homeStr + awayStr || 1;
    while (m.minute < targetMinute) {
      m.minute += 1;
      const homeChance = homeStr/total;
      if (Math.random() < 0.12) {
        const toHome = Math.random() < homeChance;
        const attIds = toHome ? m.homeXI : m.awayXI;
        const defIds = toHome ? m.awayXI : m.homeXI;
        const att = players.find(p=>p.id===attIds[Math.floor(Math.random()*attIds.length)]);
        const gk = players.find(p=>p.id===defIds.find(id=>players.find(x=>x.id===id)?.primary_position==='GK') || defIds[0]);
        const roll = Math.random();
        if (roll < 0.28) {
          if (toHome) m.homeScore++; else m.awayScore++;
          m.events.unshift({minute:m.minute, type:'goal', clubId: toHome?liveFixture.home_club_id!:liveFixture.away_club_id!, text:`GOAL! ${att?.name||'Player'} scores${gk?` past ${gk.name}`:''}.`});
        } else if (roll < 0.55) {
          m.events.unshift({minute:m.minute, type:'save', clubId: toHome?liveFixture.away_club_id!:liveFixture.home_club_id!, text:`Save! ${gk?.name||'Goalkeeper'} denies ${att?.name||'the attacker'}.`});
        } else {
          m.events.unshift({minute:m.minute, type:'chance', clubId: toHome?liveFixture.home_club_id!:liveFixture.away_club_id!, text:`Chance for ${att?.name||'attacker'} goes wide.`});
        }
      }
      if (m.minute === 45 && targetMinute >= 45) { m.phase='ht'; m.events.unshift({minute:45,type:'ht',text:'Half time whistle.'}); break; }
      if (m.minute >= 90 && targetMinute >= 90) { m.phase='ft'; m.minute=90; m.events.unshift({minute:90,type:'ft',text:'Full time!'}); break; }
      m.homePoss = Math.round(homeChance*100); m.awayPoss = 100 - m.homePoss;
    }
    setLive(m);
  };

  const finishMatch = () => {
    if (!live) return;
    recordMatchResult(live.fixtureId, live.homeScore, live.awayScore, live.events.slice(0,50));
  };

  const makeSub = (side:'home'|'away') => {
    if (!live || !subOut || !subIn) return;
    const max = side==='home'?live.subsUsedHome:live.subsUsedAway;
    if (max >= 5) return;
    const xiKey = side==='home'?'homeXI':'awayXI';
    const benchKey = side==='home'?'homeBench':'awayBench';
    const xi = [...live[xiKey]]; const bench = [...live[benchKey]];
    if (!xi.includes(subOut) || !bench.includes(subIn)) return;
    const nextXI = xi.map(id=>id===subOut?subIn:id);
    const nextBench = bench.filter(id=>id!==subIn).concat(subOut);
    setLive({...live, [xiKey]: nextXI, [benchKey]: nextBench, [side==='home'?'subsUsedHome':'subsUsedAway']: max+1, events:[{minute:live.minute,type:'sub',text:`Sub (${side}): ${players.find(p=>p.id===subIn)?.name||'In'} on for ${players.find(p=>p.id===subOut)?.name||'Out'}.`}, ...live.events]});
    setSubOut(''); setSubIn('');
  };

  const ballPos = () => {
    if (!live) return {x:50,y:50};
    const last = live.events[0];
    if (last?.type === 'goal') return {x:50,y: last.clubId===liveFixture?.home_club_id ? 12 : 88};
    if (last?.type === 'chance' || last?.type === 'save') return {x:50 + (Math.random()*20-10), y: last.clubId===liveFixture?.home_club_id ? 25 : 75};
    return {x: 50 + (live.homePoss-50)/2, y: 50 + (Math.random()*10-5)};
  };
  const ball = ballPos();

  return (
    <div className="space-y-6">
      <div className="rounded-xl overflow-hidden border border-slate-800 relative">
        <div className="h-40 bg-cover bg-center" style={{backgroundImage:'url(https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=60)'}} />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <h1 className="text-2xl font-bold text-white">{t('matchday.title')}</h1>
          <p className="text-slate-200">{t('matchday.watch_matches')} • Live 2D/3D match center</p>
        </div>
      </div>

      {live && liveFixture && (
        <Card padding="md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
            <div>
              <div className="text-xs text-emerald-400 uppercase">{live.phase === 'ht' ? 'Half Time' : live.phase === 'ft' ? 'Full Time' : live.phase === 'pre' ? 'Pre-Match' : 'Live'}</div>
              <div className="text-2xl font-bold text-white">{homeClub?.name} {live.homeScore} - {live.awayScore} {awayClub?.name}</div>
              <div className="text-xs text-slate-400">Minute {live.minute}' • Possession {live.homePoss}% - {live.awayPoss}%</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={()=>setView3d(!view3d)} variant="secondary" className="text-xs">{view3d ? '3D View' : '2D View'}</Button>
              {live.phase==='pre' && <Button onClick={()=>simChunk(45)} variant="primary" className="text-xs">Kick Off (to HT)</Button>}
              {live.phase==='first' && <Button onClick={()=>simChunk(45)} variant="primary" className="text-xs">Sim to Half Time</Button>}
              {live.phase==='ht' && <Button onClick={()=>simChunk(90)} variant="primary" className="text-xs">Start 2nd Half</Button>}
              {live.phase==='second' && <Button onClick={()=>simChunk(90)} variant="primary" className="text-xs">Sim to Full Time</Button>}
              {live.phase==='ft' && <Button onClick={finishMatch} variant="primary" className="text-xs">Save Result</Button>}
              <Button onClick={()=>setLive(null)} variant="secondary" className="text-xs">Close</Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-slate-700 bg-slate-900/40 p-3">
                <div className="flex justify-between text-xs text-slate-300 mb-2"><span>{homeClub?.name} ({live.homeFormation})</span><span>{awayClub?.name} ({live.awayFormation})</span></div>
                {view3d ? (
                  <div className="pitch3d-wrap">
                    <div className="pitch3d">
                      <div className="midline" />
                      <div className="circle" />
                      <div className="box top" />
                      <div className="box bottom" />
                      {formationSlots(live.homeFormation).map((s,i)=>{ const p=players.find(pl=>pl.id===live.homeXI[i]); return <div key={`h-${i}`} className="player-dot" style={{left:`${s.x}%`,top:`${s.y}%`,background:'#10b981'}} title={p?.name}>{(p?.name||'?').slice(0,2).toUpperCase()}</div>; })}
                      {formationSlots(live.awayFormation).map((s,i)=>{ const p=players.find(pl=>pl.id===live.awayXI[i]); return <div key={`a-${i}`} className="player-dot" style={{left:`${s.x}%`,top:`${100-s.y}%`,background:'#ef4444'}} title={p?.name}>{(p?.name||'?').slice(0,2).toUpperCase()}</div>; })}
                      <div className={`ball-dot ${live.phase!=='pre' && live.phase!=='ft' && live.phase!=='ht' ? 'ball-live' : ''}`} style={{left:`${ball.x}%`, top:`${ball.y}%`}} />
                    </div>
                  </div>
                ) : (
                  <svg viewBox="0 0 100 100" className="w-full h-[320px] bg-green-800/40 rounded">
                    <rect x="1" y="1" width="98" height="98" fill="none" stroke="rgba(255,255,255,0.4)" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.35)" />
                    <circle cx="50" cy="50" r="9" fill="none" stroke="rgba(255,255,255,0.35)" />
                    {formationSlots(live.homeFormation).map((s, i) => { const p = players.find(pl=>pl.id===live.homeXI[i]); return <g key={`h-${i}`}><circle cx={s.x} cy={s.y} r="2.8" fill="#34d399" /><text x={s.x} y={s.y-4} fontSize="3" fill="white" textAnchor="middle">{(p?.name||'').split(' ').slice(-1)[0]}</text></g>; })}
                    {formationSlots(live.awayFormation).map((s, i) => { const p = players.find(pl=>pl.id===live.awayXI[i]); const y = 100 - s.y; return <g key={`a-${i}`}><circle cx={s.x} cy={y} r="2.8" fill="#f87171" /><text x={s.x} y={y+5} fontSize="3" fill="white" textAnchor="middle">{(p?.name||'').split(' ').slice(-1)[0]}</text></g>; })}
                    <circle cx={ball.x} cy={ball.y} r="2" fill="white" />
                  </svg>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div><label className="text-xs text-slate-400">Home formation</label><select className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white" value={live.homeFormation} onChange={(e)=>setLive({...live, homeFormation:e.target.value})}>{FORMATIONS.map(f=><option key={f} value={f}>{f}</option>)}</select></div>
                <div><label className="text-xs text-slate-400">Away formation</label><select className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white" value={live.awayFormation} onChange={(e)=>setLive({...live, awayFormation:e.target.value})}>{FORMATIONS.map(f=><option key={f} value={f}>{f}</option>)}</select></div>
              </div>
              <div className="p-3 rounded border border-slate-700 bg-slate-800/40">
                <div className="text-xs text-slate-300 mb-2">Substitution (home team) — used {live.subsUsedHome}/5</div>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <select className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white" value={subOut} onChange={(e)=>setSubOut(e.target.value)}><option value="">Sub out...</option>{live.homeXI.map(id=>{const p=players.find(x=>x.id===id); return <option key={id} value={id}>{p?.name}</option>;})}</select>
                  <select className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white" value={subIn} onChange={(e)=>setSubIn(e.target.value)}><option value="">Sub in...</option>{live.homeBench.map(id=>{const p=players.find(x=>x.id===id); return <option key={id} value={id}>{p?.name}</option>;})}</select>
                </div>
                <Button size="sm" variant="secondary" className="text-xs" onClick={()=>makeSub('home')}>Make Sub</Button>
              </div>
              <div className="p-3 rounded border border-slate-700 bg-slate-800/40 max-h-[260px] overflow-y-auto">
                <div className="text-xs text-slate-300 mb-2">Match Events</div>
                <div className="space-y-2">{live.events.slice(0,20).map((e,i)=>(<div key={i} className="text-xs text-slate-300"><span className="text-emerald-400 font-mono mr-2">{e.minute}'</span>{e.text}</div>))}</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Card padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2"><Activity className="w-4 h-4" /> {t('matchday.upcoming')}</h3>
              <Button size="sm" variant="secondary" className="text-xs" onClick={()=>setShowAll(!showAll)}>{showAll ? 'Showing: League' : 'Showing: My Club'}</Button>
            </div>
            <div className="space-y-3">
              {upcoming.length > 0 ? upcoming.map((f) => {
                const hc = clubs.find((c) => c.id === f.home_club_id);
                const ac = clubs.find((c) => c.id === f.away_club_id);
                const isMyClub = f.home_club_id === club?.id || f.away_club_id === club?.id;
                return (
                  <div key={f.id} className={`flex items-center justify-between px-3 py-3 rounded border ${isMyClub ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-800/50 border-slate-700/50'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-[10px]">{hc?.short_name?.slice(0, 2) ?? '??'}</div>
                      <div className="flex-1"><div className="text-sm font-medium text-slate-200">{hc?.name}</div><div className="text-xs text-slate-500">{t('matchday.home')}</div></div>
                      <div className="text-2xl font-mono font-bold text-emerald-400">–</div>
                      <div className="flex-1"><div className="text-sm font-medium text-slate-200">{ac?.name}</div><div className="text-xs text-slate-500">{t('matchday.away')}</div></div>
                      <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-[10px]">{ac?.short_name?.slice(0, 2) ?? '??'}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => startLive(f.id)} variant="secondary" size="sm" className="px-3 py-1.5 text-xs">Open Match</Button>
                      <Button onClick={() => simulateFixture(f.id)} disabled={simulating === f.id} variant="primary" size="sm" className="px-3 py-1.5 text-xs">{simulating === f.id ? <Clock className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}</Button>
                    </div>
                  </div>
                );
              }) : <div className="text-center text-slate-500 text-sm py-8"><p>{t('matchday.no_upcoming')}</p><p className="mt-2 text-xs">Go to Dashboard and choose a club to generate your season fixtures.</p><Button onClick={()=>window.location.assign('/dashboard')} variant="secondary" className="mt-3 text-xs">Go to Dashboard</Button></div>}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> {t('matchday.recent_results')}</h3>
            <div className="space-y-2">
              {completed.length > 0 ? completed.map((f) => {
                const hc = clubs.find((c) => c.id === f.home_club_id);
                const ac = clubs.find((c) => c.id === f.away_club_id);
                return <div key={f.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50"><div className="text-xs text-slate-300">{hc?.short_name || hc?.name}</div><div className="text-xs font-mono font-bold text-slate-200">{f.home_score} – {f.away_score}</div><div className="text-xs text-slate-300">{ac?.short_name || ac?.name}</div></div>;
              }) : <div className="text-center text-slate-500 text-sm py-4">{t('matchday.no_results')}</div>}
            </div>
          </Card>
          <Card padding="md" className="mt-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button onClick={() => window.location.assign('/dashboard')} variant="secondary" className="w-full py-2 text-xs">{t('btn.select_your_club')}</Button>
              <Button onClick={() => advanceMatchday()} variant="primary" className="w-full py-2 text-xs">{t('btn.advance_matchday')}</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
