import { useRef, useState } from 'react';
import { FlowDots, Goals, Readout, Slider, useCompletion } from '../../components/ui.jsx';
import PartArt from '../../components/PartArt.jsx';

const LOOP = 'M60 60 H460 V230 H60 Z';

export default function VIRLab({ done, onComplete }) {
  const [v, setV] = useState(6);
  const [r, setR] = useState(500);
  const [msg, setMsg] = useState('Move a slider to see what happens to the current.');
  const [seen, setSeen] = useState({ vUp: false, rUp: false });
  const [history, setHistory] = useState([{ v: 6, r: 500 }]);
  const prev = useRef({ v: 6, r: 500 });
  const i = v / r;

  function change(nv, nr) {
    const before = prev.current;
    const iBefore = (before.v / before.r) * 1000;
    const iAfter = (nv / nr) * 1000;
    if (nv !== before.v) {
      const up = nv > before.v;
      setMsg(`You ${up ? 'raised' : 'lowered'} the voltage from ${before.v} V to ${nv} V, so the push got ${up ? 'stronger' : 'weaker'}. Current went ${up ? 'UP' : 'DOWN'} from ${iBefore.toFixed(1)} mA to ${iAfter.toFixed(1)} mA.`);
      if (up) setSeen((s) => ({ ...s, vUp: true }));
    } else if (nr !== before.r) {
      const up = nr > before.r;
      setMsg(`You ${up ? 'raised' : 'lowered'} the resistance from ${before.r} Ω to ${nr} Ω, so the path got ${up ? 'narrower' : 'wider'}. Current went ${up ? 'DOWN' : 'UP'} from ${iBefore.toFixed(1)} mA to ${iAfter.toFixed(1)} mA.`);
      if (up) setSeen((s) => ({ ...s, rUp: true }));
    }
    prev.current = { v: nv, r: nr };
    setV(nv);
    setR(nr);
    setHistory((h) => [...h.slice(-24), { v: nv, r: nr }]);
  }

  useCompletion(seen.vUp && seen.rUp, done, onComplete);

  const GX = (vv) => 40 + (vv / 12) * 300;
  const GY = (ii) => 190 - (ii / 0.12) * 170;
  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <svg viewBox="0 0 520 290" className="loop-svg" role="img" aria-label={`Circuit with ${v} volts and ${r} ohms`}>
          <path d={LOOP} fill="none" stroke="#111" strokeWidth="8" strokeLinejoin="round" />
          <path d={LOOP} fill="none" stroke="#C8702E" strokeWidth="3" strokeLinejoin="round" />
          <FlowDots pathD={LOOP} speed={i * 2600} count={18} />
          <g transform="translate(14 100)">
            <rect x="0" y="0" width="92" height="92" rx="14" fill="#F0EDE4" stroke="#111" strokeWidth="3" />
            <PartArt part="battery" size={88} />
          </g>
          <text x="60" y="222" textAnchor="middle" className="svg-mono">{v} V</text>
          <g transform="translate(210 18)">
            <rect x="0" y="0" width="100" height="84" rx="14" fill="#F0EDE4" stroke="#111" strokeWidth="3" />
            <PartArt part="resistor" size={84} />
          </g>
          <text x="260" y="120" textAnchor="middle" className="svg-mono">{r} Ω</text>
          <g transform="translate(360 196)">
            <circle cx="30" cy="34" r="30" fill="#fff" stroke="#111" strokeWidth="3" />
            <text x="30" y="42" textAnchor="middle" fontWeight="800" fontSize="22">A</text>
          </g>
        </svg>
        <div className="graph-card">
          <p className="mono small">CURRENT vs VOLTAGE at {r} Ω</p>
          <svg viewBox="0 0 360 220" className="graph" role="img" aria-label="Graph of current against voltage">
            {[0, 3, 6, 9, 12].map((x) => (
              <g key={x}>
                <line x1={GX(x)} y1="20" x2={GX(x)} y2="190" stroke="#ddd" />
                <text x={GX(x)} y="206" textAnchor="middle" className="svg-mono">{x}V</text>
              </g>
            ))}
            {[0, 0.04, 0.08, 0.12].map((y) => (
              <g key={y}>
                <line x1="40" y1={GY(y)} x2="340" y2={GY(y)} stroke="#ddd" />
                <text x="34" y={GY(y) + 4} textAnchor="end" className="svg-mono">{Math.round(y * 1000)}</text>
              </g>
            ))}
            {history.slice(0, -1).map((h, k) => (
              <circle key={k} cx={GX(h.v)} cy={GY(Math.min(0.12, h.v / h.r))} r="3" fill="#aaa" />
            ))}
            <line x1={GX(0)} y1={GY(0)} x2={GX(12)} y2={GY(Math.min(0.12, 12 / r))} stroke="#344AC4" strokeWidth="3" />
            <circle cx={GX(v)} cy={GY(Math.min(0.12, i))} r="8" fill="#F500A5" stroke="#111" strokeWidth="2" />
            <text x="12" y="14" className="svg-mono">mA</text>
          </svg>
        </div>
      </div>
      <div className="exp-controls">
        <Slider label="Voltage" value={v} min={1} max={12} step={0.5} unit="V" onChange={(nv) => change(nv, r)} />
        <Slider label="Resistance" value={r} min={100} max={1000} step={10} unit="Ω" onChange={(nr) => change(v, nr)} />
        <Readout label="CURRENT OUTPUT" value={`${(i * 1000).toFixed(2)} mA`} tone="blue">
          = {i.toFixed(4)} A
        </Readout>
        <p className="explain" aria-live="polite">{msg}</p>
        <button className="btn btn-outline btn-sm" onClick={() => { prev.current = { v: 6, r: 500 }; setV(6); setR(500); setHistory([{ v: 6, r: 500 }]); setMsg('Reset to 6 V and 500 Ω.'); }}>
          ↺ Reset
        </button>
        <Goals items={[[seen.vUp, 'Increase the voltage — watch current rise'], [seen.rUp, 'Increase the resistance — watch current fall']]} />
      </div>
    </div>
  );
}
