import { useEffect, useState } from 'react';
import PartArt from '../../components/PartArt.jsx';

export const STEPS = [
  { id: 'board', name: 'Motherboard', art: 'motherboard', slot: [120, 40, 300, 360], needs: [], where: 'The motherboard mounts on the big tray in the middle of the case.' },
  { id: 'psu', name: 'Power supply', art: 'psu', slot: [40, 470, 230, 90], needs: [], where: 'The power supply lives in the bay at the bottom of the case.' },
  { id: 'cpu', name: 'CPU', art: 'cpu', slot: [200, 90, 90, 90], needs: ['board'], where: 'The CPU goes in the square socket on the motherboard.' },
  { id: 'paste', name: 'Thermal paste', art: null, slot: [225, 115, 40, 40], needs: ['cpu'], where: 'A pea-sized dot of paste goes on top of the CPU.' },
  { id: 'cooler', name: 'CPU cooler', art: 'fan', slot: [185, 75, 120, 120], needs: ['paste'], where: 'The cooler sits on top of the CPU (after the paste).' },
  { id: 'ram', name: 'RAM sticks', art: 'ram', slot: [330, 70, 50, 190], needs: ['board'], where: 'RAM clicks into the long DIMM slots beside the CPU.' },
  { id: 'm2', name: 'M.2 SSD', art: 'ssd', slot: [150, 246, 170, 22], needs: ['board'], where: 'The M.2 SSD screws flat onto the board below the CPU.' },
  { id: 'gpu', name: 'Graphics card', art: 'gpu', slot: [110, 290, 330, 64], needs: ['board'], where: 'The graphics card goes in the PCIe x16 slot.' },
  { id: 'cables', name: 'Power cables', art: null, slot: [270, 380, 170, 100], needs: ['psu', 'board'], where: 'Cables run from the power supply to the board and GPU.' },
];

const POST = ['CircuitCraft BIOS v1.0', 'CPU ........ OK', 'Memory ..... 32 GB OK', 'Storage .... NVMe OK', 'Graphics ... OK', 'POST complete. Booting CircuitOS…'];

function Installed({ id, rgb, accent }) {
  switch (id) {
    case 'board':
      return (
        <g>
          <rect x="120" y="40" width="300" height="360" rx="8" fill="#1E6B52" stroke="#111" strokeWidth="3" />
          <path d="M140 380H400M140 60V380M300 200H400" stroke="#C6FF3D" strokeOpacity=".3" strokeWidth="2" />
          <rect x="200" y="90" width="90" height="90" fill="#C9CCD6" stroke="#111" strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={330 + i * 12} y="70" width="7" height="190" fill="#111" />)}
          <rect x="110" y="296" width="300" height="10" fill="#111" />
        </g>
      );
    case 'cpu':
      return <rect x="212" y="102" width="66" height="66" rx="4" fill="#B8BEC6" stroke="#111" strokeWidth="3" />;
    case 'paste':
      return <circle cx="245" cy="135" r="12" fill="#ddd" stroke="#999" strokeWidth="2" />;
    case 'cooler':
      return (
        <g>
          <circle cx="245" cy="135" r="58" fill="#222" stroke={rgb} strokeWidth="6" className="rgb-glow" />
          <g className="spin" style={{ transformOrigin: '245px 135px', animationDuration: '1.2s' }}>
            {[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`rotate(${r} 245 135)`} d="M245 135c4-22 22-32 36-26-5 16-20 24-36 26z" fill="#555" />)}
          </g>
          <circle cx="245" cy="135" r="10" fill={rgb} />
        </g>
      );
    case 'ram':
      return (
        <g>
          {[0, 2].map((i) => (
            <g key={i}>
              <rect x={327 + i * 12} y="66" width="12" height="198" rx="2" fill="#2BB673" stroke="#111" strokeWidth="2" />
              <rect x={327 + i * 12} y="66" width="12" height="10" fill={rgb} className="rgb-glow" />
            </g>
          ))}
        </g>
      );
    case 'm2':
      return <rect x="150" y="248" width="170" height="18" rx="3" fill="#111" stroke={accent} strokeWidth="2" />;
    case 'gpu':
      return (
        <g>
          <rect x="110" y="290" width="330" height="64" rx="8" fill="#333" stroke="#111" strokeWidth="3" />
          <circle cx="190" cy="322" r="24" fill="#111" stroke={rgb} strokeWidth="3" />
          <circle cx="300" cy="322" r="24" fill="#111" stroke={rgb} strokeWidth="3" />
          <rect x="110" y="350" width="330" height="4" fill={rgb} className="rgb-glow" />
        </g>
      );
    case 'psu':
      return (
        <g>
          <rect x="40" y="470" width="230" height="90" rx="6" fill="#222" stroke="#111" strokeWidth="3" />
          <circle cx="155" cy="515" r="32" fill="#111" stroke="#555" strokeWidth="3" />
          <text x="56" y="494" fill="#fff" className="svg-mono">650W</text>
        </g>
      );
    case 'cables':
      return <path d="M260 480C330 470 420 440 410 250M240 470C300 420 380 380 400 354" stroke="#111" strokeWidth="8" fill="none" strokeLinecap="round" />;
    default:
      return null;
  }
}

