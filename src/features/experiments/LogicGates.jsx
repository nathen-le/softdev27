import { useEffect, useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

export const GATES = {
  AND: { inputs: 2, fn: (a, b) => a & b, rule: 'Output is 1 only when BOTH inputs are 1.' },
  OR: { inputs: 2, fn: (a, b) => a | b, rule: 'Output is 1 when AT LEAST ONE input is 1.' },
  NOT: { inputs: 1, fn: (a) => 1 - a, rule: 'Output is the OPPOSITE of the input.' },
  NAND: { inputs: 2, fn: (a, b) => 1 - (a & b), rule: 'NOT-AND: 0 only when both inputs are 1.', bonus: true },
  XOR: { inputs: 2, fn: (a, b) => a ^ b, rule: 'Exclusive OR: 1 when the inputs are DIFFERENT.', bonus: true },
};

export function GateSymbol({ type, x = 0, y = 0, out = 0 }) {
  const fill = out ? '#C6FF3D' : '#F0EDE4';
  const s = { stroke: '#111', strokeWidth: 4, strokeLinejoin: 'round' };
  let body;
  if (type === 'AND' || type === 'NAND') body = <path d="M0 0H40A40 40 0 0 1 40 80H0Z" fill={fill} {...s} />;
  else if (type === 'NOT') body = <path d="M0 0L70 40L0 80Z" fill={fill} {...s} />;
  else
    body = (
      <>
        {type === 'XOR' && <path d="M-12 0Q12 40 -12 80" fill="none" {...s} />}
        <path d="M0 0Q60 0 90 40Q60 80 0 80Q24 40 0 0Z" fill={fill} {...s} />
      </>
    );
  const bubble = type === 'NAND' || type === 'NOT';
  return (
    <g transform={`translate(${x} ${y})`}>
      {body}
      {bubble && <circle cx={type === 'NOT' ? 78 : 88} cy="40" r="8" fill="#fff" {...s} />}
      <text x={type === 'NOT' ? 22 : 34} y="46" fontFamily="JetBrains Mono" fontWeight="700" fontSize="14">{type}</text>
    </g>
  );
}

export default function LogicGates({ done, onComplete }) {
  const [gate, setGate] = useState('AND');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [tested, setTested] = useState(() => {
    if (!done) return {};
    const t = {};
    ['AND', 'OR', 'NOT'].forEach((g) => {
      const rows = GATES[g].inputs === 1 ? ['0', '1'] : ['00', '01', '10', '11'];
      rows.forEach((r) => (t[`${g}:${r}`] = true));
    });
    return t;
  });
  const g = GATES[gate];
  const out = g.inputs === 1 ? g.fn(a) : g.fn(a, b);

  useEffect(() => {
    const key = g.inputs === 1 ? `${gate}:${a}` : `${gate}:${a}${b}`;
    setTested((t) => (t[key] ? t : { ...t, [key]: true }));
  }, [gate, a, b]);

  function set(na, nb) {
    setA(na);
    setB(nb);
  }

  const rows = g.inputs === 1 ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
  const progressFor = (name) => {
    const gg = GATES[name];
    const rs = gg.inputs === 1 ? ['0', '1'] : ['00', '01', '10', '11'];
    return [rs.filter((r) => tested[`${name}:${r}`]).length, rs.length];
  };
  const coreDone = ['AND', 'OR', 'NOT'].every((n) => {
    const [x, y] = progressFor(n);
    return x === y;
  });
  useCompletion(coreDone, done, onComplete);

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <div className="seg">
          {Object.keys(GATES).map((k) => (
            <button key={k} className={gate === k ? 'on' : ''} onClick={() => { setGate(k); setA(0); setB(0); }}>
              {k}{GATES[k].bonus ? ' ★' : ''}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 520 220" className="gate-svg" role="img" aria-label={`${gate} gate, output ${out}`}>
          <g onClick={() => set(1 - a, b)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={`Input A is ${a}`} onKeyDown={(e) => e.key === 'Enter' && set(1 - a, b)}>
            <rect x="20" y={g.inputs === 1 ? 86 : 46} width="70" height="48" rx="24" fill={a ? '#C6FF3D' : '#ddd'} stroke="#111" strokeWidth="3" />
            <circle cx={a ? 66 : 44} cy={g.inputs === 1 ? 110 : 70} r="18" fill="#111" style={{ transition: 'cx .15s' }} />
            <text x="10" y={g.inputs === 1 ? 80 : 40} className="svg-mono">A = {a}</text>
          </g>
          {g.inputs === 2 && (
            <g onClick={() => set(a, 1 - b)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={`Input B is ${b}`} onKeyDown={(e) => e.key === 'Enter' && set(a, 1 - b)}>
              <rect x="20" y="136" width="70" height="48" rx="24" fill={b ? '#C6FF3D' : '#ddd'} stroke="#111" strokeWidth="3" />
              <circle cx={b ? 66 : 44} cy="160" r="18" fill="#111" style={{ transition: 'cx .15s' }} />
              <text x="10" y="206" className="svg-mono">B = {b}</text>
            </g>
          )}
          <path d={g.inputs === 1 ? 'M90 110H220' : 'M90 70H220M90 160H220'} stroke={a || b ? '#111' : '#999'} strokeWidth="5" fill="none" />
          <path d={g.inputs === 1 ? 'M90 110H220' : 'M90 70H150V90H220'} stroke={a ? '#C6FF3D' : 'transparent'} strokeWidth="3" fill="none" />
          {g.inputs === 2 && <path d="M90 160H150V130H220" stroke={b ? '#C6FF3D' : 'transparent'} strokeWidth="3" fill="none" />}
          {g.inputs === 2 && <path d="M150 70V90H220M150 160V130H220" stroke="#111" strokeWidth="5" fill="none" />}
          <GateSymbol type={gate} x={220} y={70} out={out} />
          <path d="M318 110H400" stroke="#111" strokeWidth="5" />
          <circle cx="440" cy="110" r="36" fill={out ? '#FFE066' : '#F0EDE4'} stroke="#111" strokeWidth="4" style={{ filter: out ? 'drop-shadow(0 0 18px #FFE066)' : 'none' }} />
          <text x="440" y="117" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700" fontSize="20">{out}</text>
        </svg>
        <p className="explain">{g.rule} Click the switches to change the inputs.</p>
      </div>
      <div className="exp-controls">
        <table className="truth">
          <caption className="mono small">{gate} TRUTH TABLE</caption>
          <thead>
            <tr>
              <th>A</th>
              {g.inputs === 2 && <th>B</th>}
              <th>OUT</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const key = `${gate}:${r.join('')}`;
              const isNow = r[0] === a && (g.inputs === 1 || r[1] === b);
              return (
                <tr key={key} className={isNow ? 'now' : ''}>
                  {r.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                  <td>{tested[key] ? (g.inputs === 1 ? g.fn(r[0]) : g.fn(r[0], r[1])) : '?'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <Goals
          items={['AND', 'OR', 'NOT'].map((n) => {
            const [x, y] = progressFor(n);
            return [x === y, `Test every row of ${n} (${x}/${y})`];
          })}
        />
      </div>
    </div>
  );
}
