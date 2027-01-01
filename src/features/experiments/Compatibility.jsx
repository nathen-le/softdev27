import { useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

export const catalog = {
  cpu: [
    { id: 'c1', name: 'Nova 7 CPU', spec: 'Socket AM5 · 105 W', socket: 'AM5', watts: 105 },
    { id: 'c2', name: 'Vertex 14 CPU', spec: 'Socket LGA1700 · 125 W', socket: 'LGA1700', watts: 125 },
  ],
  board: [
    { id: 'b1', name: 'Atlas X board', spec: 'AM5 · DDR5 · ATX', socket: 'AM5', ram: 'DDR5', size: 'ATX' },
    { id: 'b2', name: 'Pebble board', spec: 'AM5 · DDR5 · mini-ITX', socket: 'AM5', ram: 'DDR5', size: 'ITX' },
    { id: 'b3', name: 'Harbor board', spec: 'LGA1700 · DDR4 · micro-ATX', socket: 'LGA1700', ram: 'DDR4', size: 'mATX' },
  ],
  ram: [
    { id: 'r1', name: '16 GB kit', spec: 'DDR4-3200', type: 'DDR4' },
    { id: 'r2', name: '32 GB kit', spec: 'DDR5-6000', type: 'DDR5' },
  ],
  gpu: [
    { id: 'g1', name: 'Swift 60 GPU', spec: '170 W · 240 mm long', watts: 170, len: 240 },
    { id: 'g2', name: 'Titan 90 GPU', spec: '320 W · 330 mm long', watts: 320, len: 330 },
  ],
  psu: [
    { id: 'p1', name: '450 W PSU', spec: 'Bronze', watts: 450 },
    { id: 'p2', name: '650 W PSU', spec: 'Gold', watts: 650 },
    { id: 'p3', name: '850 W PSU', spec: 'Gold', watts: 850 },
  ],
  case: [
    { id: 'k1', name: 'Cube mini case', spec: 'Fits mini-ITX · GPU ≤ 280 mm', fits: ['ITX'], maxGpu: 280 },
    { id: 'k2', name: 'Tower mid case', spec: 'Fits ATX/mATX/ITX · GPU ≤ 360 mm', fits: ['ATX', 'mATX', 'ITX'], maxGpu: 360 },
  ],
};

const labels = { cpu: 'CPU', board: 'Motherboard', ram: 'Memory', gpu: 'Graphics card', psu: 'Power supply', case: 'Case' };

export function checkBuild(sel) {
  const get = (k) => catalog[k].find((x) => x.id === sel[k]);
  const cpu = get('cpu');
  const board = get('board');
  const ram = get('ram');
  const gpu = get('gpu');
  const psu = get('psu');
  const cs = get('case');
  const issues = [];
  const oks = [];
  if (cpu && board) (cpu.socket === board.socket ? oks : issues).push(cpu.socket === board.socket ? `CPU and board both use ${cpu.socket}.` : `Socket mismatch: the CPU is ${cpu.socket} but the board is ${board.socket}.`);
  if (ram && board) (ram.type === board.ram ? oks : issues).push(ram.type === board.ram ? `${ram.type} memory matches the board.` : `The board needs ${board.ram} but this kit is ${ram.type}.`);
  if (board && cs) (cs.fits.includes(board.size) ? oks : issues).push(cs.fits.includes(board.size) ? `${board.size} board fits in the case.` : `A ${board.size} board won’t fit in the ${cs.name}.`);
  if (gpu && cs) (gpu.len <= cs.maxGpu ? oks : issues).push(gpu.len <= cs.maxGpu ? `${gpu.len} mm GPU fits (max ${cs.maxGpu} mm).` : `The GPU is ${gpu.len} mm but the case only fits ${cs.maxGpu} mm.`);
  let need = null;
  if (cpu && gpu) {
    need = Math.ceil(((cpu.watts + gpu.watts + 100) * 1.2) / 10) * 10;
    if (psu) (psu.watts >= need ? oks : issues).push(psu.watts >= need ? `${psu.watts} W covers the ~${need} W recommendation.` : `Estimated need is ~${need} W with headroom; ${psu.watts} W is too small.`);
  }
  const complete = Object.keys(catalog).every((k) => sel[k]);
  return { issues, oks, need, complete };
}

export default function Compatibility({ done, onComplete }) {
  const [sel, setSel] = useState({});
  const { issues, oks, need, complete } = checkBuild(sel);
  const success = complete && issues.length === 0;
  useCompletion(success, done, onComplete);

  return (
    <div className="exp-grid">
      <div className="exp-stage compat">
        {Object.entries(catalog).map(([k, items]) => (
          <div key={k} className="compat-row">
            <p className="mono small muted">{labels[k].toUpperCase()}</p>
            <div className="compat-opts">
              {items.map((it) => (
                <button key={it.id} className={`compat-opt ${sel[k] === it.id ? 'on' : ''}`} onClick={() => setSel((s) => ({ ...s, [k]: it.id }))}>
                  <strong>{it.name}</strong>
                  <span className="small mono">{it.spec}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="exp-controls">
        <div className={`compat-report ${success ? 'good' : issues.length ? 'bad' : ''}`}>
          <p className="mono small">COMPATIBILITY CHECK</p>
          {need && <p className="small">Estimated power: CPU + GPU + 100 W other parts, × 1.2 headroom = <strong>~{need} W</strong></p>}
          <ul>
            {issues.map((t) => <li key={t} className="bad-text">✗ {t}</li>)}
            {oks.map((t) => <li key={t} className="ok-text">✓ {t}</li>)}
          </ul>
          {!complete && <p className="small muted">Pick one of each part ({Object.keys(sel).length}/6).</p>}
          {success && <p><strong>🎉 Every part is compatible. This PC will boot!</strong></p>}
        </div>
        <Goals items={[[complete, 'Choose all six parts'], [success, 'Zero compatibility errors']]} />
      </div>
    </div>
  );
}