export default function PCAssembly({ caseColor = '#111', rgb = '#F500A5', accent = '#C6FF3D', onBoot, onInstalled, booted: bootedProp = false }) {
  const [installed, setInstalled] = useState(bootedProp ? STEPS.map((s) => s.id) : []);
  const [selected, setSelected] = useState(null);
  const [msg, setMsg] = useState('Pick a part from the tray, then click where it goes in the case.');
  const [phase, setPhase] = useState(bootedProp ? 'booted' : 'build');
  const [postLine, setPostLine] = useState(0);
  const allIn = installed.length === STEPS.length;

  useEffect(() => { onInstalled?.(installed); }, [installed, onInstalled]);

  function tryInstall(partId, slotId) {
    if (!partId) return setMsg('Select a part from the tray first.');
    const step = STEPS.find((s) => s.id === partId);
    if (partId !== slotId) return setMsg(`✗ That spot isn’t right for the ${step.name.toLowerCase()}. ${step.where}`);
    const missing = step.needs.filter((n) => !installed.includes(n));
    if (missing.length) {
      const names = missing.map((m) => STEPS.find((s) => s.id === m).name).join(' and ');
      return setMsg(`✗ Install the ${names} first. ${step.where}`);
    }
    setInstalled((i) => [...i, partId]);
    setSelected(null);
    setMsg(`✓ ${step.name} installed. ${installed.length + 1 === STEPS.length ? 'Everything’s in. Hit the power button!' : ''}`);
  }

  function power() {
    setPhase('post');
    setPostLine(0);
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setPostLine(n);
      if (n >= POST.length) {
        clearInterval(t);
        setTimeout(() => {
          setPhase('booted');
          onBoot?.();
        }, 700);
      }
    }, 420);
  }

  return (
    <div className="assembly">
      <div className="tray" aria-label="Parts tray">
        <p className="mono small muted">PARTS TRAY</p>
        {STEPS.map((s) => {
          const done = installed.includes(s.id);
          return (
            <button
              key={s.id}
              className={`tray-item ${selected === s.id ? 'on' : ''} ${done ? 'done' : ''}`}
              disabled={done || phase !== 'build'}
              draggable={!done}
              onDragStart={(e) => { e.dataTransfer.setData('text/pc', s.id); setSelected(s.id); }}
              onClick={() => { setSelected(s.id); setMsg(`${s.name} selected — click its spot in the case.`); }}
            >
              {s.art ? <PartArt part={s.art} size={40} /> : <span className="tray-glyph">{s.id === 'paste' ? '●' : '⌇'}</span>}
              <span>{s.name}</span>
              {done && <span className="mono small">✓</span>}
            </button>
          );
        })}
      </div>
      <div className="case-view">
        <svg viewBox="0 0 480 600" className="case-svg" role="img" aria-label="Computer case interior">
          <rect x="10" y="10" width="460" height="580" rx="18" fill={caseColor} stroke="#111" strokeWidth="4" />
          <rect x="26" y="26" width="428" height="548" rx="10" fill="#2a2a2a" />
          <rect x="26" y="26" width="428" height="548" rx="10" fill="none" stroke={rgb} strokeOpacity=".5" strokeWidth="3" className={allIn ? 'rgb-glow' : ''} />
          {STEPS.filter((s) => !installed.includes(s.id)).map((s) => {
            const [x, y, w, h] = s.slot;
            const can = s.needs.every((n) => installed.includes(n));
            return (
              <rect
                key={s.id}
                x={x}
                y={y}
                width={w}
                height={h}
                rx="8"
                fill={selected === s.id && can ? 'rgba(198,255,61,.15)' : 'transparent'}
                stroke={can ? '#C6FF3D' : '#666'}
                strokeOpacity={can ? 0.8 : 0.35}
                strokeDasharray="8 6"
                strokeWidth="2.5"
                className="slot"
                data-slot={s.id}
                onClick={() => tryInstall(selected, s.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => tryInstall(e.dataTransfer.getData('text/pc'), s.id)}
              />
            );
          })}
          {STEPS.filter((s) => installed.includes(s.id)).map((s) => <Installed key={s.id} id={s.id} rgb={rgb} accent={accent} />)}
          {phase === 'booted' && <circle cx="440" cy="40" r="8" fill="#C6FF3D" className="rgb-glow" />}
        </svg>
        {phase === 'post' && (
          <div className="post-screen mono">
            {POST.slice(0, postLine).map((l) => <div key={l}>{l}</div>)}
            <span className="cursor">_</span>
          </div>
        )}
        {phase === 'booted' && (
          <div className="post-screen booted mono">
            <div>CircuitOS 1.0 — Welcome, engineer.</div>
            <div className="small">All systems nominal. 🟢</div>
          </div>
        )}
      </div>
      <div className="assembly-side">
        <div className={`feedback ${msg.startsWith('✗') ? 'bad' : msg.startsWith('✓') ? 'good' : ''}`} role="status" aria-live="polite">{msg}</div>
        <p className="mono small muted">INSTALLED {installed.length}/{STEPS.length}</p>
        <div className="build-bar"><span style={{ width: `${(installed.length / STEPS.length) * 100}%` }} /></div>
        {allIn && phase === 'build' && (
          <button className="power-btn" onClick={power} aria-label="Power on">⏻<span className="mono small">POWER ON</span></button>
        )}
        {phase !== 'build' && (
          <button className="btn btn-sm btn-outline" onClick={() => { setInstalled([]); setPhase('build'); setMsg('Case emptied. Build it again!'); }}>↺ Take it apart again</button>
        )}
      </div>
    </div>
  );
}
