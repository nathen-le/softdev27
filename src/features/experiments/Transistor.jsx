import { useState } from 'react';
import { Goals, Readout, Slider, useCompletion } from '../../components/ui.jsx';

const RB = 10000;
const BETA = 100;
const ISAT = 0.09;

export default function Transistor({ done, onComplete }) {
  const [vin, setVin] = useState(0);
  const [seen, setSeen] = useState({ on: false, offAfter: false });
  const ib = vin > 0.7 ? (vin - 0.7) / RB : 0;
  const ic = Math.min(ISAT, ib * BETA);
  const level = ic / ISAT;
  const state = vin <= 0.7 ? 'OFF' : level >= 0.99 ? 'FULLY ON (saturated)' : 'PARTLY ON';
  useCompletion(seen.on && seen.offAfter, done, onComplete);

  function change(v) {
    setVin(v);
    const icN = Math.min(ISAT, (v > 0.7 ? (v - 0.7) / RB : 0) * BETA);
    setSeen((s) => ({ on: s.on || icN > ISAT * 0.5, offAfter: s.offAfter || (s.on && v <= 0.7) }));
  }

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <svg viewBox="0 0 520 320" className="loop-svg" role="img" aria-label={`Transistor ${state}`}>
          <path d="M340 40H460V280H340" fill="none" stroke="#111" strokeWidth="6" />
          <path d="M340 40V110M340 210V280" stroke="#111" strokeWidth="6" />
          <rect x="430" y="120" width="60" height="80" rx="8" fill="#111" />
          <rect x="430" y="120" width="60" height="24" rx="8" fill="#C6FF3D" />
          <text x="460" y="184" textAnchor="middle" fill="#fff" className="svg-mono">9V</text>
          <g transform="translate(340 60)">
            <circle r="30" fill="#344AC4" stroke="#111" strokeWidth="3" />
            <g className={level > 0.02 ? 'spin' : ''} style={{ animationDuration: `${Math.max(0.12, 1.5 - level * 1.4)}s` }}>
              <path d="M0 -22V22M-22 0H22" stroke="#C6FF3D" strokeWidth="6" strokeLinecap="round" />
            </g>
            <text x="-70" y="5" className="svg-mono">MOTOR</text>
          </g>
          <circle cx="330" cy="160" r="48" fill="#F0EDE4" stroke="#111" strokeWidth="4" />
          <path d="M310 130V190M310 145L340 118M310 175L340 202" stroke="#111" strokeWidth="5" fill="none" />
          <path d="M328 196l12 6-4-13" fill="#111" />
          <text x="348" y="112" className="svg-mono">C</text>
          <text x="348" y="222" className="svg-mono">E</text>
          <text x="262" y="150" className="svg-mono">B</text>
          <path d="M60 160H310" stroke={vin > 0.7 ? '#F500A5' : '#111'} strokeWidth="5" />
          <rect x="150" y="146" width="70" height="28" rx="6" fill="#F3D9A4" stroke="#111" strokeWidth="3" />
          <text x="185" y="198" textAnchor="middle" className="svg-mono">10 kΩ</text>
          <circle cx="50" cy="160" r="22" fill={vin > 0.7 ? '#F500A5' : '#fff'} stroke="#111" strokeWidth="3" />
          <text x="50" y="200" textAnchor="middle" className="svg-mono">{vin.toFixed(1)}V</text>
          <path d="M340 280V300H40" stroke="#111" strokeWidth="4" strokeDasharray="6 6" fill="none" />
          <text x="60" y="290" className="svg-mono">GROUND</text>
          {level > 0 && <path d="M340 110V120M340 200V210" stroke="#C6FF3D" strokeWidth="6" />}
        </svg>
      </div>
      <div className="exp-controls">
        <Slider label="Base signal (Vin)" value={vin} min={0} max={5} step={0.1} unit="V" onChange={change} format={(v) => v.toFixed(1)} />
        <div className="seg">
          <button onClick={() => change(0)}>Base OFF (0 V)</button>
          <button onClick={() => change(5)}>Base ON (5 V)</button>
        </div>
        <Readout label="TRANSISTOR STATE" value={state} tone={level >= 0.99 ? 'lime' : level > 0 ? 'yellow' : 'gray'}>
          Base current: {(ib * 1e6).toFixed(0)} µA → Collector current: {(ic * 1000).toFixed(1)} mA
        </Readout>
        <p className="explain">
          {vin <= 0.7
            ? 'Below about 0.7 V the base–emitter junction doesn’t conduct, so the switch is open and the motor stays still.'
            : `A tiny ${(ib * 1e6).toFixed(0)} µA into the base lets up to ${BETA}× more current flow from collector to emitter. That’s the magic: small signal, big effect.`}
        </p>
        <Goals items={[[seen.on, 'Turn the motor on with the base signal'], [seen.offAfter, 'Switch it off again']]} />
      </div>
    </div>
  );
}
