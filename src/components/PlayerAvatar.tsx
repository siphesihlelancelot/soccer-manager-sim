import { Player } from '@/types/game';

export function PlayerAvatar({ player, size = 48, kitColor }: { player: Player; size?: number; kitColor?: string }) {
  const seed = encodeURIComponent(player.avatar_seed || `${player.id}-${player.name}`);
  const src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&radius=50&backgroundColor=c7d2fe,bfd7ff,bae6fd,bbf7d0,fde68a`;
  return (
    <div style={{ width: size, height: size, borderColor: kitColor || '#334155' }} className="rounded-full overflow-hidden border-2 bg-slate-800 flex-shrink-0">
      <img src={src} alt={player.name} className="w-full h-full object-cover" loading="lazy" />
    </div>
  );
}
