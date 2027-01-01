import { getCharacter } from '../data/characters.js';

const K = '#111';
const S = { stroke: K, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' };

function Face({ x = 60, y = 62, spread = 12, mood = 'happy', light = false }) {
  const eye = light ? '#F0EDE4' : K;
  return (
    <g>
      <circle cx={x - spread} cy={y} r="7" fill="#fff" {...S} strokeWidth="2.5" />
      <circle cx={x + spread} cy={y} r="7" fill="#fff" {...S} strokeWidth="2.5" />
      <circle cx={x - spread + 1.5} cy={y + 1} r="3.2" fill={K} />
      <circle cx={x + spread + 1.5} cy={y + 1} r="3.2" fill={K} />
      {mood === 'happy' && <path d={`M${x - 8} ${y + 13}q8 8 16 0`} fill="none" stroke={eye} strokeWidth="3.5" strokeLinecap="round" />}
      {mood === 'grin' && <path d={`M${x - 10} ${y + 11}h20a10 10 0 0 1-20 0z`} fill={K} stroke={K} strokeWidth="2" strokeLinejoin="round" />}
      {mood === 'o' && <ellipse cx={x} cy={y + 15} rx="4" ry="5" fill={K} />}
      <circle cx={x - spread - 8} cy={y + 10} r="4" fill="#FF7BAC" opacity=".6" />
      <circle cx={x + spread + 8} cy={y + 10} r="4" fill="#FF7BAC" opacity=".6" />
    </g>
  );
}

const bodies = {
  volt: (c) => (
    <g>
      <path d="M70 6 24 66h30l-12 48 54-66H64z" fill={c} {...S} />
      <Face x={58} y={58} spread={9} mood="grin" />
    </g>
  ),
  ohmie: (c) => (
    <g>
      <line x1="4" y1="64" x2="20" y2="64" stroke="#888" strokeWidth="5" strokeLinecap="round" />
      <line x1="100" y1="64" x2="116" y2="64" stroke="#888" strokeWidth="5" strokeLinecap="round" />
      <rect x="18" y="32" width="84" height="64" rx="24" fill={c} {...S} />
      <rect x="30" y="32" width="8" height="64" fill="#FFD23F" />
      <rect x="84" y="32" width="8" height="64" fill={K} />
      <rect x="18" y="32" width="84" height="64" rx="24" fill="none" {...S} />
      <Face x={61} y={58} spread={13} />
      <path d="M44 30l8-8M76 30l-8-8" stroke={K} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  lumi: (c) => (
    <g>
      <line x1="48" y1="96" x2="48" y2="116" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <line x1="72" y1="96" x2="72" y2="110" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <path d="M26 94V50a34 34 0 0 1 68 0v44z" fill={c} {...S} />
      <rect x="20" y="88" width="80" height="10" rx="4" fill={c} {...S} />
      <path d="M40 34a20 20 0 0 1 14-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".7" />
      <Face x={60} y={60} spread={13} />
      <path d="M12 30l-8-6M108 30l8-6M60 4V-4" stroke={c} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  chip: (c) => (
    <g>
      {[34, 50, 66, 82].map((p) => (
        <g key={p}>
          <line x1={p + 2} y1="10" x2={p + 2} y2="22" {...S} />
          <line x1={p + 2} y1="98" x2={p + 2} y2="110" {...S} />
          <line x1="10" y1={p + 2} x2="22" y2={p + 2} {...S} />
          <line x1="98" y1={p + 2} x2="110" y2={p + 2} {...S} />
        </g>
      ))}
      <rect x="20" y="20" width="80" height="80" rx="10" fill={c} {...S} />
      <Face x={60} y={56} spread={14} light mood="happy" />
      <path d="M46 84h28" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  bitsy: (c) => (
    <g>
      <line x1="60" y1="20" x2="60" y2="8" {...S} />
      <text x="60" y="10" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="14" fill="#C6FF3D" stroke={K} strokeWidth=".5">1</text>
      <rect x="26" y="22" width="68" height="58" rx="14" fill={c} {...S} />
      <rect x="34" y="34" width="52" height="34" rx="8" fill="#C6FF3D" {...S} strokeWidth="2.5" />
      <Face x={60} y={48} spread={11} />
      <rect x="36" y="80" width="48" height="26" rx="6" fill={c} {...S} />
      <path d="M26 60H14M94 60h12M46 106v8M74 106v8" {...S} />
    </g>
  ),
  whirl: (c) => (
    <g>
      <rect x="12" y="12" width="96" height="96" rx="18" fill="#222" {...S} />
      <circle cx="60" cy="60" r="40" fill={c} {...S} />
      {[0, 90, 180, 270].map((r) => (
        <path key={r} transform={`rotate(${r} 60 60)`} d="M60 60c2-16 14-24 24-20-3 10-12 17-24 20z" fill="#fff" opacity=".45" />
      ))}
      <Face x={60} y={58} spread={12} mood="o" />
    </g>
  ),
  cappy: (c) => (
    <g>
      <line x1="48" y1="100" x2="48" y2="116" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <line x1="72" y1="100" x2="72" y2="112" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <rect x="26" y="12" width="68" height="90" rx="16" fill={c} {...S} />
      <rect x="78" y="12" width="16" height="90" fill="#fff" opacity=".35" />
      <path d="M26 28h68" {...S} />
      <rect x="26" y="12" width="68" height="90" rx="16" fill="none" {...S} />
      <Face x={56} y={62} spread={12} mood="grin" />
    </g>
  ),
  rammy: (c) => (
    <g>
      <rect x="6" y="34" width="108" height="56" rx="8" fill={c} {...S} />
      <rect x="14" y="42" width="16" height="14" rx="2" fill={K} />
      <rect x="90" y="42" width="16" height="14" rx="2" fill={K} />
      <path d="M6 90h108v12H6z" fill="#FFD23F" {...S} />
      <line x1="58" y1="90" x2="58" y2="102" stroke={c} strokeWidth="6" />
      <Face x={60} y={60} spread={13} mood="o" />
      <path d="M40 30q4-10 8 0M72 30q4-10 8 0" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
};

export default function Character({ id = 'volt', size = 120, color, className = '' }) {
  const ch = getCharacter(id);
  const draw = bodies[ch.id] || bodies.volt;
  return (
    <svg viewBox="-6 -10 132 132" width={size} height={size} className={className} role="img" aria-label={`${ch.name}, ${ch.role}`}>
      {draw(color || ch.color)}
    </svg>
  );
}

export function Avatar({ profile, size = 44 }) {
  const id = profile?.avatar || 'volt';
  const bg = profile?.color || '#C6FF3D';
  return (
    <span className="avatar" style={{ width: size, height: size, background: bg }}>
      <Character id={id} size={size * 0.9} />
    </span>
  );
}
