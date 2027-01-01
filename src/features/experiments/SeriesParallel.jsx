import { useState } from 'react';
import { Goals, Readout, useCompletion } from '../../components/ui.jsx';

const V = 6;
const R = 10;

function solve(mode, bulbs) {
  const intact = bulbs.filter(Boolean).length;
  if (mode === 'series') {
    const closed = bulbs.every(Boolean) && bulbs.length > 0;
    const i = closed ? V / (R * bulbs.length) : 0;
    return { total: i, each: bulbs.map((b) => (b && closed ? { i, v: i * R, bright: (i * i * R) / ((V * V) / R) } : { i: 0, v: 0, bright: 0 })) };
  }
  const i = V / R;
  return { total: i * intact, each: bulbs.map((b) => (b ? { i, v: V, bright: 1 } : { i: 0, v: 0, bright: 0 })) };
}

function Bulb({ x, y, bright, present, onClick, label }) {
  return (
    <g transform={`translate(${x} ${y})`} onClick={onClick} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={label} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      {present && bright > 0 && <circle r={26 + bright * 26} fill="#FFE066" opacity={0.2 + bright * 0.5} />}
      <rect x="-14" y="22" width="28" height="16" rx="3" fill="#bbb" stroke="#111" strokeWidth="2.5" />
      {present ? (
        <>
          <circle r="24" fill={bright > 0 ? `rgba(255,224,102,${0.35 + bright * 0.65})` : '#F0EDE4'} stroke="#111" strokeWidth="3" />
          <path d="M-10 2l4-8 6 8 6-8 4 8" fill="none" stroke={bright > 0 ? '#C47F00' : '#999'} strokeWidth="2.5" />
        </>
      ) : (
        <text y="8" textAnchor="middle" className="svg-mono">empty</text>
      )}
    </g>
  );
}

function Stage({ mode, bulbs, toggle }) {
  const n = bulbs.length;
  const { each } = solve(mode, bulbs);
  if (mode === 'series') {
    const gap = 360 / (n + 1);
    return (
      <svg viewBox="0 0 520 300" className="loop-svg" role="img" aria-label={`Series circuit with ${n} bulbs`}>
        <path d="M80 80H440V240H80Z" fill="none" stroke="#111" strokeWidth="8" strokeLinejoin="round" />
        <rect x="50" y="130" width="60" height="70" rx="8" fill="#111" />
        <rect x="50" y="130" width="60" height="22" rx="8" fill="#C6FF3D" />
        <text x="80" y="188" textAnchor="middle" fill="#fff" className="svg-mono">{V}V</text>
        {bulbs.map((b, i) => (
          <Bulb key={i} x={80 + gap * (i + 1)} y={70} bright={each[i].bright} present={b} onClick={() => toggle(i)} label={`Bulb ${i + 1}: ${b ? 'click to unscrew' : 'click to screw in'}`} />
        ))}
      </svg>
    );
  }
  const gap = 320 / n;
  return (
    <svg viewBox="0 0 520 300" className="loop-svg" role="img" aria-label={`Parallel circuit with ${n} bulbs`}>
      <path d={`M80 60H${140 + gap * (n - 1) + 40}M80 260H${140 + gap * (n - 1) + 40}M80 60V260`} fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
      {bulbs.map((b, i) => (
        <path key={i} d={`M${160 + gap * i} 60V260`} stroke="#111" strokeWidth="6" />
      ))}
      <rect x="50" y="125" width="60" height="70" rx="8" fill="#111" />
      <rect x="50" y="125" width="60" height="22" rx="8" fill="#C6FF3D" />
      <text x="80" y="183" textAnchor="middle" fill="#fff" className="svg-mono">{V}V</text>
      {bulbs.map((b, i) => (
        <Bulb key={i} x={160 + gap * i} y={150} bright={each[i].bright} present={b} onClick={() => toggle(i)} label={`Branch ${i + 1} bulb`} />
      ))}
    </svg>
  );
}

