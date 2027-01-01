import { useEffect, useMemo, useRef, useState } from 'react';
import { PARTS, simulate } from './engine.js';

const CELL = 72;
const INK = '#111';

export const LED_COLORS = { 2: { name: 'Red', fill: '#FF5C5C', glow: '#FF3B3B' }, 2.2: { name: 'Green', fill: '#5CE08A', glow: '#2BD96B' }, 3: { name: 'Blue', fill: '#6F9BFF', glow: '#3B7BFF' } };

export function TileArt({ type, rot = 0, on, info = {}, live = false, size = CELL, preview = false, cell = {}, selected = false }) {
  const upright = (cx, cy) => `rotate(${-rot * 90} ${cx} ${cy})`;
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
          <text x="36" y="48" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#fff" transform={upright(36, 45)}>{cell.volts ?? 9}V</text>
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
          <text x="62" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono" fill="#F0EDE4" transform={upright(62, 37)}>{cell.ohms ?? 330}Ω</text>
        </>
      );
      break;
    case 'led': {
      const b = Math.min(1, info.brightness || 0);
      const lc = LED_COLORS[cell.vf ?? 2] || LED_COLORS[2];
      body = (
        <>
          {lead('M36 0V22')}
          {lead('M36 50V72')}
          {b > 0.02 && !info.fried && <circle cx="36" cy="36" r={16 + b * 18} fill={lc.glow} opacity={0.2 + b * 0.4} />}
          <path d="M22 24H50L36 48Z" fill={info.fried ? '#444' : b > 0.02 ? lc.fill : '#ddd'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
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
    <g transform={`scale(${scale})`} opacity={preview ? 0.55 : 1}>
      {selected && <rect x="2" y="2" width="68" height="68" rx="10" fill="rgba(245,0,165,.12)" stroke="#F500A5" strokeWidth="3" strokeDasharray="6 4" />}
      <g transform={`rotate(${rot * 90} 36 36)`}>{body}</g>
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
  hand: 'Select & move: click a part to inspect it (switches flip), or drag it to a new spot.',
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
  const [note, setNote] = useState('Pick a part from the toolbox, then click or drag it onto the mat.');
  const [selected, setSelected] = useState(null);
  const [dragFrom, setDragFrom] = useState(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const lockedSet = useMemo(() => new Set(locked), [locked]);
  const sim = useMemo(() => simulate(cells), [cells]);

  useEffect(() => {
    onChange?.(sim, cells);
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(cells));
  }, [sim]);

  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'r' || e.key === 'R') {
        if (selected && cells[selected] && !lockedSet.has(selected)) rotateCell(selected);
        else setRot((r) => (r + 1) % 4);
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selected) {
        e.preventDefault();
        removeCell(selected);
      }
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    const onMove = (e) => {
      const d = drag.current;
      if (!d) return;
      if (!d.moving && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
        d.moving = true;
        setDragFrom(d.from);
      }
      if (d.moving) {
        const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-key]');
        if (el) setHover(el.dataset.key);
      }
    };
    const onUp = (e) => {
      const d = drag.current;
      drag.current = null;
      if (!d || !d.moving) return;
      setDragFrom(null);
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-key]');
      if (el && el.dataset.key !== d.from) moveCell(d.from, el.dataset.key);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  });

  function rotateCell(key) {
    setCells((c) => ({ ...c, [key]: { ...c[key], rot: (c[key].rot + 1) % 4 } }));
    setNote('Rotated 90°.');
  }

  function removeCell(key) {
    if (!cells[key]) return;
    if (lockedSet.has(key)) return setNote('That piece is bolted down 🔩.');
    const next = { ...cells };
    delete next[key];
    setCells(next);
    setSelected((s) => (s === key ? null : s));
    setNote('Removed.');
  }

  function moveCell(from, to) {
    if (lockedSet.has(from) || lockedSet.has(to)) return setNote('That piece is bolted down 🔩.');
    if (cells[to]) return setNote('That spot is taken — drop it on an empty square.');
    const next = { ...cells, [to]: cells[from] };
    delete next[from];
    setCells(next);
    setSelected(to);
    setNote(`${PARTS[cells[from].type].name} moved.`);
  }

  function updateCell(key, patch) {
    setCells((c) => ({ ...c, [key]: { ...c[key], ...patch } }));
  }

  const counts = useMemo(() => {
    const c = {};
    Object.entries(cells).forEach(([k, x]) => {
      if (!lockedSet.has(k)) c[x.type] = (c[x.type] || 0) + 1;
    });
    return c;
  }, [cells, lockedSet]);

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
    if (suppressClick.current) return;
    const cell = cells[key];
    if (tool === 'erase') return removeCell(key);
    if (tool === 'hand') {
      if (!cell) {
        setSelected(null);
        return setNote(TOOL_HELP.hand);
      }
      setSelected(key);
      if (cell.type === 'switch') {
        updateCell(key, { on: !cell.on });
        return setNote(cell.on ? 'Switch opened — gap in the circuit.' : 'Switch closed — path complete.');
      }
      return setNote(`${PARTS[cell.type].name} selected. Adjust it below, press R to rotate or Delete to remove.`);
    }
    if (tool === 'rotate') {
      if (!cell) return setNote(TOOL_HELP.rotate);
      if (lockedSet.has(key)) return setNote('That piece is bolted down 🔩.');
      setSelected(key);
      return rotateCell(key);
    }
    place(key, tool);
    setSelected(key);
  }

  function startDrag(e, key) {
    if (!cells[key] || lockedSet.has(key) || tool === 'erase') return;
    drag.current = { from: key, x: e.clientX, y: e.clientY, moving: false };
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
            ['hand', '✋', 'Select & move (flip switches)'],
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
          <svg viewBox={`0 0 ${W} ${H}`} className={`mat-svg ${dragFrom ? 'dragging' : ''}`} role="grid" aria-label="Circuit mat">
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
                    data-key={key}
                    onClick={() => clickCell(key)}
                    onPointerDown={(e) => startDrag(e, key)}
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
                    {cell && <g opacity={dragFrom === key ? 0.3 : 1}><TileArt type={cell.type} rot={cell.rot} on={cell.on} cell={cell} info={sim.elements[key]} live={sim.live.has(key)} selected={selected === key} /></g>}
                    {!cell && isHover && dragFrom && cells[dragFrom] && <TileArt type={cells[dragFrom].type} rot={cells[dragFrom].rot} cell={cells[dragFrom]} preview />}
                    {!cell && isHover && !dragFrom && PARTS[tool] && <TileArt type={tool} rot={rot} preview />}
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
        {selected && cells[selected] && (
          <Inspector
            cell={cells[selected]}
            info={sim.elements[selected]}
            locked={lockedSet.has(selected)}
            onChange={(patch) => updateCell(selected, patch)}
            onRotate={() => rotateCell(selected)}
            onRemove={() => removeCell(selected)}
            onClose={() => setSelected(null)}
          />
        )}
        <div className="mat-actions">
          <button className="btn btn-sm btn-outline" onClick={() => { setCells(initial); setSelected(null); setNote('Workspace reset.'); }}>↺ Reset workspace</button>
          <button className="btn btn-sm btn-outline" onClick={() => { setTool('hand'); setNote(TOOL_HELP.hand); }}>✋ Select & move</button>
        </div>
      </div>
    </div>
  );
}

