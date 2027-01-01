import { useRememberLab } from '../../lib/useRememberLab.js';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GATES, GateSymbol } from '../experiments/LogicGates.jsx';
import { useProgress } from '../../context/ProgressContext.jsx';

const CHOICES = ['AND', 'OR', 'XOR', 'NAND'];

const puzzles = [
  { id: 'alarm', title: 'The Burglar Alarm', story: 'The alarm sounds when the door is open AND the system is armed — or any time the panic button is pressed.', inputs: ['Door open', 'Armed', 'Panic'], target: (a, b, c) => (a & b) | c, solution: ['AND', 'OR'] },
  { id: 'vending', title: 'The Vending Machine', story: 'It drops a snack if you insert coin 1 OR coin 2, AND the item is in stock.', inputs: ['Coin 1', 'Coin 2', 'In stock'], target: (a, b, c) => (a | b) & c, solution: ['OR', 'AND'] },
  { id: 'hallway', title: 'The Hallway Light', story: 'Flipping either hallway switch changes the light (switches are DIFFERENT → on) — but only if the main breaker is on.', inputs: ['Switch 1', 'Switch 2', 'Breaker'], target: (a, b, c) => (a ^ b) & c, solution: ['XOR', 'AND'] },
  { id: 'warning', title: 'The Warning Lamp', story: 'A warning lamp stays ON unless sensor 1 AND sensor 2 are OK AND the system is ready.', inputs: ['Sensor 1 OK', 'Sensor 2 OK', 'Ready'], target: (a, b, c) => 1 - ((a & b) & c), solution: ['AND', 'NAND'] },
];

const rows = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [(n >> 2) & 1, (n >> 1) & 1, n & 1]);

export default function LogicLab() {
  useRememberLab('/labs/logic', 'Logic Lab');
  const { setFlag } = useProgress();
  const [pi, setPi] = useState(0);
  const [g1, setG1] = useState('AND');
  const [g2, setG2] = useState('AND');
  const [inp, setInp] = useState([0, 0, 0]);
  const [solved, setSolved] = useState({});
  const p = puzzles[pi];

  const out = (a, b, c) => GATES[g2].fn(GATES[g1].fn(a, b), c);
  const matches = useMemo(() => rows.map(([a, b, c]) => out(a, b, c) === p.target(a, b, c)), [g1, g2, pi]);
  const allMatch = matches.every(Boolean);
  const [a, b, c] = inp;
  const mid = GATES[g1].fn(a, b);
  const o = GATES[g2].fn(mid, c);

  function check() {
    if (allMatch && !solved[p.id]) {
      setSolved((s) => ({ ...s, [p.id]: true }));
      setFlag('logicLab');
    }
  }

  return (
    <div className="page container lab-page">
      <header className="lab-head">
        <div>
          <p className="kicker mono">LAB 02 · LOGIC LAB</p>
          <h1 className="display-2">Wire the logic. Save the day.</h1>
          <p className="muted">Each machine has two empty gate sockets. Choose the right gates so the output matches what the machine should do — for every possible input.</p>
        </div>
        <Link to="/labs" className="btn btn-outline btn-sm">← All labs</Link>
      </header>
      <div className="stage-tabs">
        {puzzles.map((pz, i) => (
          <button key={pz.id} className={pi === i ? 'on' : ''} onClick={() => { setPi(i); setG1('AND'); setG2('AND'); }}>
            {solved[pz.id] ? '✓ ' : ''}{pz.title}
          </button>
        ))}
      </div>
      <div className="logic-lab">
        <div className="panel">
          <p className="brief"><strong>{p.title}.</strong> {p.story}</p>
          <svg viewBox="0 0 640 300" className="gate-svg" role="img" aria-label="Two-gate logic circuit">
            {p.inputs.map((name, i) => {
              const y = [60, 140, 230][i];
              return (
                <g key={name} onClick={() => setInp((s) => s.map((v, k) => (k === i ? 1 - v : v)))} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={`${name} = ${inp[i]}`}>
                  <rect x="10" y={y - 20} width="60" height="40" rx="20" fill={inp[i] ? '#C6FF3D' : '#ddd'} stroke="#111" strokeWidth="3" />
                  <circle cx={inp[i] ? 50 : 30} cy={y} r="14" fill="#111" />
                  <text x="80" y={y - 24} className="svg-mono">{name} = {inp[i]}</text>
                </g>
              );
            })}
            <path d="M70 60H150V80H190M70 140H150V120H190" stroke="#111" strokeWidth="4" fill="none" />
            <GateSymbol type={g1} x={190} y={60} out={mid} />
            <path d="M290 100H350V160H390M70 230H350V200H390" stroke="#111" strokeWidth="4" fill="none" />
            <text x="300" y="92" className="svg-mono">{mid}</text>
            <GateSymbol type={g2} x={390} y={140} out={o} />
            <path d="M490 180H560" stroke="#111" strokeWidth="4" />
            <circle cx="590" cy="180" r="28" fill={o ? '#FFE066' : '#F0EDE4'} stroke="#111" strokeWidth="4" style={{ filter: o ? 'drop-shadow(0 0 14px #FFE066)' : 'none' }} />
            <text x="590" y="187" textAnchor="middle" fontWeight="800" fontFamily="JetBrains Mono">{o}</text>
          </svg>
          <div className="socket-pick">
            {[['Socket 1', g1, setG1], ['Socket 2', g2, setG2]].map(([label, val, set]) => (
              <div key={label}>
                <p className="mono small muted">{label.toUpperCase()}</p>
                <div className="seg">
                  {CHOICES.map((cname) => <button key={cname} className={val === cname ? 'on' : ''} onClick={() => set(cname)}>{cname}</button>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <table className="truth">
            <caption className="mono small">TRUTH TABLE · {matches.filter(Boolean).length}/8 rows match</caption>
            <thead>
              <tr><th>A</th><th>B</th><th>C</th><th>Should be</th><th>Yours</th></tr>
            </thead>
            <tbody>
              {rows.map(([ra, rb, rc], i) => (
                <tr key={i} className={`${matches[i] ? 'match' : 'nomatch'} ${ra === a && rb === b && rc === c ? 'now' : ''}`}>
                  <td>{ra}</td><td>{rb}</td><td>{rc}</td><td>{p.target(ra, rb, rc)}</td><td>{out(ra, rb, rc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-ink" onClick={check}>Test the machine</button>
          {solved[p.id] ? (
            <div className="feedback good"><strong>✓ Solved!</strong> Every row matches.</div>
          ) : (
            !allMatch && <p className="small muted">Rows in red don’t match yet. Try different gates.</p>
          )}
        </div>
      </div>
    </div>
  );
}