function SeriesParallel({ variant, done, onComplete }) {
  const [mode, setMode] = useState(variant === 'parallel' ? 'parallel' : 'series');
  const [bulbs, setBulbs] = useState([true]);
  const [seen, setSeen] = useState({});
  const sol = solve(mode, bulbs);
  const intact = bulbs.filter(Boolean).length;

  function mark(patch) {
    setSeen((s) => ({ ...s, ...patch }));
  }
  function setCount(n) {
    const next = Array.from({ length: n }, () => true);
    setBulbs(next);
    if (mode === 'series' && n >= 3) mark({ series3: true });
    if (mode === 'series' && n >= 2) mark({ seriesCompare: true });
    if (mode === 'parallel' && n >= 2) mark({ parallelCompare: true });
  }
  function toggle(i) {
    const next = bulbs.map((b, k) => (k === i ? !b : b));
    setBulbs(next);
    if (mode === 'series' && bulbs.length >= 3 && !next[i]) mark({ seriesBreak: true });
    if (mode === 'parallel' && bulbs.length >= 2 && !next[i]) mark({ parallelBreak: true });
  }
  function switchMode(m) {
    setMode(m);
    if (m === 'series' && bulbs.length >= 2) mark({ seriesCompare: true });
    if (m === 'parallel' && bulbs.length >= 2) mark({ parallelCompare: true });
    setBulbs(bulbs.map(() => true));
  }

  const goals =
    variant === 'series'
      ? [
          [seen.series3, 'Connect 3 bulbs in series'],
          [seen.seriesBreak, 'Unscrew one bulb in a 3-bulb series string'],
        ]
      : [
          [seen.seriesCompare, 'Look at 2+ bulbs in series'],
          [seen.parallelCompare, 'Look at 2+ bulbs in parallel'],
          [seen.parallelBreak, 'Unscrew one bulb in parallel'],
        ];
  useCompletion(goals.every(([ok]) => ok), done, onComplete);

  let explain;
  if (mode === 'series') {
    explain = intact < bulbs.length
      ? 'One bulb is out, so the only path is broken. Every bulb goes dark — that’s the weakness of series.'
      : bulbs.length === 1
        ? 'One bulb gets the whole 6 V. Add more bulbs to see them share.'
        : `${bulbs.length} bulbs share 6 V, so each gets ${(V / bulbs.length).toFixed(1)} V. Same current everywhere: ${(sol.total * 1000).toFixed(0)} mA. Each glows at ${Math.round((1 / bulbs.length ** 2) * 100)}% brightness.`;
  } else {
    explain = intact < bulbs.length
      ? `A branch is open, but the others still have their own complete loop, so they stay bright. The battery now supplies ${(sol.total * 1000).toFixed(0)} mA.`
      : `Each branch gets the full 6 V, so every bulb is at full brightness. But the battery supplies ${bulbs.length} × 600 mA = ${(sol.total * 1000).toFixed(0)} mA.`;
  }

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <Stage mode={mode} bulbs={bulbs} toggle={toggle} />
        <p className="mono small muted">Click a bulb to unscrew it (or screw it back in).</p>
      </div>
      <div className="exp-controls">
        <div className="seg">
          <button className={mode === 'series' ? 'on' : ''} onClick={() => switchMode('series')}>Series</button>
          <button className={mode === 'parallel' ? 'on' : ''} onClick={() => switchMode('parallel')}>Parallel</button>
        </div>
        <p className="mono small muted">NUMBER OF BULBS</p>
        <div className="seg">
          {[1, 2, 3, 4].map((n) => (
            <button key={n} className={bulbs.length === n ? 'on' : ''} onClick={() => setCount(n)}>{n}</button>
          ))}
        </div>
        <Readout label="TOTAL BATTERY CURRENT" value={`${(sol.total * 1000).toFixed(0)} mA`} tone="blue" />
        <div className="bulb-table">
          {sol.each.map((e, i) => (
            <div key={i} className="mono small">
              Bulb {i + 1}: {e.v.toFixed(1)} V · {(e.i * 1000).toFixed(0)} mA · {Math.round(e.bright * 100)}%
            </div>
          ))}
        </div>
        <p className="explain">{explain}</p>
        <Goals items={goals} />
      </div>
    </div>
  );
}

export function SeriesExperiment(props) {
  return <SeriesParallel variant="series" {...props} />;
}
export function ParallelExperiment(props) {
  return <SeriesParallel variant="parallel" {...props} />;
}
