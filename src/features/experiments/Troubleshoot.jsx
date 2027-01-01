import { useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

const diagnoses = ['Open circuit', 'Short circuit', 'Reversed polarity', 'Dead battery'];

const cases = [
  {
    id: 'a',
    title: 'Circuit A',
    symptom: 'Bulb is off. Battery is cool. Meter across battery: 9.0 V.',
    answer: 'Open circuit',
    why: 'The battery is fine, but there’s a gap in the bottom wire. No complete loop → no current.',
    draw: (fixed) => (
      <>
        <path d={fixed ? 'M40 40H200V150H40Z' : 'M40 40H200V150H130M90 150H40V40'} fill="none" stroke="#111" strokeWidth="5" />
        {!fixed && <circle cx="110" cy="150" r="16" fill="none" stroke="#E74132" strokeWidth="3" strokeDasharray="4 3" />}
      </>
    ),
    bulb: true,
  },
  {
    id: 'b',
    title: 'Circuit B',
    symptom: 'Bulb is off. A wire is HOT and the battery drains fast.',
    answer: 'Short circuit',
    why: 'A wire connects straight across the bulb, so current takes the zero-resistance shortcut and skips the bulb.',
    draw: (fixed) => (
      <>
        <path d="M40 40H200V150H40Z" fill="none" stroke="#111" strokeWidth="5" />
        {!fixed && <path d="M170 40C150 90 150 100 200 130" fill="none" stroke="#E74132" strokeWidth="5" />}
      </>
    ),
    bulb: true,
  },
  {
    id: 'c',
    title: 'Circuit C',
    symptom: 'LED is dark. Battery 9.0 V. Resistor is the right value. Current: 0 mA.',
    answer: 'Reversed polarity',
    why: 'The LED’s cathode faces +. LEDs are one-way valves; flip it around.',
    draw: (fixed) => (
      <>
        <path d="M40 40H200V150H40Z" fill="none" stroke="#111" strokeWidth="5" />
        <g transform={`translate(200 95) rotate(${fixed ? 90 : -90})`}>
          <path d="M-14 -10H14L0 12Z" fill="#F0A3D0" stroke="#111" strokeWidth="3" />
          <path d="M-14 12H14" stroke="#111" strokeWidth="3" />
        </g>
      </>
    ),
    led: true,
  },
  {
    id: 'd',
    title: 'Circuit D',
    symptom: 'Bulb is off. All wires connected. Meter across battery: 0.2 V.',
    answer: 'Dead battery',
    why: 'A healthy battery reads near its rated voltage. 0.2 V means it’s flat — replace it.',
    draw: () => <path d="M40 40H200V150H40Z" fill="none" stroke="#111" strokeWidth="5" />,
    bulb: true,
    deadBattery: true,
  },
];

function Schematic({ c, fixed }) {
  const lit = fixed;
  return (
    <svg viewBox="0 0 240 190" className="schem" role="img" aria-label={`${c.title} schematic`}>
      {c.draw(fixed)}
      <g transform="translate(40 95)">
        <rect x="-16" y="-24" width="32" height="48" fill="#F0EDE4" />
        <path d="M-16 -8H16M-9 4H9" stroke="#111" strokeWidth="4" />
        <text x="-26" y="-10" fontSize="14" fontWeight="800">+</text>
        <text x="22" y="30" className="svg-mono">{c.deadBattery && !fixed ? '0.2V' : '9V'}</text>
      </g>
      {c.bulb && (
        <g transform="translate(120 40)">
          <circle r="18" fill={lit ? '#FFE066' : '#F0EDE4'} stroke="#111" strokeWidth="3" style={{ filter: lit ? 'drop-shadow(0 0 10px #FFE066)' : 'none' }} />
          <path d="M-12 -12L12 12M12 -12L-12 12" stroke="#111" strokeWidth="2.5" />
        </g>
      )}
      {c.led && (
        <>
          <g transform="translate(120 40)">
            <rect x="-22" y="-8" width="44" height="16" fill="#F0EDE4" stroke="#111" strokeWidth="3" />
          </g>
          {lit && <circle cx="200" cy="95" r="22" fill="#F500A5" opacity=".3" />}
        </>
      )}
    </svg>
  );
}

export default function Troubleshoot({ done, onComplete }) {
  const [answers, setAnswers] = useState(() => (done ? Object.fromEntries(cases.map((c) => [c.id, c.answer])) : {}));
  const [wrong, setWrong] = useState({});
  const solvedCount = cases.filter((c) => answers[c.id] === c.answer).length;
  useCompletion(solvedCount === cases.length, done, onComplete);

  function pick(c, d) {
    if (answers[c.id] === c.answer) return;
    if (d === c.answer) setAnswers((a) => ({ ...a, [c.id]: d }));
    else {
      setWrong((w) => ({ ...w, [c.id]: d }));
      setTimeout(() => setWrong((w) => ({ ...w, [c.id]: null })), 1400);
    }
  }

  return (
    <div>
      <div className="trouble-grid">
        {cases.map((c) => {
          const ok = answers[c.id] === c.answer;
          return (
            <div key={c.id} className={`trouble-card ${ok ? 'ok' : ''}`}>
              <div className="trouble-head">
                <strong>{c.title}</strong>
                {ok && <span className="mono small">✓ FIXED</span>}
              </div>
              <Schematic c={c} fixed={ok} />
              <p className="small"><strong>Symptoms:</strong> {c.symptom}</p>
              <div className="diag-btns">
                {diagnoses.map((d) => (
                  <button key={d} className={`chip ${ok && d === c.answer ? 'placed' : ''} ${wrong[c.id] === d ? 'wrong' : ''}`} disabled={ok} onClick={() => pick(c, d)}>
                    {d}
                  </button>
                ))}
              </div>
              {wrong[c.id] && <p className="small bad-text">Not that — reread the symptoms.</p>}
              {ok && <p className="small ok-note">{c.why}</p>}
            </div>
          );
        })}
      </div>
      <Goals items={[[solvedCount === cases.length, `Diagnose all four circuits (${solvedCount}/4)`]]} />
    </div>
  );
}
