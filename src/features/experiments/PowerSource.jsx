import { useState } from 'react';
import { Goals } from '../../components/ui.jsx';

const sources = [1.5, 3, 5, 9, 12];
const devices = [
  { id: 'clock', name: 'Wall clock', need: 1.5, icon: '🕰️', why: 'A wall clock’s tiny motor is designed for one AA cell (1.5 V).' },
  { id: 'remote', name: 'TV remote', need: 3, icon: '📺', why: 'Remotes usually take two AA cells in series: 1.5 + 1.5 = 3 V.' },
  { id: 'usb', name: 'USB desk lamp', need: 5, icon: '💡', why: 'USB supplies 5 V — every USB gadget is built for it.' },
  { id: 'alarm', name: 'Smoke alarm', need: 9, icon: '🚨', why: 'Many smoke alarms use a single 9 V battery.' },
  { id: 'dashcam', name: 'Car dash-cam', need: 12, icon: '🚗', why: 'Car electrical systems run at about 12 V.' },
];

export default function PowerSource({ done, onComplete }) {
  const [deviceId, setDeviceId] = useState('clock');
  const [src, setSrc] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState(null);
  const [solved, setSolved] = useState(done ? devices.slice(0, 3).map((d) => d.id) : []);
  const device = devices.find((d) => d.id === deviceId);

  function connect() {
    if (src == null) return;
    let r;
    if (flipped) r = { tone: 'bad', title: 'Polarity reversed!', body: 'The + and − terminals are swapped. Current would try to flow backwards. This device has a protection diode so nothing happens — flip the battery around.' };
    else if (src < device.need) r = { tone: 'warn', title: 'Low voltage', body: `${src} V isn’t enough push for a ${device.need} V device. It flickers and won’t start properly.` };
    else if (src > device.need) r = { tone: 'bad', title: '⚠ Overvoltage!', body: `${src} V is ${Math.round((src / device.need) * 10) / 10}× what this device is designed for. Parts would overheat and could burn out. Pick a lower voltage.` };
    else {
      r = { tone: 'good', title: 'Perfect match!', body: `${src} V DC matches the ${device.need} V requirement. ${device.why}` };
      if (!solved.includes(device.id)) {
        const next = [...solved, device.id];
        setSolved(next);
        if (next.length >= 3 && !done) onComplete?.();
      }
    }
    setResult(r);
  }

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <p className="mono small muted">1. PICK A DEVICE</p>
        <div className="device-row">
          {devices.map((d) => (
            <button key={d.id} className={`device ${deviceId === d.id ? 'on' : ''} ${solved.includes(d.id) ? 'solved' : ''}`} onClick={() => { setDeviceId(d.id); setResult(null); }}>
              <span className="device-icon" aria-hidden="true">{d.icon}</span>
              <strong>{d.name}</strong>
              <span className="mono small">needs {d.need} V DC</span>
              {solved.includes(d.id) && <span className="device-check">✓</span>}
            </button>
          ))}
        </div>
        <p className="mono small muted">2. PICK A POWER SOURCE</p>
        <div className="battery-row">
          {sources.map((s) => (
            <button key={s} className={`batt ${src === s ? 'on' : ''}`} onClick={() => { setSrc(s); setResult(null); }} aria-label={`${s} volt DC source`}>
              <span className="batt-cap" />
              <span className="batt-body" style={{ height: 40 + s * 6 }}>
                <span className="batt-plus">{flipped ? '−' : '+'}</span>
                <span className="mono">{s}V</span>
                <span className="batt-minus">{flipped ? '+' : '−'}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="exp-controls">
        <div className={`hookup ${result?.tone || ''}`}>
          <div className="hookup-device">
            <span className={`device-icon big ${result?.tone === 'good' ? 'alive' : ''} ${result?.tone === 'bad' && !flipped ? 'smoke' : ''}`}>{device.icon}</span>
            <span className="mono small">{device.name} · {device.need} V</span>
          </div>
          <div className="hookup-wires">
            <span className="wire red">{flipped ? '−' : '+'}</span>
            <span className="wire black">{flipped ? '+' : '−'}</span>
          </div>
          <div className="mono">{src == null ? 'No source selected' : `${src} V DC source`}</div>
        </div>
        <label className="check">
          <input type="checkbox" checked={flipped} onChange={(e) => { setFlipped(e.target.checked); setResult(null); }} /> Flip battery (reverse polarity)
        </label>
        <button className="btn btn-ink" disabled={src == null} onClick={connect}>Connect ⚡</button>
        {result && (
          <div className={`feedback ${result.tone}`} role="status">
            <strong>{result.title}</strong>
            <p>{result.body}</p>
          </div>
        )}
        <Goals items={[[solved.length >= 1, 'Power device #1 correctly'], [solved.length >= 2, 'Power device #2 correctly'], [solved.length >= 3, 'Power device #3 correctly']]} />
      </div>
    </div>
  );
}
