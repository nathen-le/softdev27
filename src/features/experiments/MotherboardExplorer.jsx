import { useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

export const boardParts = [
  { id: 'cpu', name: 'CPU socket', r: [170, 100, 150, 150], what: 'Holds the processor. Hundreds of tiny pins or pads connect the CPU to the board.', fun: 'A lever clamps the CPU down with serious pressure so every contact touches.' },
  { id: 'dimm', name: 'DIMM slots (RAM)', r: [372, 100, 88, 240], what: 'Long slots for RAM sticks. Clips on the ends lock each stick in place.', fun: 'Filling slots in pairs enables dual-channel mode for more memory bandwidth.' },
  { id: 'pcie', name: 'PCIe x16 slot', r: [50, 380, 300, 26], what: 'The main expansion slot, usually for the graphics card.', fun: 'x16 means 16 data lanes running side by side.' },
  { id: 'm2', name: 'M.2 slot', r: [70, 318, 230, 26], what: 'Holds a tiny, very fast NVMe SSD that screws flat onto the board.', fun: 'NVMe SSDs can read data many times faster than old hard drives.' },
  { id: 'vrm', name: 'VRM + heatsink', r: [120, 30, 230, 48], what: 'Voltage regulator modules convert 12 V into the ~1 V the CPU needs.', fun: 'They get hot, so they wear metal heatsinks.' },
  { id: 'io', name: 'Rear I/O panel', r: [20, 30, 84, 230], what: 'The ports on the back of your PC: USB, network, audio and video outputs.', fun: 'Many boards now have a built-in I/O shield.' },
  { id: 'atx24', name: '24-pin power', r: [505, 130, 34, 130], what: 'The main power cable from the PSU plugs in here.', fun: 'It’s the biggest connector on the board.' },
  { id: 'eps', name: '8-pin CPU power', r: [380, 30, 70, 34], what: 'Dedicated power for the CPU from the PSU.', fun: 'High-end boards may have two of these.' },
  { id: 'chipset', name: 'Chipset', r: [360, 430, 96, 96], what: 'Manages traffic between the CPU and slower devices like SATA and extra USB.', fun: 'Think of it as the board’s traffic controller.' },
  { id: 'sata', name: 'SATA ports', r: [500, 420, 40, 100], what: 'Connect hard drives, SATA SSDs and optical drives with a cable.', fun: 'SATA is older and slower than M.2 NVMe, but still common.' },
  { id: 'cmos', name: 'CMOS battery', r: [404, 560, 52, 52], circle: true, what: 'A coin cell that keeps the clock and firmware settings while unplugged.', fun: 'Removing it for a minute resets the BIOS settings.' },
  { id: 'bios', name: 'BIOS/UEFI chip', r: [300, 570, 44, 44], what: 'Stores the firmware that starts the computer before the operating system loads.', fun: 'Some boards can update this chip with a button — no CPU needed.' },
  { id: 'fan', name: 'Fan header', r: [470, 40, 40, 20], what: 'A small connector that powers and controls a fan.', fun: 'Fans can speed up automatically as temperatures rise.' },
  { id: 'front', name: 'Front panel header', r: [470, 630, 90, 24], what: 'Wires for the case power button, reset button and LEDs plug in here.', fun: 'It’s famously the fiddliest part of any build.' },
];

export function BoardSVG({ active, visited = [], onPick, highlight }) {
  return (
    <svg viewBox="0 0 580 680" className="board-svg" role="img" aria-label="Motherboard">
      <rect x="6" y="6" width="568" height="668" rx="14" fill="#1E6B52" stroke="#111" strokeWidth="4" />
      <path d="M120 270H40V640M330 250V300H460M360 340V430M200 250V318M440 520V560M110 520H350" stroke="#C6FF3D" strokeOpacity=".35" strokeWidth="3" fill="none" />
      <path d="M130 540H330M130 555H330M130 570H280" stroke="#C6FF3D" strokeOpacity=".2" strokeWidth="2" />
      {boardParts.map((p) => {
        const [x, y, w, h] = p.r;
        const isActive = active === p.id || highlight === p.id;
        const seen = visited.includes(p.id);
        return (
          <g key={p.id} className="board-part" onClick={() => onPick?.(p.id)} role="button" tabIndex={0} aria-label={p.name} onKeyDown={(e) => e.key === 'Enter' && onPick?.(p.id)}>
            {p.id === 'cpu' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="6" fill="#C9CCD6" stroke="#111" strokeWidth="3" />
                <rect x={x + 25} y={y + 25} width={w - 50} height={h - 50} fill="#888" />
                <path d={`M${x + w} ${y + 20}h10v110h-10`} fill="none" stroke="#ddd" strokeWidth="4" />
              </>
            )}
            {p.id === 'dimm' && [0, 1, 2, 3].map((i) => <rect key={i} x={x + i * 22} y={y} width="14" height={h} rx="2" fill={i % 2 ? '#333' : '#111'} stroke="#555" />)}
            {p.id === 'pcie' && <rect x={x} y={y} width={w} height={h} rx="3" fill="#111" stroke="#888" strokeWidth="2" />}
            {p.id === 'm2' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="3" fill="#0f4d3a" stroke="#C6FF3D" strokeDasharray="6 4" strokeWidth="2" />
                <circle cx={x + w - 10} cy={y + h / 2} r="5" fill="#ddd" />
              </>
            )}
            {p.id === 'vrm' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="4" fill="#555" stroke="#111" strokeWidth="3" />
                {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={x + 12 + i * 21} y1={y + 6} x2={x + 12 + i * 21} y2={y + h - 6} stroke="#888" strokeWidth="4" />)}
              </>
            )}
            {p.id === 'io' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="4" fill="#3a3a3a" stroke="#111" strokeWidth="3" />
                {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={x + 14} y={y + 14 + i * 35} width={w - 28} height="20" rx="3" fill={i === 5 ? '#F500A5' : '#344AC4'} />)}
              </>
            )}
            {p.id === 'atx24' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="3" fill="#F0EDE4" stroke="#111" strokeWidth="2" />
                {Array.from({ length: 12 }).map((_, i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={x + 5 + j * 13} y={y + 5 + i * 10.3} width="9" height="7" fill="#111" />))}
              </>
            )}
            {p.id === 'eps' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="3" fill="#F0EDE4" stroke="#111" strokeWidth="2" />
                {Array.from({ length: 4 }).map((_, i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={x + 7 + i * 15} y={y + 5 + j * 13} width="11" height="9" fill="#111" />))}
              </>
            )}
            {p.id === 'chipset' && (
              <>
                <rect x={x} y={y} width={w} height={h} rx="8" fill="#444" stroke="#111" strokeWidth="3" />
                <path d={`M${x + 20} ${y + 48}h56M${x + 48} ${y + 20}v56`} stroke="#C6FF3D" strokeWidth="3" />
              </>
            )}
            {p.id === 'sata' && [0, 1, 2, 3].map((i) => <rect key={i} x={x} y={y + i * 25} width={w} height="18" rx="2" fill="#111" stroke="#F0EDE4" />)}
            {p.id === 'cmos' && <circle cx={x + w / 2} cy={y + h / 2} r={w / 2 - 2} fill="#DADDE3" stroke="#111" strokeWidth="3" />}
            {p.id === 'bios' && <rect x={x} y={y} width={w} height={h} rx="3" fill="#111" stroke="#888" />}
            {p.id === 'fan' && <rect x={x} y={y} width={w} height={h} rx="2" fill="#F0EDE4" stroke="#111" strokeWidth="2" />}
            {p.id === 'front' && <rect x={x} y={y} width={w} height={h} rx="2" fill="#F500A5" stroke="#111" strokeWidth="2" />}
            <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="10" fill="transparent" stroke={isActive ? '#C6FF3D' : seen ? 'rgba(198,255,61,.35)' : 'transparent'} strokeWidth="4" className="hot" />
          </g>
        );
      })}
    </svg>
  );
}

