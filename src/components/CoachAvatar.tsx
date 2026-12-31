'use client';

import { CoachProfile } from '@/types/game';

export function CoachAvatar({ coach, size=72 }: { coach: CoachProfile | null; size?: number }) {
  const c = coach || { name:'Coach', age:35, nationality:'', avatar_seed:'coach', skin:'#c68642', hair:'#2b1f14', hair_style:'short', outfit:'#0f766e', beard:'stubble' } as CoachProfile;
  return (
    <div style={{width:size,height:size}} className="rounded-full overflow-hidden border border-slate-600 bg-slate-800 flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <rect width="100" height="100" fill="#1e293b"/>
        <circle cx="50" cy="44" r="20" fill={c.skin} />
        {c.hair_style !== 'bald' && <path d="M30 40 Q50 18 70 40 L70 46 L30 46 Z" fill={c.hair} />}
        {c.hair_style === 'long' && <rect x="30" y="40" width="40" height="18" fill={c.hair} opacity="0.9" />}
        <circle cx="43" cy="44" r="2.5" fill="#111827" />
        <circle cx="57" cy="44" r="2.5" fill="#111827" />
        <path d="M44 56 Q50 60 56 56" stroke="#7c2d12" strokeWidth="2" fill="none" />
        {(c.beard==='beard' || c.beard==='stubble') && <path d="M36 56 Q50 72 64 56 Q60 66 50 68 Q40 66 36 56 Z" fill={c.hair} opacity={c.beard==='stubble'?0.35:0.8} />}
        <path d="M20 100 L35 70 L50 78 L65 70 L80 100 Z" fill={c.outfit} />
        <text x="50" y="95" fontSize="7" fill="white" textAnchor="middle">{(c.name||'Coach').slice(0,12)}</text>
      </svg>
    </div>
  );
}
