import { useEffect, useMemo, useState } from 'react';
import { PARTS, simulate } from './engine.js';

const CELL = 72;
const INK = '#111';

export function TileArt({ type, rot = 0, on, info = {}, live = false, size = CELL, preview = false }) {
  const wireColor = live ? '#C6FF3D' : '#E9C46A';
  const w = (d, k) => (
    <g key={k}>
      <path d={d} stroke={INK} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d={d} stroke={wireColor} strokeWidth="5" strokeLinecap="round" fill="none" className={live ? 'live-wire' : ''} />
    </g>
  );
  const lead = (d) => w(d, d);
  let body = null;
  switch (type) {
    case 'wire':
      body = w('M36 0V72');
      break;
    case 'corner':
      body = w('M36 0V36H72');
      break;
    case 'tee':
      body = (
        <>
          {w('M36 0V72', 'a')}
          {w('M36 36H72', 'b')}
        </>
      );
      break;
    case 'cross':
      body = (
        <>
          {w('M36 0V72', 'a')}
          {w('M0 36H72', 'b')}
        </>
      );
      break;
    case 'battery':
      body = (
        <>
          {lead('M36 0V16')}
          {lead('M36 56V72')}
          <rect x="20" y="14" width="32" height="44" rx="5" fill={info.short ? '#E74132' : INK} stroke={INK} strokeWidth="2" />
          <rect x="20" y="14" width="32" height="14" rx="5" fill="#C6FF3D" stroke={INK} strokeWidth="2" />
          <text x="36" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} transform={`rotate(${-rot * 90} 36 21)`}>+</text>
          <text x="36" y="48" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#fff" transform={`rotate(${-rot * 90} 36 45)`}>9V</text>
        </>
      );
      break;
    case 'bulb': {
      const b = Math.min(1, info.brightness || 0);
      body = (
        <>
          {lead('M36 0V18')}
          {lead('M36 54V72')}
          {b > 0.02 && <circle cx="36" cy="36" r={20 + b * 18} fill="#FFE066" opacity={0.25 + b * 0.5} />}
          <circle cx="36" cy="36" r="18" fill={b > 0.02 ? `rgba(255,224,102,${0.4 + b * 0.6})` : '#F0EDE4'} stroke={INK} strokeWidth="3" />
          <path d="M27 36l4-7 5 7 5-7 4 7" fill="none" stroke={b > 0.02 ? '#C47F00' : '#888'} strokeWidth="2.5" />
        </>
      );
      break;
    }
    case 'resistor':
      body = (
        <>
          {lead('M36 0V14')}
          {lead('M36 58V72')}
          <rect x="24" y="12" width="24" height="48" rx="8" fill="#F3D9A4" stroke={INK} strokeWidth="3" />
          <rect x="24" y="22" width="24" height="5" fill="#F57C00" />
          <rect x="24" y="31" width="24" height="5" fill="#F57C00" />
          <rect x="24" y="40" width="24" height="5" fill="#8B4513" />
          <rect x="24" y="12" width="24" height="48" rx="8" fill="none" stroke={INK} strokeWidth="3" />
        </>
      );
      break;
    case 'led': {
      const b = Math.min(1, info.brightness || 0);
      body = (
        <>
          {lead('M36 0V22')}
          {lead('M36 50V72')}
          {b > 0.02 && !info.fried && <circle cx="36" cy="36" r={16 + b * 18} fill="#F500A5" opacity={0.2 + b * 0.4} />}
          <path d="M22 24H50L36 48Z" fill={info.fried ? '#444' : b > 0.02 ? '#FF5CC8' : '#F0A3D0'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 50H50" stroke={INK} strokeWidth="4" />
          <path d="M54 26l8-6M56 34l8-6" stroke={INK} strokeWidth="2" />
          {info.fried && <text x="60" y="66" fontSize="14">💥</text>}
        </>
      );
      break;
    }
    case 'motor': {
      const spin = info.brightness || 0;
      body = (
        <>
          {lead('M36 0V16')}
          {lead('M36 56V72')}
          <circle cx="36" cy="36" r="20" fill="#344AC4" stroke={INK} strokeWidth="3" />
          <g className={spin > 0.05 ? 'spin' : ''} style={{ animationDuration: `${Math.max(0.15, 1.2 - spin)}s`, transformOrigin: '36px 36px' }}>
            <path d="M36 20v32M20 36h32" stroke="#C6FF3D" strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="36" cy="36" r="5" fill={INK} />
        </>
      );
      break;
    }
    case 'switch':
      body = (
        <>
          {lead('M36 0V20')}
          {lead('M36 52V72')}
          <circle cx="36" cy="20" r="5" fill={INK} />
          <circle cx="36" cy="52" r="5" fill={INK} />
          <path d={on ? 'M36 52V20' : 'M36 52L56 26'} stroke={on && live ? '#C6FF3D' : '#F0EDE4'} strokeWidth="6" strokeLinecap="round" style={{ transition: 'd .15s' }} />
          <path d={on ? 'M36 52V20' : 'M36 52L56 26'} stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );
      break;
    default:
      body = null;
  }
  const scale = size / CELL;
  return (
    <g transform={`scale(${scale}) rotate(${rot * 90} 36 36)`} opacity={preview ? 0.55 : 1}>
      {body}
    </g>
  );
}