export default function MotherboardExplorer({ done, onComplete }) {
  const [active, setActive] = useState('cpu');
  const [visited, setVisited] = useState(done ? boardParts.map((p) => p.id) : []);
  const [mode, setMode] = useState('explore');
  const [target, setTarget] = useState(null);
  const [found, setFound] = useState(0);
  const [miss, setMiss] = useState(null);
  useCompletion(visited.length >= 8, done, onComplete);

  const part = boardParts.find((p) => p.id === active);

  function newTarget() {
    const t = boardParts[Math.floor(Math.random() * boardParts.length)].id;
    setTarget(t);
    setMiss(null);
  }

  function pick(id) {
    if (mode === 'find') {
      if (id === target) {
        setFound((f) => f + 1);
        setActive(id);
        newTarget();
      } else setMiss(boardParts.find((p) => p.id === id).name);
      return;
    }
    setActive(id);
    setVisited((v) => (v.includes(id) ? v : [...v, id]));
  }

  return (
    <div className="exp-grid">
      <div className="exp-stage">
        <BoardSVG active={mode === 'explore' ? active : null} visited={visited} onPick={pick} />
      </div>
      <div className="exp-controls">
        <div className="seg">
          <button className={mode === 'explore' ? 'on' : ''} onClick={() => setMode('explore')}>Explore</button>
          <button className={mode === 'find' ? 'on' : ''} onClick={() => { setMode('find'); newTarget(); }}>Find it! (challenge)</button>
        </div>
        {mode === 'explore' ? (
          <div className="info-card">
            <p className="mono small">PART {boardParts.indexOf(part) + 1} / {boardParts.length}</p>
            <h3>{part.name}</h3>
            <p>{part.what}</p>
            <p className="small muted">💡 {part.fun}</p>
          </div>
        ) : (
          <div className="info-card">
            <p className="mono small">IMAGE IDENTIFICATION · FOUND {found}</p>
            <h3>Click the {boardParts.find((p) => p.id === target)?.name}</h3>
            {miss && <p className="bad-text small">That’s the {miss}. Try again!</p>}
          </div>
        )}
        <div className="chips">
          {boardParts.map((p) => (
            <button key={p.id} className={`chip ${visited.includes(p.id) ? 'placed' : ''}`} onClick={() => mode === 'explore' && pick(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
        <Goals items={[[visited.length >= 8, `Inspect at least 8 parts (${Math.min(visited.length, 8)}/8)`]]} />
      </div>
    </div>
  );
}
