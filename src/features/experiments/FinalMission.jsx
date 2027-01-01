import { useState } from 'react';
import { Goals, Slider, useCompletion } from '../../components/ui.jsx';
import { GateSymbol } from './LogicGates.jsx';

const CODE = [0, 1, 1, 0, 1, 0, 0, 1];
const CODE_VAL = 105;

export default function FinalMission({ done, onComplete }) {
  const [stage, setStage] = useState(done ? 4 : 0);
  const [code, setCode] = useState('');
  const [r, setR] = useState(600);
  const [gate, setGate] = useState(null);
  const [ram, setRam] = useState(null);
  const [psu, setPsu] = useState(null);
  const [err, setErr] = useState('');
  useCompletion(stage >= 4, done, onComplete);

  const ma = (12 / r) * 1000;
  const advance = () => { setErr(''); setStage((s) => s + 1); };

  const stages = ['Access code', 'Restore power', 'Door logic', 'Rebuild computer'];
  return (
    <div className="mission">
      <div className="station">
        {stages.map((s, i) => (
          <div key={s} className={`station-light ${stage > i ? 'on' : stage === i ? 'now' : ''}`}>
            <span className="mono small">0{i + 1}</span> {s}
          </div>
        ))}
      </div>
      <div className="mission-card">
        {stage === 0 && (
          <>
            <p className="mono small">STAGE 1 · BINARY</p>
            <h3>The keypad shows a binary access code. Enter it in decimal.</h3>
            <div className="bits static">
              {CODE.map((b, i) => (
                <span key={i} className={`bit ${b ? 'on' : ''}`}><span className="bit-led" /><span className="bit-val mono">{b}</span><span className="bit-place mono">{2 ** (7 - i)}</span></span>
              ))}
            </div>
            <div className="calc-row">
              <input className="big-input mono" value={code} inputMode="numeric" onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} aria-label="Decimal code" />
              <button className="btn btn-ink" onClick={() => (Number(code) === CODE_VAL ? advance() : setErr('ACCESS DENIED. Add the place values of the 1s.'))}>Enter</button>
            </div>
          </>
        )}
        {stage === 1 && (
          <>
            <p className="mono small">STAGE 2 · OHM’S LAW</p>
            <h3>The 12 V backup supply must deliver exactly 40 mA to the control board.</h3>
            <Slider label="Resistor" value={r} min={100} max={1000} step={50} unit="Ω" onChange={setR} />
            <p className="mono">I = 12 ÷ {r} = <strong>{ma.toFixed(1)} mA</strong></p>
            <button className="btn btn-ink" onClick={() => (Math.abs(ma - 40) < 0.1 ? advance() : setErr(ma > 40 ? 'Too much current — more resistance.' : 'Not enough current — less resistance.'))}>Connect</button>
          </>
        )}
        {stage === 2 && (
          <>
            <p className="mono small">STAGE 3 · LOGIC</p>
            <h3>The lab door must open only when the badge is valid AND the fingerprint matches. Which gate?</h3>
            <div className="gate-pick">
              {['AND', 'OR', 'NOT', 'XOR'].map((g) => (
                <button key={g} className={`gate-btn ${gate === g ? 'on' : ''}`} onClick={() => setGate(g)}>
                  <svg viewBox="-20 -5 130 90" width="110"><GateSymbol type={g} /></svg>
                </button>
              ))}
            </div>
            <button className="btn btn-ink" disabled={!gate} onClick={() => (gate === 'AND' ? advance() : setErr(`With ${gate}, the door would open at the wrong times. Both conditions must be true.`))}>Install gate</button>
          </>
        )}
        {stage === 3 && (
          <>
            <p className="mono small">STAGE 4 · HARDWARE</p>
            <h3>The station board is AM5 with DDR5. CPU 105 W + GPU 170 W + 100 W other. Choose parts.</h3>
            <p className="mono small muted">MEMORY</p>
            <div className="seg">
              {['DDR4 16 GB', 'DDR5 32 GB'].map((x) => <button key={x} className={ram === x ? 'on' : ''} onClick={() => setRam(x)}>{x}</button>)}
            </div>
            <p className="mono small muted">POWER SUPPLY (with 20% headroom)</p>
            <div className="seg">
              {['350 W', '400 W', '550 W'].map((x) => <button key={x} className={psu === x ? 'on' : ''} onClick={() => setPsu(x)}>{x}</button>)}
            </div>
            <button
              className="btn btn-ink"
              disabled={!ram || !psu}
              onClick={() => {
                if (ram !== 'DDR5 32 GB') return setErr('The board only accepts DDR5.');
                if (psu !== '550 W') return setErr('(105 + 170 + 100) × 1.2 = 450 W minimum. Pick a supply that covers it.');
                advance();
              }}
            >
              Boot station
            </button>
          </>
        )}
        {stage >= 4 && (
          <div className="mission-win">
            <p className="mono small">MISSION COMPLETE</p>
            <h3>🚀 The station is back online. You’re officially a CircuitCraft engineer.</h3>
            <p>Binary, Ohm’s law, logic gates and hardware compatibility — all in one mission.</p>
            <button className="btn btn-sm btn-outline" onClick={() => setStage(0)}>Replay mission</button>
          </div>
        )}
        {err && <div className="feedback bad" role="status">{err}</div>}
      </div>
      <Goals items={stages.map((s, i) => [stage > i, `Stage ${i + 1}: ${s}`])} />
    </div>
  );
}
