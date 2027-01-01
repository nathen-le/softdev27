const K = '#111';

function shapePath(shape) {
  switch (shape) {
    case 'hex':
      return 'M50 4 90 27v46L50 96 10 73V27z';
    case 'square':
      return 'M18 8h64a10 10 0 0 1 10 10v64a10 10 0 0 1-10 10H18A10 10 0 0 1 8 82V18A10 10 0 0 1 18 8z';
    case 'star': {
      const pts = [];
      for (let i = 0; i < 16; i += 1) {
        const r = i % 2 ? 36 : 46;
        const a = (Math.PI * 2 * i) / 16 - Math.PI / 2;
        pts.push(`${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`);
      }
      return `M${pts.join('L')}z`;
    }
    case 'burst': {
      const pts = [];
      for (let i = 0; i < 24; i += 1) {
        const r = i % 2 ? 40 : 47;
        const a = (Math.PI * 2 * i) / 24;
        pts.push(`${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`);
      }
      return `M${pts.join('L')}z`;
    }
    default:
      return 'M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92z';
  }
}

function Icon({ name, color }) {
  const s = { stroke: color, strokeWidth: 5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'bolt':
      return <path d="M56 22 36 54h14l-6 24 20-32H50z" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />;
    case 'atom':
      return (
        <g {...s} strokeWidth="4">
          <ellipse cx="50" cy="50" rx="26" ry="10" />
          <ellipse cx="50" cy="50" rx="26" ry="10" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="26" ry="10" transform="rotate(-60 50 50)" />
          <circle cx="50" cy="50" r="4" fill={color} />
        </g>
      );
    case 'led':
      return (
        <g {...s}>
          <path d="M38 62V42a12 12 0 0 1 24 0v20z" />
          <path d="M34 62h32M44 62v14M56 62v10" />
        </g>
      );
    case 'loop':
      return (
        <g {...s}>
          <rect x="26" y="30" width="48" height="40" rx="6" />
          <path d="M44 30v-6M56 30v-6M44 24h12" />
          <circle cx="50" cy="70" r="6" fill={color} />
        </g>
      );
    case 'binary':
      return (
        <text x="50" y="60" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="26" fill={color}>
          101
        </text>
      );
    case 'chip':
      return (
        <g {...s} strokeWidth="4">
          <rect x="32" y="32" width="36" height="36" rx="4" />
          <path d="M40 24v8M50 24v8M60 24v8M40 68v8M50 68v8M60 68v8M24 40h8M24 50h8M24 60h8M68 40h8M68 50h8M68 60h8" />
        </g>
      );
    case 'rocket':
      return (
        <g {...s} strokeWidth="4">
          <path d="M50 20c12 10 14 28 8 44H42c-6-16-4-34 8-44z" />
          <circle cx="50" cy="40" r="5" />
          <path d="M42 64l-8 10M58 64l8 10M46 70l4 10 4-10" />
        </g>
      );
    case 'omega':
      return (
        <text x="50" y="66" textAnchor="middle" fontFamily="Bricolage Grotesque, serif" fontWeight="800" fontSize="44" fill={color}>
          Ω
        </text>
      );
    case 'tower':
      return (
        <g {...s} strokeWidth="4">
          <rect x="34" y="22" width="32" height="56" rx="4" />
          <circle cx="50" cy="40" r="7" />
          <circle cx="50" cy="66" r="3" fill={color} />
        </g>
      );
    case 'brain':
      return (
        <g {...s} strokeWidth="4">
          <path d="M50 28c-6-6-20-4-20 8-8 2-8 16 0 18-2 10 10 16 20 10 10 6 22 0 20-10 8-2 8-16 0-18 0-12-14-14-20-8z" />
          <path d="M50 28v36M40 44h-4M60 44h4" />
        </g>
      );
    case 'flag':
      return (
        <g {...s} strokeWidth="4">
          <path d="M34 80V22" />
          <path d="M34 24h32l-8 10 8 10H34" fill={color} />
        </g>
      );
    case 'magnifier':
      return (
        <g {...s}>
          <circle cx="44" cy="44" r="16" />
          <path d="M56 56l16 16" />
        </g>
      );
    case 'flame':
      return <path d="M50 20c4 14 20 20 18 38a18 18 0 0 1-36 0c0-10 6-14 8-22 4 6 4 10 8 12 2-10 0-18 2-28z" fill={color} />;
    case 'bulb':
      return (
        <g {...s} strokeWidth="4">
          <path d="M40 62c-6-5-10-10-10-18a20 20 0 0 1 40 0c0 8-4 13-10 18z" />
          <path d="M42 70h16M44 78h12" />
        </g>
      );
    case 'gate':
      return (
        <g {...s} strokeWidth="4">
          <path d="M34 30h14a20 20 0 0 1 0 40H34z" />
          <path d="M22 40h12M22 60h12M68 50h12" />
        </g>
      );
    case 'wave':
      return <path d="M20 50c6-20 12-20 18 0s12 20 18 0 12-20 18 0 6 12 8 0" {...s} />;
    case 'museum':
      return (
        <g {...s} strokeWidth="4">
          <path d="M24 40 50 24l26 16zM28 76h44M32 44v28M44 44v28M56 44v28M68 44v28" />
        </g>
      );
    case 'people':
      return (
        <g {...s} strokeWidth="4">
          <circle cx="38" cy="40" r="9" />
          <circle cx="62" cy="40" r="9" />
          <path d="M24 74c2-12 26-12 28 0M48 74c2-12 26-12 28 0" />
        </g>
      );
    default:
      return <circle cx="50" cy="50" r="12" fill={color} />;
  }
}

function inkFor(bg) {
  const c = bg.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? K : '#F0EDE4';
}

export default function Sticker({ badge, size = 96, locked = false, tilt = 0, showName = false }) {
  const d = shapePath(badge.shape);
  return (
    <figure className={`sticker ${locked ? 'locked' : ''}`} style={{ width: size, transform: `rotate(${tilt}deg)` }} title={`${badge.name} — ${badge.desc}`}>
      <svg viewBox="-6 -6 112 112" width={size} height={size} aria-label={`${badge.name}${locked ? ' (locked)' : ''}`} role="img">
        {locked ? (
          <path d={d} fill="rgba(17,17,17,.04)" stroke="#999" strokeWidth="2.5" strokeDasharray="6 5" />
        ) : (
          <>
            <path d={d} fill="#fff" stroke="#fff" strokeWidth="12" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 3px 3px rgba(0,0,0,.18))' }} />
            <path d={d} fill={badge.color} stroke={K} strokeWidth="3" strokeLinejoin="round" />
            <Icon name={badge.icon} color={inkFor(badge.color)} />
          </>
        )}
        {locked && <path d="M42 50v-6a8 8 0 0 1 16 0v6M38 50h24v18H38z" fill="none" stroke="#999" strokeWidth="3" strokeLinejoin="round" />}
      </svg>
      {showName && <figcaption>{badge.name}</figcaption>}
    </figure>
  );
}
