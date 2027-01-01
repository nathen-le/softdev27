import { useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

const tests = {
  power: 'Check the power cable & PSU switch',
  leds: 'Read the debug LEDs',
  temps: 'Check temperatures',
  look: 'Open the side panel and look',
};

const fixes = ['Flip the PSU switch to I', 'Reseat the RAM', 'Reseat the graphics card', 'Clean dust & fix the CPU fan', 'Buy a new monitor', 'Reinstall the operating system'];

const customers = [
  {
    id: 'sam',
    who: 'Customer #1 · Robotics club laptop-tower',
    symptom: '“I press the power button and… nothing. No lights, no fans.”',
    results: { power: 'Wall outlet works. PSU switch is set to O (off)!', leds: 'No debug LEDs light up at all.', temps: 'Can’t read — the PC won’t turn on.', look: 'Everything looks plugged in.' },
    fix: 'Flip the PSU switch to I',
    why: '“O” means off on a power supply switch. No power in → nothing happens. Always check power first.',
  },
  {
    id: 'ava',
    who: 'Customer #2 · Brand new gaming PC',
    symptom: '“Fans spin and lights glow, but the monitor says No Signal.”',
    results: { power: 'Power is fine — fans and lights are on.', leds: 'The DRAM debug LED is lit red.', temps: 'CPU 35 °C. Normal.', look: 'One RAM stick is sitting at a slight angle.' },
    fix: 'Reseat the RAM',
    why: 'The DRAM light points to memory, and the crooked stick confirms it. Reseating until the clips click fixes it.',
  },
  {
    id: 'kai',
    who: 'Customer #3 · Streamer’s PC',
    symptom: '“It works fine, but crashes after 10 minutes of gaming.”',
    results: { power: 'Power is fine.', leds: 'No debug LEDs — it boots normally.', temps: 'CPU hits 100 °C under load! 🔥', look: 'The CPU fan isn’t spinning and there’s dust everywhere.' },
    fix: 'Clean dust & fix the CPU fan',
    why: 'The CPU overheats and shuts down to protect itself. Clean the dust and get the fan spinning again.',
  },
];

export default function RepairPC({ done, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [ran, setRan] = useState({});
  const [fixed, setFixed] = useState(done ? customers.map((c) => c.id) : []);
  const [wrong, setWrong] = useState(null);
  const c = customers[idx];
  useCompletion(fixed.length === customers.length, done, onComplete);

  function runTest(k) {
    setRan((r) => ({ ...r, [c.id]: [...new Set([...(r[c.id] || []), k])] }));
  }
  function applyFix(f) {
    if (f === c.fix) {
      setFixed((x) => [...new Set([...x, c.id])]);
      setWrong(null);
    } else setWrong(f);
  }

  const isFixed = fixed.includes(c.id);
  return (
    <div className="repair">
      <div className="stage-tabs">
        {customers.map((cu, i) => (
          <button key={cu.id} className={idx === i ? 'on' : ''} onClick={() => { setIdx(i); setWrong(null); }}>
            {fixed.includes(cu.id) ? '✓ ' : ''}Ticket #{i + 1}
          </button>
        ))}
      </div>
      <div className="repair-grid">
        <div className="ticket">
          <p className="mono small">REPAIR TICKET</p>
          <h4>{c.who}</h4>
          <blockquote>{c.symptom}</blockquote>
          <p className="mono small muted">RUN DIAGNOSTICS</p>
          <div className="test-list">
            {Object.entries(tests).map(([k, t]) => (
              <div key={k} className="test">
                <button className="btn btn-sm btn-outline" onClick={() => runTest(k)}>{t}</button>
                {(ran[c.id] || []).includes(k) && <p className="test-result mono small">→ {c.results[k]}</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="ticket">
          <p className="mono small muted">APPLY A FIX</p>
          <div className="diag-btns">
            {fixes.map((f) => (
              <button key={f} className={`chip ${isFixed && f === c.fix ? 'placed' : ''} ${wrong === f ? 'wrong' : ''}`} disabled={isFixed} onClick={() => applyFix(f)}>{f}</button>
            ))}
          </div>
          {wrong && <div className="feedback bad"><strong>Didn’t help.</strong> The problem is still there. Run more diagnostics — change one thing at a time.</div>}
          {isFixed && (
            <div className="feedback good">
              <strong>✓ Fixed! The customer is thrilled.</strong>
              <p>{c.why}</p>
              {idx < customers.length - 1 && <button className="btn btn-sm btn-ink" onClick={() => setIdx(idx + 1)}>Next ticket →</button>}
            </div>
          )}
        </div>
      </div>
      <Goals items={[[fixed.length === customers.length, `Fix all three computers (${fixed.length}/3)`]]} />
    </div>
  );
}
