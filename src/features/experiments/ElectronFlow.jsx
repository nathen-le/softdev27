import { useEffect, useRef, useState } from 'react';
import { Goals, Readout, Toggle, useCompletion } from '../../components/ui.jsx';

const materials = {
  copper: { name: 'Copper', conductor: true, color: '#C8702E', speed: 60, note: 'Copper has loosely held outer electrons — they drift easily when pushed.' },
  aluminum: { name: 'Aluminum', conductor: true, color: '#B8BEC6', speed: 45, note: 'Aluminum conducts well too (a bit less than copper). It’s used in power lines because it’s light.' },
  rubber: { name: 'Rubber', conductor: false, color: '#2A2A2A', speed: 0, note: 'Rubber holds its electrons tightly. Even when powered, there’s no sustained current.' },
  plastic: { name: 'Plastic', conductor: false, color: '#F5D94A', speed: 0, note: 'Plastic is an insulator — that’s why it coats wires.' },
};

const W = 560;
const H = 150;
const N = 18;

export default function ElectronFlow({ done, onComplete }) {
  const [mat, setMat] = useState('copper');
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState({ conductorOn: false, conductorOff: false, triedInsulator: false });
  const dots = useRef([]);
  const state = useRef(
    Array.from({ length: N }).map((_, i) => ({ x: 20 + (i * (W - 40)) / N, y: [64, 12, 116][i % 3], ph: Math.random() * 6 }))
  );
  const cfg = useRef({ mat, on });
  cfg.current = { mat, on };

  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const m = materials[cfg.current.mat];
      const drift = cfg.current.on && m.conductor ? m.speed : 0;
      state.current.forEach((e, i) => {
        e.ph += dt * (m.conductor ? 9 : 14);
        e.x -= drift * dt;
        if (e.x < 14) e.x += W - 28;
        const jx = Math.sin(e.ph + i) * (m.conductor ? 3 : 1.5);
        const jy = Math.cos(e.ph * 1.3 + i) * (m.conductor ? 4 : 1.5);
        const el = dots.current[i];
        if (el) {
          el.setAttribute('cx', e.x + jx);
          el.setAttribute('cy', e.y + jy + 18);
        }
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const m = materials[mat];
  useEffect(() => {
    setSeen((s) => ({
      conductorOn: s.conductorOn || (m.conductor && on),
      conductorOff: s.conductorOff || (m.conductor && !on && s.conductorOn),
      triedInsulator: s.triedInsulator || !m.conductor,
    }));
  }, [mat, on, m.conductor]);

  useCompletion(seen.conductorOn && seen.conductorOff, done, onComplete);
  const current = on && m.conductor ? (m.speed / 60) * 1.2 : 0;

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <svg viewBox={`0 0 ${W} ${H + 40}`} className="electron-svg" role="img" aria-label={`${m.name} wire, circuit ${on ? 'powered' : 'open'}`}>
          <rect x="6" y="14" width={W - 12} height={H - 14} fill={m.color} stroke="#111" strokeWidth="5" rx="4" />
          {Array.from({ length: 9 }).map((_, i) =>
            [0, 1].map((r) => (
              <g key={`${i}-${r}`}>
                <circle cx={40 + i * 60 + r * 30} cy={52 + r * 60} r="17" fill="#F0EDE4" stroke="#111" strokeWidth="3" />
                <text x={40 + i * 60 + r * 30} y={59 + r * 60} textAnchor="middle" fontWeight="800" fontSize="20" fill="#111">+</text>
              </g>
            ))
          )}
          {state.current.map((_, i) => (
            <circle key={i} ref={(el) => (dots.current[i] = el)} r="9" fill="#C6FF3D" stroke="#111" strokeWidth="2.5" />
          ))}
          {on && m.conductor && (
            <g>
              <path d={`M${W - 140} ${H + 22}H140m0 0 14-9m-14 9 14 9`} stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round" />
              <text x={W / 2} y={H + 38} textAnchor="middle" className="svg-mono">SIMPLIFIED ELECTRON DRIFT</text>
            </g>
          )}
          {!(on && m.conductor) && (
            <text x={W / 2} y={H + 30} textAnchor="middle" className="svg-mono">
              {on ? 'POWERED — BUT ELECTRONS ARE HELD IN PLACE' : 'CIRCUIT OPEN — ELECTRONS JIGGLE RANDOMLY, NO NET FLOW'}
            </text>
          )}
        </svg>
        <div className="legend mono small">
          <span><i className="dot lime" /> electron (−)</span>
          <span><i className="dot cream" /> atom core (+)</span>
        </div>
      </div>
      <div className="exp-controls">
        <p className="mono small muted">1. CHOOSE A MATERIAL</p>
        <div className="seg">
          {Object.entries(materials).map(([k, v]) => (
            <button key={k} className={mat === k ? 'on' : ''} onClick={() => setMat(k)}>
              <i className="swatch" style={{ background: v.color }} /> {v.name}
            </button>
          ))}
        </div>
        <p className="mono small muted">2. FLIP THE SWITCH</p>
        <Toggle on={on} onChange={setOn} label="Power" />
        <Readout label="AMMETER" value={`${current.toFixed(2)} A`} tone={current > 0 ? 'lime' : 'gray'}>
          {m.note}
        </Readout>
        <Goals
          items={[
            [seen.conductorOn, 'Power up a conductor and watch electrons drift'],
            [seen.conductorOff, 'Open the circuit again and see the flow stop'],
            [seen.triedInsulator, 'Bonus: try an insulator'],
          ]}
        />
      </div>
    </div>
  );
}
