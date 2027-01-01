/**
 * Dashboard - Manager overview with club stats, next match, news
 */

'use client';

import { useEffect, useMemo, useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Trophy, Wallet, Clock, Users, TrendingUp, AlertCircle, Globe, Newspaper, Building2, UserCog } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { CoachAvatar } from '@/components/CoachAvatar';
import { SPONSORS } from '@/lib/sponsors';
import { sliceSpriteSheet } from '@/lib/spriteSheet';

export default function DashboardPage() {
  const {
    clubs, players, fixtures, standings, game_state, activeClubId, setActiveClub,
    initGame, chooseClub, advanceMatchday, isLoading, error, news, leagues, nations,
    coach, stadiums, setCoach, upgradeStadium, hireCoach, fireCoach, buildCustomStadium, setClubKit, signSponsor,
  } = useGameStore();
  const { t } = useTranslation()!;

  const [selectedNation, setSelectedNation] = useState<string>('');
  const [selectedLeague, setSelectedLeague] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<string>('lower');
  const [coachName, setCoachName] = useState('');
  const [coachSkin, setCoachSkin] = useState('#c68642');
  const [coachHair, setCoachHair] = useState('#2b1f14');
  const [coachOutfit, setCoachOutfit] = useState('#0f766e');
  const [coachStyle, setCoachStyle] = useState<'short'|'fade'|'afro'|'bald'|'long'>('short');
  const [stadiumName, setStadiumName] = useState('');
  const [stadiumCapacity, setStadiumCapacity] = useState('25000');
  const [stadiumSeatColor, setStadiumSeatColor] = useState('#1d4ed8');
  const [stadiumPitchColor, setStadiumPitchColor] = useState('#2f8f4e');
  const [kitPrimary, setKitPrimary] = useState('#10b981');
  const [kitSecondary, setKitSecondary] = useState('#0f172a');
  const [stadiumImg, setStadiumImg] = useState<string>('');

  useEffect(() => { if (!clubs || clubs.length === 0) initGame(); }, [clubs, initGame]);
  useEffect(() => { if (coach) { setCoachName(coach.name); setCoachSkin(coach.skin); setCoachHair(coach.hair); setCoachOutfit(coach.outfit); setCoachStyle(coach.hair_style); } }, [coach]);

  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : null;
  const clubPlayers = club ? players.filter((p) => p.club_id === club.id) : [];
  useEffect(() => { if (club) { setKitPrimary(club.kit_primary || '#10b981'); setKitSecondary(club.kit_secondary || '#0f172a'); } }, [club?.id]);
  const nextFixture = fixtures.find((f) => (f.home_club_id === club?.id || f.away_club_id === club?.id) && f.status === 'scheduled');
  const myStanding = club ? standings.find((s) => s.club_id === club.id && s.league_id === club.league_id) : null;
  const currentStadium = stadiums.find((s) => s.id === club?.stadium_id) || stadiums.find((s) => s.name === club?.stadium_name);
  useEffect(() => {
    if (!club) return;
    sliceSpriteSheet('/assets/stadiums-5x4.jpg', 5, 4, true).then((tiles) => {
      if (!tiles.length) return;
      const idx = Math.abs((currentStadium?.id || club.id).split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % tiles.length;
      setStadiumImg(tiles[idx]);
    }).catch(() => {});
  }, [club?.id, currentStadium?.id]);

  const nationList = useMemo(() => {
    const ids = new Set(leagues.map((l) => l.nation_id).filter(Boolean));
    return nations.filter((n) => ids.has(n.id)).sort((a, b) => a.name.localeCompare(b.name));
  }, [nations, leagues]);

  const leagueList = useMemo(() => {
    return leagues
      .filter((l) => !selectedNation || l.nation_id === selectedNation)
      .filter((l) => tierFilter === 'all' ? true : tierFilter === 'lower' ? l.tier >= 2 : l.tier === 1)
      .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
  }, [leagues, selectedNation, tierFilter]);

  const clubList = useMemo(() => {
    return clubs
      .filter((c) => !selectedLeague || c.league_id === selectedLeague)
      .filter((c) => tierFilter === 'all' ? true : tierFilter === 'lower' ? (c.tier || 1) >= 2 : c.tier === 1)
      .sort((a, b) => b.reputation - a.reputation || a.name.localeCompare(b.name));
  }, [clubs, selectedLeague, tierFilter]);

  if (isLoading) return <div className="flex min-h-screen items-center justify-center bg-slate-950"><div className="text-slate-400">{t('ui.loading_world')}</div></div>;
  if (error) return <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400"><AlertCircle className="w-12 h-12 mb-4 opacity-50" /><h2 className="text-xl font-semibold">{error}</h2><Button onClick={() => window.location.reload()} variant="primary">{t('btn.retry')}</Button></div>;

  if (!club) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl overflow-hidden border border-slate-800">
          <div className="h-40 bg-cover bg-center relative" style={{backgroundImage:'url(/assets/image_edb0f224.jpg)'}}>
            <div className="absolute inset-0 bg-slate-950/60" />
            <div className="relative p-6">
              <h1 className="text-3xl font-bold text-white">Start Your Career</h1>
              <p className="text-slate-200">Create your manager, choose a lower-division club, and build your legacy.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><UserCog className="w-4 h-4" /> Your Coach</h3>
            <div className="space-y-2">
              <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={coachName} onChange={(e)=>setCoachName(e.target.value)} placeholder="Coach name" />
              <div className="flex gap-2 items-center text-xs text-slate-400"><span>Skin</span><input type="color" value={coachSkin} onChange={(e)=>setCoachSkin(e.target.value)} /></div>
              <div className="flex gap-2 items-center text-xs text-slate-400"><span>Hair</span><input type="color" value={coachHair} onChange={(e)=>setCoachHair(e.target.value)} /></div>
              <div className="flex gap-2 items-center text-xs text-slate-400"><span>Outfit</span><input type="color" value={coachOutfit} onChange={(e)=>setCoachOutfit(e.target.value)} /></div>
              <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={coachStyle} onChange={(e)=>setCoachStyle(e.target.value as any)}>
                <option value="short">Short hair</option><option value="fade">Fade</option><option value="afro">Afro</option><option value="long">Long hair</option><option value="bald">Bald</option>
              </select>
              <Button variant="secondary" className="w-full py-2 text-xs" onClick={()=>setCoach({ name: coachName || 'Manager', age: 35, nationality: 'International', avatar_seed: coachName || 'coach', skin: coachSkin, hair: coachHair, hair_style: coachStyle, outfit: coachOutfit, beard:'stubble' })}>Save Coach</Button>
            </div>
          </Card>

          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><Globe className="w-4 h-4" /> Country / League</h3>
            <div className="space-y-2">
              <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={tierFilter} onChange={(e)=>{setTierFilter(e.target.value); setSelectedLeague('');}}>
                <option value="lower">Lower divisions (recommended)</option>
                <option value="top">Top divisions</option>
                <option value="all">All divisions</option>
              </select>
              <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={selectedNation} onChange={(e)=>{ setSelectedNation(e.target.value); setSelectedLeague(''); }}>
                <option value="">All countries</option>
                {nationList.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
              </select>
              <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={selectedLeague} onChange={(e)=>setSelectedLeague(e.target.value)}>
                <option value="">Select a league</option>
                {leagueList.map((l) => <option key={l.id} value={l.id}>{l.name} (Tier {l.tier})</option>)}
              </select>
            </div>
          </Card>

          <Card padding="md">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Career Start</h3>
            <p className="text-sm text-slate-400">You start in a lower division. Win matches, grow your budget, and upgrade your stadium.</p>
            <div className="mt-4 text-xs text-slate-500">Tip: pick a club with a decent budget and reputation for an easier first season.</div>
          </Card>
        </div>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Available Clubs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
            {clubList.slice(0, 60).map((c) => (
              <button key={c.id} onClick={() => chooseClub(c.id)} className="text-left p-3 rounded border border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-emerald-600 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{c.name}</div>
                    <div className="text-xs text-slate-400">Tier {c.tier} • Rep {c.reputation} • Budget €{(c.transfer_budget / 1e6).toFixed(1)}M</div>
                  </div>
                  <div className="text-xs text-emerald-400">Choose</div>
                </div>
              </button>
            ))}
            {clubList.length === 0 && <div className="text-slate-500 text-sm">Select a league to view clubs.</div>}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-xl overflow-hidden border border-slate-800">
        <div className="h-36 bg-cover bg-center relative" style={{backgroundImage:'url(/assets/image_20051671.jpg)'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-slate-950/20" />
          <div className="relative p-6 flex items-end justify-between h-full">
            <div>
              <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
              <p className="text-slate-200">{t('dashboard.managing')} {club.name} {currentStadium ? `• ${currentStadium.name}` : ''}</p>
            </div>
            <div className="hidden md:block text-right text-xs text-slate-200">
              <div>Coach: {coach?.name || 'Manager'}</div>
              <div>Season {game_state?.current_season ?? 1} • Matchday {game_state?.current_matchday ?? 1}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => advanceMatchday()} variant="primary" className="flex items-center gap-2"><Clock className="w-4 h-4" /> {t('btn.advance_matchday')}</Button>
        <Button onClick={() => setActiveClub(null as any)} variant="secondary" className="flex items-center gap-2"><Users className="w-4 h-4" /> Change Club</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card padding="md"><div className="flex items-center justify-between mb-3"><h3 className="text-sm font-semibold text-slate-400">{t('dashboard.league_position')}</h3><Trophy className="w-5 h-5 text-emerald-400" /></div><div className="text-3xl font-bold text-white">{myStanding?.position ?? '—'}</div><p className="text-xs text-slate-500 mt-2">{myStanding ? `${myStanding.played} ${t('dashboard.played')} • ${myStanding.points} ${t('dashboard.points')} • GD ${myStanding.gd}` : 'No matches yet'}</p></Card>
        <Card padding="md"><div className="flex items-center justify-between mb-3"><h3 className="text-sm font-semibold text-slate-400">{t('dashboard.transfer_budget')}</h3><Wallet className="w-5 h-5 text-amber-400" /></div><div className="text-3xl font-bold text-white">€{(club.transfer_budget / 1e6).toFixed(1)}M</div><p className="text-xs text-slate-500 mt-2">Wage: €{(club.wage_budget / 1e6).toFixed(1)}M • Spent: €{(club.wage_spent / 1e6).toFixed(1)}M</p></Card>
        <Card padding="md"><div className="flex items-center justify-between mb-3"><h3 className="text-sm font-semibold text-slate-400">{t('dashboard.fan_confidence')}</h3><TrendingUp className="w-5 h-5 text-emerald-400" /></div><div className="text-3xl font-bold text-white">{club.fan_confidence}%</div><p className="text-xs text-slate-500 mt-2">{t('dashboard.reputation')}: {club.reputation}/100</p></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> {t('dashboard.next_match')}</h3>
          {nextFixture ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2"><div className="font-bold text-white text-sm">{clubs.find((c) => c.id === nextFixture.home_club_id)?.name || 'Home'}</div><div className="text-xl font-mono font-bold text-emerald-400">vs</div><div className="font-bold text-white text-sm text-right">{clubs.find((c) => c.id === nextFixture.away_club_id)?.name || 'Away'}</div></div>
              <div className="text-xs text-slate-500 text-center">{t('dashboard.matchday')} {nextFixture.matchday ?? '?'}</div>
              <div className="text-xs text-slate-400 text-center">Go to Matchday to simulate this fixture.</div>
            </div>
          ) : <div className="text-center text-slate-500 text-sm py-4">{t('dashboard.no_upcoming')}</div>}
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Building2 className="w-4 h-4" /> Stadium (TV View)</h3>
          <div className="rounded-lg overflow-hidden border border-slate-700 mb-3 bg-slate-900">
            {stadiumImg ? <img src={stadiumImg} alt="Stadium" className="w-full aspect-video object-contain" /> : <div className="sprite-tile" style={{ ['--cols' as any]: 5, ['--rows' as any]: 4, ['--index' as any]: Math.abs((currentStadium?.id || club.id || '0').split('').reduce((a:number,c:string)=>a+c.charCodeAt(0),0)) % 20 }} />}
          </div>
          <div className="rounded-lg overflow-hidden border border-slate-700 mb-3 relative">
            <div className="h-32 bg-cover bg-center" style={{backgroundImage:'url(/assets/image_5a6ae335.jpg)'}} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-2 left-2 right-2">
              <div className="text-xs text-white font-semibold">{currentStadium?.name || club.stadium_name || 'Home Stadium'}</div>
              <div className="text-[11px] text-slate-200">Live TV stadium view • Capacity {(currentStadium?.capacity || club.stadium_capacity || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden border border-slate-700 mb-3">
            <div className="h-20 relative" style={{background:`linear-gradient(to bottom, ${currentStadium?.roof_color || '#334155'}, #0f172a)`}}>
              <div className="absolute inset-x-3 bottom-2 top-5 rounded border border-white/10" style={{background: currentStadium?.seat_color || '#475569'}}>
                <div className="absolute inset-x-4 bottom-2 top-4 rounded-sm" style={{background: currentStadium?.pitch_color || '#2f8f4e'}} />
              </div>
            </div>
          </div>
          <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white mb-2" onChange={(e)=>{ if(e.target.value) upgradeStadium(e.target.value); }} defaultValue="">
            <option value="">Upgrade / build stadium...</option>
            {stadiums.slice(0,50).map((s)=>(<option key={s.id} value={s.id}>{s.name} ({s.capacity.toLocaleString()}) - €{(s.cost/1e6).toFixed(0)}M</option>))}
          </select>
          <div className="text-[11px] text-slate-500">Building a stadium uses transfer budget (local career mode).</div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Building2 className="w-4 h-4" /> Build Custom Stadium</h3>
          <div className="space-y-2">
            <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={stadiumName} onChange={(e)=>setStadiumName(e.target.value)} placeholder="Stadium name" />
            <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={stadiumCapacity} onChange={(e)=>setStadiumCapacity(e.target.value)} type="number" placeholder="Capacity" />
            <div className="flex items-center gap-3 text-xs text-slate-300"><label>Seats</label><input type="color" value={stadiumSeatColor} onChange={(e)=>setStadiumSeatColor(e.target.value)} /><label>Pitch</label><input type="color" value={stadiumPitchColor} onChange={(e)=>setStadiumPitchColor(e.target.value)} /></div>
            <Button variant="primary" className="w-full py-2 text-xs" onClick={()=>buildCustomStadium(stadiumName || `${club.name} Arena`, parseInt(stadiumCapacity||'0',10), stadiumSeatColor, stadiumPitchColor)}>Build Custom Stadium</Button>
            <div className="text-[11px] text-slate-500">Cost = capacity × €3,000 (deducted from transfer budget).</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Newspaper className="w-4 h-4" /> News</h3>
          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {(news || []).slice(0, 8).map((n: any) => (
              <div key={n.id} className="border-b border-slate-800 pb-2 last:border-0">
                <div className="text-xs text-emerald-400 uppercase">{n.type}</div>
                <div className="text-sm text-slate-200 font-medium">{n.title}</div>
                <div className="text-xs text-slate-500 mt-1">{n.body}</div>
              </div>
            ))}
            {(!news || news.length === 0) && <div className="text-sm text-slate-500">No news yet.</div>}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><UserCog className="w-4 h-4" /> Manager / Coach Customization</h3>
          <div className="flex gap-4 items-start">
            <CoachAvatar coach={coach} size={84} />
            <div className="flex-1 space-y-2">
              <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={coachName} onChange={(e)=>setCoachName(e.target.value)} placeholder="Coach name" />
              <div className="flex flex-wrap gap-2 items-center text-xs text-slate-300">
                <label>Skin</label><input type="color" value={coachSkin} onChange={(e)=>setCoachSkin(e.target.value)} />
                <label>Hair</label><input type="color" value={coachHair} onChange={(e)=>setCoachHair(e.target.value)} />
                <label>Outfit</label><input type="color" value={coachOutfit} onChange={(e)=>setCoachOutfit(e.target.value)} />
                <select className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white" value={coachStyle} onChange={(e)=>setCoachStyle(e.target.value as any)}>
                  <option value="short">Short</option><option value="fade">Fade</option><option value="afro">Afro</option><option value="long">Long</option><option value="bald">Bald</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button variant="primary" className="py-2 text-xs" onClick={()=>setCoach({ name: coachName || 'Manager', age: coach?.age || 35, nationality: coach?.nationality || 'International', avatar_seed: coachName || 'coach', skin: coachSkin, hair: coachHair, hair_style: coachStyle, outfit: coachOutfit, beard: coach?.beard || 'stubble' })}>Save</Button>
                <Button variant="secondary" className="py-2 text-xs" onClick={()=>hireCoach(coachName || 'New Coach')}>Hire</Button>
                <Button variant="danger" className="py-2 text-xs" onClick={()=>fireCoach()}>Fire</Button>
              </div>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">Kits & Sponsors</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-300"><label>Primary kit</label><input type="color" value={kitPrimary} onChange={(e)=>setKitPrimary(e.target.value)} /><label>Secondary</label><input type="color" value={kitSecondary} onChange={(e)=>setKitSecondary(e.target.value)} /><Button size="sm" variant="secondary" className="text-xs" onClick={()=>setClubKit(kitPrimary, kitSecondary)}>Save Kit</Button></div>
            <div className="flex items-center gap-2 text-xs text-slate-400">Current sponsor: <span className="text-white">{(club as any).sponsor_name || 'None'}</span></div>
            <div className="grid grid-cols-2 gap-2">
              {SPONSORS.map(sp => (
                <button key={sp.id} onClick={()=>signSponsor(sp.id)} className="text-left p-2 rounded border border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-xs">
                  <div className="text-white">{sp.logo} {sp.name}</div>
                  <div className="text-emerald-400">+€{(sp.bonus/1e6).toFixed(1)}M</div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card padding="md">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> Squad ({clubPlayers.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
          {clubPlayers.slice(0, 12).map((p) => (
            <div key={p.id} className="flex items-center justify-between px-3 py-2 rounded bg-slate-800/50 border border-slate-700/50">
              <div className="flex items-center gap-3">
                <PlayerAvatar player={p} size={28} kitColor={club.kit_primary} />
                <div>
                  <div className="text-sm font-medium text-slate-200">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.primary_position} • {p.age} • Morale {p.morale}</div>
                </div>
              </div>
              <div className="text-xs font-mono text-emerald-400">{p.current_ability}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
