import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import CircuitBoard from '../circuit/CircuitBoard.jsx';
import { useProgress } from '../../context/ProgressContext.jsx';

const missions = [
  { id: 'light', title: 'Let there be light', desc: 'Light any bulb.', check: (s, c) => Object.entries(c).some(([k, v]) => v.type === 'bulb' && (s.elements[k]?.brightness || 0) > 0.3) },
  { id: 'series', title: 'Share the push', desc: 'Light two bulbs in series (both dim, same current).', check: (s, c) => {
    const lit = Object.entries(c).filter(([k, v]) => v.type === 'bulb' && (s.elements[k]?.brightness || 0) > 0.1);
    if (lit.length < 2) return false;
    const cur = lit.map(([k]) => Math.abs(s.elements[k].current));
    return lit.every(([k]) => s.elements[k].brightness < 0.5) && Math.max(...cur) - Math.min(...cur) < 0.005;
  } },
  { id: 'parallel', title: 'Full brightness ×2', desc: 'Light two bulbs at full brightness at the same time (parallel!).', check: (s, c) => Object.entries(c).filter(([k, v]) => v.type === 'bulb' && (s.elements[k]?.brightness || 0) > 0.8).length >= 2 },
  { id: 'led', title: 'Don’t fry it', desc: 'Light an LED safely (5–25 mA). Hint: a resistor helps.', check: (s, c) => Object.entries(c).some(([k, v]) => v.type === 'led' && s.elements[k] && s.elements[k].current > 0.005 && s.elements[k].current < 0.025) },
  { id: 'switch', title: 'In control', desc: 'Build a loop with a switch and flip it closed to light a bulb.', check: (s, c) => Object.entries(c).some(([k, v]) => v.type === 'switch' && v.on && s.live.has(k)) && s.anyLit },
  { id: 'motor', title: 'Spin cycle', desc: 'Get a motor spinning.', check: (s, c) => Object.entries(c).some(([k, v]) => v.type === 'motor' && (s.elements[k]?.brightness || 0) > 0.1) },
  { id: 'short', title: 'Danger zone', desc: 'Create a short circuit to see why it’s dangerous (then fix it!).', check: (s) => s.shorts },
];

export default function CircuitPlayground() {
  const { setFlag, progress } = useProgress();
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cc-missions') || '{}');
    } catch {
      return {};
    }
  });
  const [stats, setStats] = useState({ lit: 0, shorts: false, current: 0 });

  const onChange = useCallback(
    (sim, cells) => {
      const batt = Object.entries(cells).filter(([, v]) => v.type === 'battery').reduce((a, [k]) => a + Math.abs(sim.elements[k]?.current || 0), 0);
      setStats({ lit: sim.litCount, shorts: sim.shorts, current: batt });
      setDone((d) => {
        const next = { ...d };
        let changed = false;
        missions.forEach((m) => {
          if (!next[m.id] && m.check(sim, cells)) {
            next[m.id] = true;
            changed = true;
          }
        });
        if (changed) localStorage.setItem('cc-missions', JSON.stringify(next));
        return changed ? next : d;
      });
      if (sim.anyLit && !progress.flags?.playground) setFlag('playground');
    },
    [setFlag, progress.flags?.playground]
  );

  return (
    <div className="page container lab-page">
      <header className="lab-head">
        <div>
          <p className="kicker mono">LAB 01 · CIRCUIT PLAYGROUND</p>
          <h1 className="display-2">Experiment page</h1>
          <p className="muted">Drag parts out of the toolbox onto the cutting mat. Everything is solved with real circuit math, so series, parallel and short circuits behave like the real thing.</p>
        </div>
        <Link to="/labs" className="btn btn-outline btn-sm">← All labs</Link>
      </header>
      <div className="playground">
        <CircuitBoard rows={7} cols={11} storageKey="cc-playground" onChange={onChange} />
        <aside className="missions">
          <div className="meter-strip">
            <div><span className="mono small">BATTERY CURRENT</span><strong className="mono">{(stats.current * 1000).toFixed(0)} mA</strong></div>
            <div><span className="mono small">LIGHTS ON</span><strong className="mono">{stats.lit}</strong></div>
          </div>
          <h3>Missions</h3>
          <ul>
            {missions.map((m) => (
              <li key={m.id} className={done[m.id] ? 'ok' : ''}>
                <span className="goal-box">{done[m.id] ? '✓' : ''}</span>
                <div>
                  <strong>{m.title}</strong>
                  <p className="small muted">{m.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="tips small">
            <strong>Tips</strong>
            <p>Press <kbd>R</kbd> to rotate before placing. Click a placed part with the same part selected to rotate it. Batteries are 9 V, bulbs 30 Ω, resistors 330 Ω.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
