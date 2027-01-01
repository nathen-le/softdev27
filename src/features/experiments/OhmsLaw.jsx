import { useMemo, useState } from 'react';
import { Goals, Readout, Slider, useCompletion } from '../../components/ui.jsx';

function newTarget(exclude) {
  const opts = [];
  for (let v = 1; v <= 12; v += 1) {
    for (let r = 100; r <= 1000; r += 50) {
      const ma = (v / r) * 1000;
      if (Number.isInteger(ma) && ma >= 5 && ma <= 80) opts.push(ma);
    }
  }
  const uniq = [...new Set(opts)].filter((x) => x !== exclude);
  return uniq[Math.floor(Math.random() * uniq.length)];
}

function Calculator() {
  const [mode, setMode] = useState('I');
  const [a, setA] = useState('9');
  const [b, setB] = useState('300');
  const labels = {
    I: ['Voltage (V)', 'Resistance (Ω)', 'Current', (x, y) => x / y, 'I = V ÷ R', (x) => `${(x * 1000).toFixed(2)} mA (${x.toFixed(4)} A)`],
    V: ['Current (mA)', 'Resistance (Ω)', 'Voltage', (x, y) => (x / 1000) * y, 'V = I × R', (x) => `${x.toFixed(2)} V`],
    R: ['Voltage (V)', 'Current (mA)', 'Resistance', (x, y) => x / (y / 1000), 'R = V ÷ I', (x) => `${x.toFixed(1)} Ω`],
  }[mode];
  const x = parseFloat(a);
  const y = parseFloat(b);
  const valid = !Number.isNaN(x) && !Number.isNaN(y) && y !== 0;
  const out = valid ? labels[3](x, y) : null;
  return (
    <div className="calc">
      <div className="seg">
        {[['I', 'Calculate current'], ['V', 'Calculate voltage'], ['R', 'Calculate resistance']].map(([k, t]) => (
          <button key={k} className={mode === k ? 'on' : ''} onClick={() => setMode(k)}>{t}</button>
        ))}
      </div>
      <div className="calc-row">
        <label>{labels[0]}<input value={a} inputMode="decimal" onChange={(e) => setA(e.target.value)} /></label>
        <label>{labels[1]}<input value={b} inputMode="decimal" onChange={(e) => setB(e.target.value)} /></label>
      </div>
      <Readout label={`${labels[2].toUpperCase()} · ${labels[4]}`} value={valid ? labels[5](out) : '—'} tone="lime">
        {valid && mode === 'V' && <>Step 1: {x} mA = {(x / 1000).toFixed(3)} A. Step 2: {(x / 1000).toFixed(3)} × {y} = {out.toFixed(2)} V</>}
        {valid && mode === 'R' && <>Step 1: {y} mA = {(y / 1000).toFixed(3)} A. Step 2: {x} ÷ {(y / 1000).toFixed(3)} = {out.toFixed(1)} Ω</>}
        {valid && mode === 'I' && <>{x} ÷ {y} = {out.toFixed(4)} A → × 1000 = {(out * 1000).toFixed(2)} mA</>}
      </Readout>
    </div>
  );
}

export default function OhmsLaw({ done, onComplete }) {
  const [target, setTarget] = useState(() => newTarget());
  const [v, setV] = useState(6);
  const [r, setR] = useState(300);
  const [solved, setSolved] = useState(0);
  const [flash, setFlash] = useState(false);
  const ma = (v / r) * 1000;
  const hit = Math.abs(ma - target) < 0.05;
  useCompletion(solved >= 2, done, onComplete);

  const hint = useMemo(() => {
    if (hit) return 'Bullseye! Lock it in.';
    return ma < target ? 'Too little current → more voltage or less resistance.' : 'Too much current → less voltage or more resistance.';
  }, [hit, ma, target]);

  function lock() {
    if (!hit) return;
    setSolved((s) => s + 1);
    setFlash(true);
    setTimeout(() => {
      setFlash(false);
      setTarget((t) => newTarget(t));
    }, 900);
  }

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <div className={`target-card ${flash ? 'flash' : ''}`}>
          <p className="mono small">TARGET CHALLENGE {Math.min(solved + 1, 99)}</p>
          <p>Adjust the circuit to produce exactly <strong>{target} mA</strong>.</p>
          <Slider label="Voltage" value={v} min={1} max={12} step={1} unit="V" onChange={setV} />
          <Slider label="Resistance" value={r} min={100} max={1000} step={50} unit="Ω" onChange={setR} />
          <Readout label="CURRENT OUTPUT" value={`${ma.toFixed(2)} mA`} tone={hit ? 'lime' : 'blue'}>
            {hint}
          </Readout>
          <button className="btn btn-ink" disabled={!hit} onClick={lock}>Lock it in ✓</button>
          <p className="mono small muted">Solved: {solved}</p>
        </div>
      </div>
      <div className="exp-controls">
        <p className="mono small muted">OHM’S LAW CALCULATOR</p>
        <div className="vir-triangle" aria-hidden="true">
          <span className="t-v">V</span>
          <span className="t-i">I</span>
          <span className="t-r">R</span>
        </div>
        <Calculator />
        <Goals items={[[solved >= 1, 'Solve target challenge #1'], [solved >= 2, 'Solve target challenge #2']]} />
      </div>
    </div>
  );
}
