const K = '#111';
const S = { stroke: K, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

const arts = {
  cpu: (c) => (
    <g>
      {[30, 42, 54, 66, 78, 90].map((x) => (
        <g key={x}>
          <line x1={x} y1="14" x2={x} y2="26" {...S} />
          <line x1={x} y1="94" x2={x} y2="106" {...S} />
          <line x1="14" y1={x} x2="26" y2={x} {...S} />
          <line x1="94" y1={x} x2="106" y2={x} {...S} />
        </g>
      ))}
      <rect x="24" y="24" width="72" height="72" rx="8" fill={c.a || '#344AC4'} {...S} />
      <rect x="38" y="38" width="44" height="44" rx="4" fill={c.b || '#C6FF3D'} {...S} />
      <text x="60" y="66" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="14" fill={K}>CPU</text>
    </g>
  ),
  ram: (c) => (
    <g>
      <rect x="8" y="40" width="104" height="40" rx="4" fill={c.a || '#2BB673'} {...S} />
      {[16, 38, 60, 82].map((x) => (
        <rect key={x} x={x} y="48" width="18" height="18" rx="2" fill={K} />
      ))}
      <path d="M8 80h104v8H8z" fill={c.b || '#FFD23F'} {...S} />
      <line x1="58" y1="80" x2="58" y2="88" stroke={c.a || '#2BB673'} strokeWidth="5" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={14 + i * 8} y1="82" x2={14 + i * 8} y2="86" stroke={K} strokeWidth="2" />
      ))}
    </g>
  ),
  resistor: (c) => (
    <g>
      <line x1="6" y1="60" x2="30" y2="60" {...S} strokeWidth="4" stroke="#888" />
      <line x1="90" y1="60" x2="114" y2="60" {...S} strokeWidth="4" stroke="#888" />
      <path d="M28 46c0-6 4-8 10-8h44c6 0 10 2 10 8v28c0 6-4 8-10 8H38c-6 0-10-2-10-8z" fill={c.a || '#F3D9A4'} {...S} />
      <rect x="40" y="38" width="7" height="44" fill="#E74132" />
      <rect x="53" y="38" width="7" height="44" fill="#F500A5" />
      <rect x="66" y="38" width="7" height="44" fill={K} />
      <rect x="78" y="38" width="5" height="44" fill="#C9A227" />
      <path d="M28 46c0-6 4-8 10-8h44c6 0 10 2 10 8v28c0 6-4 8-10 8H38c-6 0-10-2-10-8z" fill="none" {...S} />
    </g>
  ),
  led: (c) => (
    <g>
      <line x1="50" y1="84" x2="50" y2="114" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="84" x2="70" y2="104" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <path d="M34 84V46a26 26 0 0 1 52 0v38z" fill={c.a || '#F500A5'} {...S} />
      <rect x="28" y="78" width="64" height="10" rx="3" fill={c.a || '#F500A5'} {...S} />
      <path d="M46 44a14 14 0 0 1 10-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
    </g>
  ),
  battery: (c) => (
    <g>
      <rect x="50" y="10" width="20" height="10" rx="2" fill="#bbb" {...S} />
      <rect x="32" y="18" width="56" height="94" rx="8" fill={c.a || '#111'} {...S} />
      <rect x="32" y="18" width="56" height="34" rx="8" fill={c.b || '#C6FF3D'} {...S} />
      <text x="60" y="42" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="20" fill={K}>+</text>
      <text x="60" y="92" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="13" fill="#fff">9V</text>
    </g>
  ),
  capacitor: (c) => (
    <g>
      <line x1="50" y1="92" x2="50" y2="114" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <line x1="70" y1="92" x2="70" y2="110" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <rect x="32" y="16" width="56" height="78" rx="12" fill={c.a || '#344AC4'} {...S} />
      <rect x="72" y="16" width="16" height="78" fill={c.b || '#8FA0F0'} />
      <rect x="32" y="16" width="56" height="78" rx="12" fill="none" {...S} />
      <path d="M32 30h56" {...S} />
      <text x="80" y="62" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="14" fill={K}>−</text>
    </g>
  ),
  transistor: (c) => (
    <g>
      {[44, 60, 76].map((x) => (
        <line key={x} x1={x} y1="76" x2={x} y2="112" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M30 78V44a30 30 0 0 1 60 0v34z" fill={c.a || '#111'} {...S} />
      <text x="60" y="60" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700" fill={c.b || '#C6FF3D'}>NPN</text>
    </g>
  ),
  diode: (c) => (
    <g>
      <line x1="6" y1="60" x2="114" y2="60" stroke="#888" strokeWidth="4" strokeLinecap="round" />
      <rect x="30" y="44" width="60" height="32" rx="8" fill={c.a || '#E74132'} {...S} />
      <rect x="72" y="44" width="10" height="32" fill="#eee" />
      <rect x="30" y="44" width="60" height="32" rx="8" fill="none" {...S} />
    </g>
  ),
  tube: (c) => (
    <g>
      <path d="M36 96V40a24 24 0 0 1 48 0v56z" fill={c.a || '#CFE8FF'} opacity=".8" {...S} />
      <rect x="32" y="94" width="56" height="16" rx="3" fill="#111" {...S} />
      <path d="M48 90V56h24v34" fill="none" stroke="#777" strokeWidth="3" />
      <path d="M50 72h20" stroke="#FF8A3D" strokeWidth="4" />
      <circle cx="60" cy="72" r="8" fill="#FFB020" opacity=".5" />
    </g>
  ),
  relay: (c) => (
    <g>
      <rect x="20" y="24" width="80" height="72" rx="8" fill={c.a || '#344AC4'} {...S} />
      <text x="60" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700" fill="#fff">RELAY</text>
      <text x="60" y="76" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#fff">5V DC</text>
      {[34, 52, 70, 88].map((x) => (
        <line key={x} x1={x} y1="96" x2={x} y2="110" stroke="#777" strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  ),
  switch: (c) => (
    <g>
      <rect x="16" y="50" width="88" height="44" rx="10" fill={c.a || '#111'} {...S} />
      <rect x="28" y="60" width="64" height="24" rx="12" fill="#333" />
      <circle cx="78" cy="72" r="14" fill={c.b || '#C6FF3D'} {...S} />
      <text x="36" y="42" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700" fill={K}>OFF</text>
      <text x="70" y="42" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700" fill={K}>ON</text>
    </g>
  ),
  ic: (c) => (
    <g>
      {[30, 46, 62, 78].map((x) => (
        <g key={x}>
          <rect x={x} y="22" width="8" height="12" fill="#aaa" {...S} strokeWidth="2" />
          <rect x={x} y="86" width="8" height="12" fill="#aaa" {...S} strokeWidth="2" />
        </g>
      ))}
      <rect x="20" y="32" width="80" height="56" rx="6" fill={c.a || '#111'} {...S} />
      <circle cx="32" cy="44" r="4" fill="#555" />
      <text x="60" y="66" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={c.b || '#C6FF3D'}>555</text>
    </g>
  ),
  hdd: (c) => (
    <g>
      <rect x="18" y="12" width="84" height="96" rx="8" fill={c.a || '#C9CCD6'} {...S} />
      <circle cx="60" cy="54" r="32" fill="#E8EAF0" {...S} />
      <circle cx="60" cy="54" r="6" fill="#999" {...S} />
      <path d="M92 96L66 58" stroke={K} strokeWidth="6" strokeLinecap="round" />
      <circle cx="92" cy="96" r="6" fill={c.b || '#E74132'} {...S} />
    </g>
  ),
  ssd: (c) => (
    <g>
      <rect x="6" y="42" width="108" height="36" rx="4" fill={c.a || '#111'} {...S} />
      <rect x="18" y="50" width="26" height="20" rx="2" fill="#333" stroke="#555" />
      <rect x="50" y="50" width="26" height="20" rx="2" fill="#333" stroke="#555" />
      <rect x="82" y="50" width="16" height="20" rx="2" fill={c.b || '#C6FF3D'} />
      <circle cx="108" cy="60" r="4" fill="#F0EDE4" {...S} strokeWidth="2" />
      <text x="31" y="38" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700" fill={K}>M.2 NVMe</text>
    </g>
  ),
  gpu: (c) => (
    <g>
      <rect x="6" y="28" width="108" height="56" rx="8" fill={c.a || '#333'} {...S} />
      <circle cx="38" cy="56" r="20" fill="#111" {...S} />
      <circle cx="82" cy="56" r="20" fill="#111" {...S} />
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <g key={r}>
          <path d={`M38 56 L${38 + 16 * Math.cos((r * Math.PI) / 180)} ${56 + 16 * Math.sin((r * Math.PI) / 180)}`} stroke={c.b || '#F500A5'} strokeWidth="4" strokeLinecap="round" />
          <path d={`M82 56 L${82 + 16 * Math.cos((r * Math.PI) / 180)} ${56 + 16 * Math.sin((r * Math.PI) / 180)}`} stroke={c.b || '#F500A5'} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M20 84h60v10H20z" fill="#C9A227" {...S} />
    </g>
  ),
  psu: (c) => (
    <g>
      <rect x="10" y="22" width="100" height="76" rx="6" fill={c.a || '#222'} {...S} />
      <circle cx="60" cy="60" r="28" fill="#111" stroke="#555" strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="60" cy="60" r={6 + i * 6} fill="none" stroke="#555" strokeWidth="2" />
      ))}
      <rect x="84" y="28" width="20" height="10" rx="2" fill={c.b || '#C6FF3D'} />
      <text x="20" y="92" fontFamily="JetBrains Mono" fontSize="9" fill="#fff">650W</text>
    </g>
  ),
  fan: (c) => (
    <g>
      <rect x="14" y="14" width="92" height="92" rx="12" fill={c.a || '#222'} {...S} />
      <circle cx="60" cy="60" r="38" fill="#111" />
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} transform={`rotate(${r} 60 60)`} d="M60 60c4-18 18-26 28-20-4 12-16 18-28 20z" fill={c.b || '#7FD8FF'} />
      ))}
      <circle cx="60" cy="60" r="9" fill="#444" {...S} />
    </g>
  ),
  bulb: (c) => (
    <g>
      <path d="M40 80c-12-9-18-20-18-32a38 38 0 0 1 76 0c0 12-6 23-18 32z" fill={c.a || '#FFE066'} {...S} />
      <rect x="42" y="80" width="36" height="22" rx="3" fill="#bbb" {...S} />
      <path d="M44 88h32M44 95h32" stroke={K} strokeWidth="2" />
      <path d="M50 64l5-14 5 10 5-10 5 14" fill="none" stroke="#C47F00" strokeWidth="3" />
    </g>
  ),
  motherboard: (c) => (
    <g>
      <rect x="8" y="8" width="104" height="104" rx="6" fill={c.a || '#1E6B52'} {...S} />
      <path d="M20 96h30v-20h20M96 20v30H80M20 20h20v20" stroke={c.b || '#C6FF3D'} strokeWidth="2.5" fill="none" />
      <rect x="40" y="26" width="32" height="32" rx="3" fill="#C9CCD6" {...S} />
      <rect x="48" y="34" width="16" height="16" fill="#888" />
      <rect x="82" y="22" width="7" height="44" rx="1" fill={K} />
      <rect x="93" y="22" width="7" height="44" rx="1" fill={K} />
      <rect x="22" y="72" width="66" height="8" rx="1" fill={K} />
      <rect x="22" y="88" width="50" height="6" rx="1" fill="#333" />
      <circle cx="96" cy="94" r="7" fill="#ddd" {...S} strokeWidth="2" />
    </g>
  ),
  tower: (c) => (
    <g>
      <rect x="28" y="8" width="64" height="104" rx="6" fill={c.a || '#111'} {...S} />
      <rect x="36" y="18" width="48" height="60" rx="3" fill="#1c1c1c" stroke={c.b || '#F500A5'} strokeWidth="3" />
      <circle cx="60" cy="38" r="11" fill="none" stroke={c.b || '#F500A5'} strokeWidth="3" />
      <circle cx="60" cy="62" r="9" fill="none" stroke={c.b || '#F500A5'} strokeWidth="3" />
      <circle cx="60" cy="96" r="5" fill={c.b || '#F500A5'} />
    </g>
  ),
  breadboard: (c) => (
    <g>
      <rect x="6" y="22" width="108" height="76" rx="6" fill={c.a || '#F4F4F0'} {...S} />
      <line x1="6" y1="60" x2="114" y2="60" stroke="#ccc" strokeWidth="4" />
      {Array.from({ length: 10 }).map((_, i) =>
        [30, 40, 50, 70, 80, 90].map((y) => <rect key={`${i}-${y}`} x={14 + i * 10} y={y - 2} width="4" height="4" fill="#555" />)
      )}
      <line x1="10" y1="27" x2="110" y2="27" stroke="#E74132" strokeWidth="2" />
      <line x1="10" y1="93" x2="110" y2="93" stroke="#344AC4" strokeWidth="2" />
    </g>
  ),
  speaker: (c) => (
    <g>
      <rect x="22" y="10" width="76" height="100" rx="10" fill={c.a || '#111'} {...S} />
      <circle cx="60" cy="72" r="24" fill="#333" stroke={c.b || '#C6FF3D'} strokeWidth="3" />
      <circle cx="60" cy="72" r="8" fill={c.b || '#C6FF3D'} />
      <circle cx="60" cy="32" r="10" fill="#333" stroke={c.b || '#C6FF3D'} strokeWidth="3" />
    </g>
  ),
};

export const partNames = Object.keys(arts);

export default function PartArt({ part, size = 120, colors = {}, className = '', title }) {
  const draw = arts[part] || arts.ic;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {draw(colors)}
    </svg>
  );
}