function fmt(n, unit) {
  const a = Math.abs(n || 0);
  if (unit === 'A') return a < 1 ? `${(a * 1000).toFixed(1)} mA` : `${a.toFixed(2)} A`;
  if (unit === 'W') return a < 1 ? `${(a * 1000).toFixed(0)} mW` : `${a.toFixed(2)} W`;
  return `${a.toFixed(2)} ${unit}`;
}

const SETTINGS = {
  battery: { field: 'volts', label: 'Voltage', min: 1.5, max: 12, step: 0.5, unit: 'V', def: 9 },
  resistor: { field: 'ohms', label: 'Resistance', min: 10, max: 1000, step: 10, unit: 'Ω', def: 330 },
  bulb: { field: 'ohms', label: 'Bulb resistance', min: 10, max: 100, step: 5, unit: 'Ω', def: 30 },
  motor: { field: 'ohms', label: 'Motor resistance', min: 10, max: 60, step: 5, unit: 'Ω', def: 20 },
};

function Inspector({ cell, info = {}, locked, onChange, onRotate, onRemove, onClose }) {
  const part = PARTS[cell.type];
  const set = SETTINGS[cell.type];
  const isWire = part.kind === 'wire';
  const value = set ? cell[set.field] ?? set.def : null;
  let status = '';
  if (cell.type === 'bulb') status = (info.brightness || 0) > 0.05 ? `Glowing at ${Math.round(Math.min(1, info.brightness) * 100)}% brightness` : 'Off — no current';
  if (cell.type === 'led') status = info.fried ? '💥 Too much current! Add resistance.' : (info.brightness || 0) > 0.05 ? 'Lit — current flows anode → cathode' : 'Dark — reversed, or no complete path';
  if (cell.type === 'motor') status = (info.brightness || 0) > 0.05 ? 'Spinning' : 'Stopped';
  if (cell.type === 'battery') status = info.short ? '⚠ Short circuit!' : Math.abs(info.current || 0) > 0.001 ? 'Supplying current' : 'Idle — no complete loop';
  if (cell.type === 'switch') status = cell.on ? 'Closed — current can pass' : 'Open — gap in the circuit';
  return (
    <div className="inspector" role="region" aria-label={`${part.name} settings`}>
      <div className="inspector-head">
        <div>
          <span className="mono small muted">INSPECTOR</span>
          <strong>{part.name}</strong>
          {status && <span className="small">{status}</span>}
        </div>
        <button className="modal-x static" onClick={onClose} aria-label="Close inspector">✕</button>
      </div>
      {!isWire && cell.type !== 'switch' && (
        <div className="inspector-meters">
          <div><span className="mono small">VOLTAGE</span><strong className="mono">{fmt(info.volts, 'V')}</strong></div>
          <div><span className="mono small">CURRENT</span><strong className="mono">{fmt(info.current, 'A')}</strong></div>
          <div><span className="mono small">POWER</span><strong className="mono">{fmt(info.power, 'W')}</strong></div>
        </div>
      )}
      {set && !locked && (
        <label className="inspector-slider">
          <span>{set.label}: <strong className="mono">{value} {set.unit}</strong></span>
          <input type="range" min={set.min} max={set.max} step={set.step} value={value} onChange={(e) => onChange({ [set.field]: Number(e.target.value) })} style={{ '--pct': `${((value - set.min) / (set.max - set.min)) * 100}%` }} />
        </label>
      )}
      {cell.type === 'led' && !locked && (
        <div className="seg">
          {Object.entries(LED_COLORS).map(([vf, c]) => (
            <button key={vf} className={(cell.vf ?? 2) === Number(vf) ? 'on' : ''} onClick={() => onChange({ vf: Number(vf) })}>
              <i className="swatch" style={{ background: c.glow }} /> {c.name} · {vf} V
            </button>
          ))}
        </div>
      )}
      {cell.type === 'switch' && <button className="btn btn-sm btn-lime" onClick={() => onChange({ on: !cell.on })}>{cell.on ? 'Open switch' : 'Close switch'}</button>}
      {!locked && (
        <div className="q-actions" style={{ marginTop: 4 }}>
          <button className="btn btn-sm btn-outline" onClick={onRotate}>⟳ Rotate (R)</button>
          <button className="btn btn-sm btn-outline" onClick={onRemove}>⌫ Remove (Delete)</button>
        </div>
      )}
    </div>
  );
}
