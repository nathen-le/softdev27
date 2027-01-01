import { useState } from 'react';
import { Goals, Readout, Slider, useCompletion } from '../../components/ui.jsx';

const SUPPLY = 5;
const colors = {
  red: { name: 'Red', vf: 2.0, hex: '#FF3B3B' },
  pink: { name: 'Pink', vf: 3.0, hex: '#F500A5' },
  green: { name: 'Green', vf: 2.2, hex: '#2BD96B' },
  blue: { name: 'Blue', vf: 3.0, hex: '#3B7BFF' },
};

export default function LEDLab({ done, onComplete }) {
  const [r, setR] = useState(330);
  const [polarity, setPolarity] = useState(true);
  const [color, setColor] = useState('red');
  const [fried, setFried] = useState(false);
  const c = colors[color];
  const ma = polarity && !fried ? Math.max(0, ((SUPPLY - c.vf) / r) * 1000) : 0;
  const brightness = Math.min(1, ma / 20);
  const safe = ma >= 10 && ma <= 20 && polarity && !fried;
  useCompletion(safe, done, onComplete);

  function onR(nr) {
    setR(nr);
    const next = polarity ? ((SUPPLY - c.vf) / nr) * 1000 : 0;
    if (next > 45) setFried(true);
  }

  let tone = 'gray';
  let msg = 'LED is off.';
  if (fried) { tone = 'red'; msg = '💥 POP! Way too much current burned out the LED. Increase the resistance and replace it.'; }
  else if (!polarity) { msg = 'The LED is reversed: cathode faces +. A diode blocks current this way, so it stays dark.'; }
  else if (ma > 20) { tone = 'red'; msg = 'Too much current! Above 20 mA this LED is overheating. Add resistance before it pops.'; }
  else if (ma >= 10) { tone = 'lime'; msg = 'LED operating within the modeled current limit.'; }
  else if (ma > 0) { tone = 'yellow'; msg = 'Safe, but dim. You can lower the resistance a little.'; }

  return (
    <div className="exp-grid">
      <div className="exp-stage led-stage">
        <svg viewBox="0 0 200 230" className="led-svg" role="img" aria-label={`${c.name} LED, ${ma.toFixed(1)} milliamps`}>
          <defs>
            <radialGradient id="glow">
              <stop offset="0" stopColor={c.hex} stopOpacity=".9" />
              <stop offset="1" stopColor={c.hex} stopOpacity="0" />
            </radialGradient>
          </defs>
          {!fried && <circle cx="100" cy="80" r={40 + brightness * 60} fill="url(#glow)" opacity={brightness} />}
          <g transform={polarity ? '' : 'translate(200 0) scale(-1 1)'}>
            <line x1="80" y1="140" x2="80" y2="205" stroke="#777" strokeWidth="7" />
            <line x1="120" y1="140" x2="120" y2="185" stroke="#777" strokeWidth="7" />
          </g>
          <path d="M62 140V78a38 38 0 0 1 76 0v62z" fill={fried ? '#555' : c.hex} fillOpacity={fried ? 1 : 0.55 + brightness * 0.45} stroke="#111" strokeWidth="4" />
          <rect x="52" y="134" width="96" height="14" rx="3" fill={fried ? '#444' : c.hex} stroke="#111" strokeWidth="4" />
          {fried && <path d="M80 60l40 40M120 60l-40 40" stroke="#111" strokeWidth="6" strokeLinecap="round" />}
          <text x={polarity ? 80 : 120} y="224" textAnchor="middle" fontWeight="800" fontSize="18">+</text>
          <text x={polarity ? 120 : 80} y="200" textAnchor="middle" fontWeight="800" fontSize="18">−</text>
        </svg>
        <p className="mono small muted">Idealized: {SUPPLY} V supply, {c.vf} V forward voltage, 20 mA max modeled current.</p>
      </div>
      <div className="exp-controls">
        <div className="seg">
          {Object.entries(colors).map(([k, v]) => (
            <button key={k} className={color === k ? 'on' : ''} onClick={() => { setColor(k); setFried(false); }}>
              <i className="swatch" style={{ background: v.hex }} /> {v.name}
            </button>
          ))}
        </div>
        <Slider label="Resistance" value={r} min={20} max={1000} step={10} unit="Ω" onChange={onR} />
        <label className="check big">
          <input type="checkbox" checked={polarity} onChange={(e) => setPolarity(e.target.checked)} /> Correct LED polarity (long leg to +)
        </label>
        <Readout label="LED CURRENT" value={`${ma.toFixed(1)} mA`} tone={tone}>{msg}</Readout>
        <p className="formula mono">I = ({SUPPLY} − {c.vf}) ÷ {r} = {(((SUPPLY - c.vf) / r) * 1000).toFixed(1)} mA</p>
        {fried && <button className="btn btn-outline btn-sm" onClick={() => { setFried(false); setR(330); }}>Replace LED</button>}
        <p className="small muted">Real LEDs vary — always check the datasheet for forward voltage and maximum current.</p>
        <Goals items={[[polarity && !fried, 'Connect the LED with correct polarity'], [safe, 'Get the current between 10 and 20 mA']]} />
      </div>
    </div>
  );
}
