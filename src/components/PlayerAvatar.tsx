/**
 * PlayerAvatar - Deterministic procedural SVG portrait
 */

import { Player } from '@/types/game';

interface PlayerAvatarProps {
  player: Player;
  size?: number;
  kitColor?: string;
}

const SKIN_TONES = ['#e0ac69', '#c68642', '#967856', '#7b5b3a', '#5a3e2b', '#3a2a1a', '#f3d9b2', '#d9b08c'];
const HAIR_COLORS = ['#1a1a1a', '#2b1f14', '#4a3728', '#6b4a2e', '#8d6e4f', '#b8860b', '#d2691e', '#a0522d', '#c0c0c0', '#666666'];
const FACIAL_HAIR = ['none', 'beard', 'mustache', 'goatee', 'stubble'];
const EYE_COLORS = ['#2a3a4a', '#4a6741', '#4a4a8a', '#8a4a4a', '#6a4a8a', '#4a8a8a'];
const HAIR_STYLES = ['short', 'fade', 'afro', 'braids', 'long', 'bald'];

function hashSeed(seed: string): number { let hash = 0; for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0; return Math.abs(hash); }
function seededRandom(seed: number, index: number): number { const x = Math.sin(seed + index * 0.7) * 10000; return x - Math.floor(x); }

export function PlayerAvatar({ player, size = 48, kitColor }: PlayerAvatarProps): JSX.Element {
  const seed = hashSeed(player.avatar_seed || `${player.id}-${player.name}`);
  const r = (i: number) => seededRandom(seed, i);
  const skin = SKIN_TONES[Math.floor(r(0) * SKIN_TONES.length)];
  const hairColor = HAIR_COLORS[Math.floor(r(1) * HAIR_COLORS.length)];
  const hairStyle = HAIR_STYLES[Math.floor(r(2) * HAIR_STYLES.length)];
  const facialHair = FACIAL_HAIR[Math.floor(r(3) * FACIAL_HAIR.length)];
  const eyeColor = EYE_COLORS[Math.floor(r(4) * EYE_COLORS.length)];
  const kit = kitColor || '#10b981';
  const cx = 50; const cy = 52; const headR = 24; const neckH = 10; const shoulderW = 70;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="rounded-full overflow-hidden border border-slate-700 bg-slate-800 flex-shrink-0">
      <rect width="100" height="100" fill="#1e293b" />
      <rect x={cx - 8} y={cy + headR - 4} width={16} height={neckH} fill={adjustColor(skin, -10)} />
      <path d={`M${cx - shoulderW / 2} ${cy + headR + neckH - 2} L${cx - shoulderW * 0.4} 100 L${cx + shoulderW * 0.4} 100 L${cx + shoulderW / 2} ${cy + headR + neckH - 2} Z`} fill={kit} />
      <path d={`M${cx - 12} ${cy + headR + neckH - 2} L${cx} ${cy + headR + neckH + 6} L${cx + 12} ${cy + headR + neckH - 2} Z`} fill={adjustColor(kit, -25)} />
      <circle cx={cx} cy={cy} r={headR} fill={skin} />
      {hairStyle !== 'bald' && (
        <g fill={hairColor}>
          {hairStyle === 'short' && <path d={`M${cx - headR} ${cy - 2} Q${cx} ${cy - headR * 1.3} ${cx + headR} ${cy - 2} L${cx + headR} ${cy + headR * 0.55} L${cx - headR} ${cy + headR * 0.55} Z`} />}
          {hairStyle === 'fade' && <path d={`M${cx - headR * 0.82} ${cy - 4} Q${cx} ${cy - headR * 1.35} ${cx + headR * 0.82} ${cy - 4} L${cx + headR * 0.82} ${cy + headR * 0.35} L${cx - headR * 0.82} ${cy + headR * 0.35} Z`} />}
          {hairStyle === 'afro' && <circle cx={cx} cy={cy - 4} r={headR * 0.95} fill={hairColor} />}
          {hairStyle === 'braids' && <path d={`M${cx - headR * 0.7} ${cy - 2} Q${cx} ${cy - headR * 1.2} ${cx + headR * 0.7} ${cy - 2} L${cx + headR * 0.7} ${cy + headR * 0.75} L${cx - headR * 0.7} ${cy + headR * 0.75} Z`} />}
          {hairStyle === 'long' && <path d={`M${cx - headR * 0.85} ${cy - 2} Q${cx} ${cy - headR * 1.1} ${cx + headR * 0.85} ${cy - 2} L${cx + headR * 0.9} ${cy + headR * 1.2} L${cx - headR * 0.9} ${cy + headR * 1.2} Z`} />}
        </g>
      )}
      {facialHair === 'beard' && <path d={`M${cx - 10} ${cy + 8} Q${cx} ${cy + 22} ${cx + 10} ${cy + 8} Z`} fill={hairColor} opacity={0.85} />}
      {facialHair === 'mustache' && <path d={`M${cx - 9} ${cy + 8} Q${cx} ${cy + 13} ${cx + 9} ${cy + 8} Z`} fill={hairColor} opacity={0.9} />}
      {facialHair === 'goatee' && <path d={`M${cx - 4} ${cy + 10} L${cx - 4} ${cy + 18} L${cx} ${cy + 22} L${cx + 4} ${cy + 18} L${cx + 4} ${cy + 10} Z`} fill={hairColor} opacity={0.9} />}
      <circle cx={cx - 7} cy={cy - 3} r={2.6} fill={eyeColor} />
      <circle cx={cx + 7} cy={cy - 3} r={2.6} fill={eyeColor} />
      <path d={`M${cx - 12} ${cy - 10} Q${cx - 7} ${cy - 13} ${cx - 2} ${cy - 10}`} stroke="#3a2a1a" strokeWidth="1.5" fill="none" />
      <path d={`M${cx + 2} ${cy - 10} Q${cx + 7} ${cy - 13} ${cx + 12} ${cy - 10}`} stroke="#3a2a1a" strokeWidth="1.5" fill="none" />
      <path d={`M${cx - 3} ${cy + 10} Q${cx} ${cy + 14} ${cx + 3} ${cy + 10}`} stroke="#5a2a2a" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function adjustColor(color: string, amount: number): string {
  if (!color.startsWith('#')) return color;
  const hex = color.replace('#', '');
  const num = parseInt(hex, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xFF) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xFF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xFF) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}
