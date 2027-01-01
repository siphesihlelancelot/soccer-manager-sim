'use client';
import { CoachProfile } from '@/types/game';

export function CoachAvatar({ coach, size=72 }: { coach: CoachProfile | null; size?: number }) {
  const name = coach?.name || 'Coach';
  const seed = encodeURIComponent(coach?.avatar_seed || name);
  const src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&radius=50&backgroundColor=fde68a,c7d2fe,bae6fd`;
  return (
    <div style={{width:size,height:size, borderColor: coach?.outfit || '#334155'}} className="rounded-full overflow-hidden border-2 bg-slate-800 flex-shrink-0">
      <img src={src} alt={name} className="w-full h-full object-cover" loading="lazy" />
    </div>
  );
}
