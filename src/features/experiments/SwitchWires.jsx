import { useMemo, useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

const terminals = {
  'bat+': { x: 120, y: 90, comp: 'bat', label: '+' },
  'bat-': { x: 120, y: 250, comp: 'bat', label: '−' },
  'sw-a': { x: 300, y: 60, comp: 'sw' },
  'sw-b': { x: 420, y: 60, comp: 'sw' },
  'bulb-a': { x: 520, y: 170, comp: 'bulb' },
  'bulb-b': { x: 520, y: 290, comp: 'bulb' },
};

function analyze(wires, switchOn) {
  const edges = wires.map(([a, b]) => [a, b, 'wire']);
  edges.push(['bulb-a', 'bulb-b', 'bulb']);
  if (switchOn) edges.push(['sw-a', 'sw-b', 'switch']);
  const reach = (skip) => {
    const seen = new Set(['bat+']);
    const q = ['bat+'];
    while (q.length) {
      const n = q.shift();
      for (const [a, b, kind] of edges) {
        if (kind === skip) continue;
        const m = a === n ? b : b === n ? a : null;
        if (m && !seen.has(m)) {
          seen.add(m);
          q.push(m);
        }
      }
    }
    return seen.has('bat-');
  };
  const closed = reach(null);
  const short = closed && reach('bulb');
  const switchInLoop = (() => {
    if (!closed) return false;
    const withOpen = edges.filter((e) => e[2] !== 'switch');
    const seen = new Set(['bat+']);
    const q = ['bat+'];
    while (q.length) {
      const n = q.shift();
      for (const [a, b] of withOpen) {
        const m = a === n ? b : b === n ? a : null;
        if (m && !seen.has(m)) {
          seen.add(m);
          q.push(m);
        }
      }
    }
    return !seen.has('bat-');
  })();
  return { lit: closed && !short, short, switchInLoop };
}

export default function SwitchWires({ done, onComplete }) {
  const [wires, setWires] = useState([]);
  const [pick, setPick] = useState(null);
  const [switchOn, setSwitchOn] = useState(false);
  const [msg, setMsg] = useState('Click a terminal, then click another terminal to connect a wire.');
  const [toggledLit, setToggledLit] = useState(false);

  const used = new Set(wires.flat());
  const { lit, short, switchInLoop } = useMemo(() => analyze(wires, switchOn), [wires, switchOn]);
  const complete = toggledLit;
  useCompletion(complete, done, onComplete);

  function clickTerminal(id) {
    if (!pick) {
      if (used.has(id)) return setMsg('That terminal already has a wire. Click the wire to remove it first.');
      setPick(id);
      return setMsg('Now click the terminal you want to connect to.');
    }
    if (pick === id) {
      setPick(null);
      return setMsg('Cancelled.');
    }
    const A = terminals[pick];
    const B = terminals[id];
    if (used.has(id)) {
      setPick(null);
      return setMsg('That terminal already has a wire.');
    }
    if (A.comp === B.comp) {
      setPick(null);
      if (A.comp === 'bat') return setMsg('⛔ Blocked: wiring + straight to − would make a short circuit!');
      return setMsg('⛔ That would connect a component to itself — the current would skip it.');
    }
    const next = [...wires, [pick, id]];
    setWires(next);
    setPick(null);
    const r = analyze(next, switchOn);
    setMsg(r.short ? '⚠ Short circuit! Current can skip the bulb. Remove a wire.' : 'Wire connected.');
  }

  function toggleSwitch() {
    const next = !switchOn;
    setSwitchOn(next);
    const r = analyze(wires, next);
    if (r.lit && r.switchInLoop) {
      setToggledLit(true);
      setMsg('💡 Switch closed — the loop is complete and the bulb lights!');
    } else if (!next && analyze(wires, true).lit && r.switchInLoop) {
      setMsg('Switch open — there’s a gap, so the bulb goes dark.');
    } else if (r.short) {
      setMsg('⚠ Short circuit! Current is bypassing the bulb.');
    } else {
      setMsg(next ? 'Switch closed — but the loop isn’t complete yet. Look for red (loose) terminals.' : 'Switch open.');
    }
  }

  const wirePath = ([a, b]) => {
    const A = terminals[a];
    const B = terminals[b];
    const mx = (A.x + B.x) / 2;
    const my = (A.y + B.y) / 2 + 30;
    return `M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`;
  };

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <svg viewBox="0 0 640 340" className="wire-svg" role="img" aria-label="Wiring board with battery, switch and bulb">
          <rect x="0" y="0" width="640" height="340" rx="16" fill="#1E6B52" />
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="340" stroke="#C6FF3D" strokeOpacity=".12" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="640" y2={i * 40} stroke="#C6FF3D" strokeOpacity=".12" />
          ))}
          <g>
            <rect x="80" y="100" width="80" height="140" rx="10" fill="#111" stroke="#F0EDE4" strokeWidth="3" />
            <rect x="80" y="100" width="80" height="44" rx="10" fill="#C6FF3D" />
            <text x="120" y="200" textAnchor="middle" fill="#fff" className="svg-mono">6 V</text>
          </g>
          <g onClick={toggleSwitch} style={{ cursor: 'pointer' }} role="button" aria-label={`Switch ${switchOn ? 'closed' : 'open'} — click to toggle`} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && toggleSwitch()}>
            <rect x="280" y="20" width="160" height="80" rx="12" fill="#F0EDE4" stroke="#111" strokeWidth="3" />
            <line x1="300" y1="60" x2={switchOn ? 420 : 404} y2={switchOn ? 60 : 30} stroke="#111" strokeWidth="6" strokeLinecap="round" style={{ transition: 'all .2s' }} />
            <text x="360" y="92" textAnchor="middle" className="svg-mono">{switchOn ? 'CLOSED' : 'OPEN'} · click</text>
          </g>
          <g>
            <circle cx="520" cy="230" r="46" fill={lit ? '#FFE066' : '#F0EDE4'} stroke="#111" strokeWidth="3" style={{ filter: lit ? 'drop-shadow(0 0 24px #FFE066)' : 'none', transition: 'all .2s' }} />
            <path d="M500 230l8-14 8 14 8-14 8 14" fill="none" stroke={lit ? '#C47F00' : '#999'} strokeWidth="3" />
            <text x="520" y="206" textAnchor="middle" className="svg-mono">BULB</text>
          </g>
          {wires.map((w) => (
            <path
              key={w.join('-')}
              d={wirePath(w)}
              fill="none"
              stroke={short ? '#E74132' : lit ? '#C6FF3D' : '#F500A5'}
              strokeWidth="7"
              strokeLinecap="round"
              className="wire-line"
              onClick={() => { setWires((ws) => ws.filter((x) => x !== w)); setMsg('Wire removed.'); }}
            >
              <title>Click to remove wire</title>
            </path>
          ))}
          {Object.entries(terminals).map(([id, t]) => (
            <g key={id} onClick={() => clickTerminal(id)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={`Terminal ${id}`} onKeyDown={(e) => e.key === 'Enter' && clickTerminal(id)}>
              {!used.has(id) && <circle cx={t.x} cy={t.y} r="17" fill="none" stroke="#E74132" strokeWidth="3" className="loose" />}
              <circle cx={t.x} cy={t.y} r="11" fill={pick === id ? '#C6FF3D' : '#C9A227'} stroke="#111" strokeWidth="3" />
              {t.label && <text x={t.x - 24} y={t.y + 6} fill="#fff" fontWeight="800" fontSize="20">{t.label}</text>}
            </g>
          ))}
        </svg>
        <p className="mono small muted">Red rings = disconnected terminals. Click a wire to remove it.</p>
      </div>
      <div className="exp-controls">
        <div className={`feedback ${short ? 'bad' : lit ? 'good' : ''}`} role="status" aria-live="polite">
          <p style={{ margin: 0 }}>{msg}</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => { setWires([]); setSwitchOn(false); setPick(null); setMsg('Board cleared.'); }}>↺ Clear wires</button>
        <Goals
          items={[
            [wires.length >= 3, 'Run three wires to form a loop'],
            [switchInLoop || toggledLit, 'Include the switch in the loop'],
            [toggledLit, 'Flip the switch to light the bulb'],
          ]}
        />
      </div>
    </div>
  );
}