export function PartIcon({ type, size = 44 }) {
  return (
    <svg viewBox="0 0 72 72" width={size} height={size} aria-hidden="true">
      <TileArt type={type} rot={['wire', 'battery', 'bulb', 'resistor', 'led', 'motor', 'switch'].includes(type) ? 0 : 0} info={{ brightness: type === 'bulb' || type === 'led' ? 0.6 : 0 }} />
    </svg>
  );
}

const TOOL_HELP = {
  hand: 'Hand: click switches to flip them, click other parts to rotate.',
  rotate: 'Rotate: click any part to turn it 90°.',
  erase: 'Eraser: click a part to remove it.',
};

export default function CircuitBoard({
  rows = 6,
  cols = 9,
  initial = {},
  locked = [],
  palette = Object.keys(PARTS),
  limits = {},
  onChange,
  storageKey,
  compact = false,
}) {
  const [cells, setCells] = useState(() => {
    if (storageKey) {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (saved) return saved;
      } catch {
      }
    }
    return initial;
  });
  const [tool, setTool] = useState(palette[0] || 'hand');
  const [rot, setRot] = useState(0);
  const [hover, setHover] = useState(null);
  const [note, setNote] = useState('Pick a part from the toolbox, then click the mat to place it.');
  const lockedSet = useMemo(() => new Set(locked), [locked]);
  const sim = useMemo(() => simulate(cells), [cells]);

  useEffect(() => {
    onChange?.(sim, cells);
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(cells));
  }, [sim]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'r' || e.key === 'R') setRot((r) => (r + 1) % 4);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const counts = useMemo(() => {
    const c = {};
    Object.values(cells).forEach((x) => (c[x.type] = (c[x.type] || 0) + 1));
    return c;
  }, [cells]);

  function place(key, type) {
    if (lockedSet.has(key)) return setNote('That piece is bolted down 🔩 — work around it.');
    const existing = cells[key];
    const lim = limits[type];
    const used = counts[type] || 0;
    if (lim != null && used >= lim && !(existing && existing.type === type)) {
      return setNote(`You’re out of ${PARTS[type].name.toLowerCase()} pieces.`);
    }
    if (existing && existing.type === type) {
      setCells((c) => ({ ...c, [key]: { ...existing, rot: (existing.rot + 1) % 4 } }));
      return setNote('Rotated. (Tip: press R to rotate before placing.)');
    }
    setCells((c) => ({ ...c, [key]: { type, rot, on: type === 'switch' ? false : undefined } }));
    setNote(`${PARTS[type].name} placed.${type === 'switch' ? ' Use the ✋ hand tool to flip it.' : ''}`);
  }

  function clickCell(key) {
    const cell = cells[key];
    if (tool === 'erase') {
      if (!cell) return;
      if (lockedSet.has(key)) return setNote('That piece is bolted down 🔩.');
      const next = { ...cells };
      delete next[key];
      setCells(next);
      return setNote('Removed.');
    }
    if (tool === 'hand' || tool === 'rotate') {
      if (!cell) return setNote(TOOL_HELP[tool]);
      if (tool === 'hand' && cell.type === 'switch') {
        setCells((c) => ({ ...c, [key]: { ...cell, on: !cell.on } }));
        return setNote(cell.on ? 'Switch opened — gap in the circuit.' : 'Switch closed — path complete.');
      }
      if (lockedSet.has(key)) return setNote('That piece is bolted down 🔩.');
      setCells((c) => ({ ...c, [key]: { ...cell, rot: (cell.rot + 1) % 4 } }));
      return setNote('Rotated 90°.');
    }
    place(key, tool);
  }

  function onDrop(e, key) {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/part');
    if (type && PARTS[type]) {
      setTool(type);
      place(key, type);
    }
  }

  const W = cols * CELL;
  const H = rows * CELL;

  return (
    <div className={`cboard ${compact ? 'compact' : ''}`}>
      <aside className="toolbox" aria-label="Toolbox">
        <div className="toolbox-lid">
          <span className="mono small">TOOLS</span>
        </div>
        <div className="tool-row">
          {[
            ['hand', '✋', 'Hand (flip switches)'],
            ['rotate', '⟳', 'Rotate'],
            ['erase', '⌫', 'Eraser'],
          ].map(([t, icon, label]) => (
            <button key={t} className={`tool ${tool === t ? 'on' : ''}`} onClick={() => { setTool(t); setNote(TOOL_HELP[t]); }} title={label} aria-label={label}>
              {icon}
            </button>
          ))}
        </div>
        <div className="parts-list">
          {palette.map((p) => {
            const lim = limits[p];
            const left = lim != null ? lim - (counts[p] || 0) : null;
            return (
              <button
                key={p}
                className={`part-btn ${tool === p ? 'on' : ''}`}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/part', p)}
                onClick={() => { setTool(p); setNote(`${PARTS[p].name} selected — click the mat. Press R or ⟳ to rotate.`); }}
                disabled={left === 0}
              >
                <PartIcon type={p} size={compact ? 34 : 40} />
                <span>{PARTS[p].name}</span>
                {left != null && <span className="mono small left">×{left}</span>}
              </button>
            );
          })}
        </div>
        <div className="tool-foot">
          <button className="btn btn-sm btn-outline" onClick={() => setRot((r) => (r + 1) % 4)} title="Rotate before placing (R)">
            ⟳ Place rotation: {rot * 90}°
          </button>
        </div>
      </aside>

      <div className="mat-wrap">
        <div className="mat">
          <div className="mat-ruler mat-ruler-top mono" aria-hidden="true">
            {Array.from({ length: cols * 2 + 1 }).map((_, i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="mat-svg" role="grid" aria-label="Circuit mat">
            <defs>
              <pattern id="minor" width={CELL / 4} height={CELL / 4} patternUnits="userSpaceOnUse">
                <path d={`M ${CELL / 4} 0 L 0 0 0 ${CELL / 4}`} fill="none" stroke="#C6FF3D" strokeOpacity=".12" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#minor)" />
            {Array.from({ length: cols + 1 }).map((_, i) => (
              <line key={`v${i}`} x1={i * CELL} y1="0" x2={i * CELL} y2={H} stroke="#E8F36B" strokeOpacity=".45" strokeWidth="1.5" />
            ))}
            {Array.from({ length: rows + 1 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * CELL} x2={W} y2={i * CELL} stroke="#E8F36B" strokeOpacity=".45" strokeWidth="1.5" />
            ))}
            <line x1="0" y1={H} x2={W * 0.7} y2="0" stroke="#E8F36B" strokeOpacity=".18" strokeWidth="1" />
            <line x1={W * 0.3} y1={H} x2={W} y2={H * 0.1} stroke="#E8F36B" strokeOpacity=".18" strokeWidth="1" />
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => {
                const key = `${r},${c}`;
                const cell = cells[key];
                const isHover = hover === key;
                return (
                  <g
                    key={key}
                    transform={`translate(${c * CELL} ${r * CELL})`}
                    onClick={() => clickCell(key)}
                    onMouseEnter={() => setHover(key)}
                    onMouseLeave={() => setHover((h) => (h === key ? null : h))}
                    onDragOver={(e) => { e.preventDefault(); setHover(key); }}
                    onDrop={(e) => onDrop(e, key)}
                    role="gridcell"
                    tabIndex={0}
                    aria-label={`Row ${r + 1} column ${c + 1}${cell ? `: ${PARTS[cell.type].name}` : ': empty'}`}
                    onKeyDown={(e) => e.key === 'Enter' && clickCell(key)}
                    className="mat-cell"
                  >
                    <rect width={CELL} height={CELL} fill={isHover ? 'rgba(198,255,61,.14)' : 'transparent'} />
                    {lockedSet.has(key) && <rect x="3" y="3" width={CELL - 6} height={CELL - 6} rx="6" fill="rgba(0,0,0,.18)" />}
                    {cell && <TileArt type={cell.type} rot={cell.rot} on={cell.on} info={sim.elements[key]} live={sim.live.has(key)} />}
                    {!cell && isHover && PARTS[tool] && <TileArt type={tool} rot={rot} preview />}
                    {lockedSet.has(key) && <circle cx="8" cy="8" r="3" fill="#C6FF3D" opacity=".7" />}
                  </g>
                );
              })
            )}
          </svg>
        </div>
        <div className={`mat-status ${sim.shorts ? 'bad' : sim.anyLit ? 'good' : ''}`} role="status" aria-live="polite">
          {sim.shorts ? '⚠ SHORT CIRCUIT — the battery is overheating! Current is skipping the load.' : note}
        </div>
        <div className="mat-actions">
          <button className="btn btn-sm btn-outline" onClick={() => { setCells(initial); setNote('Reset.'); }}>↺ Reset mat</button>
        </div>
      </div>
    </div>
  );
}
