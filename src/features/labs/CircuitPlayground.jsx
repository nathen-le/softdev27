import { useCallback, useEffect, useState } from 'react';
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

function useSmallScreen() {
  const query = '(max-width: 640px)';
  const [small, setSmall] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setSmall(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return small;
}

export function CircuitWorkbench() {
  const small = useSmallScreen();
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
      <div className="playground">
        <CircuitBoard key={small ? "s" : "l"} rows={small ? 8 : 7} cols={small ? 7 : 11} storageKey="cc-playground" onChange={onChange} />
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
            <p>Press <kbd>R</kbd> to rotate before placing. Click a placed part with the same part selected to rotate it. Use the ✋ tool to select a part, then change its voltage or resistance in the inspector under the mat. Drag placed parts to move them; Delete removes the selected part.</p>
          </div>
        </aside>
      </div>
  );
}
