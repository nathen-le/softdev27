import { useRememberLab } from '../lib/useRememberLab.js';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CircuitWorkbench } from '../features/labs/CircuitPlayground.jsx';
import PCAssembly from '../features/labs/PCAssembly.jsx';
import { PartIcon } from '../features/circuit/CircuitBoard.jsx';
import PartArt from '../components/PartArt.jsx';

const help = [
  ['1 · ADD', 'Drag a part from the toolbox onto the grid, or click a part then click a square.'],
  ['2 · MOVE', 'Use ✋ to drag placed parts to a new square. Press R to rotate.'],
  ['3 · TUNE', 'Select a battery, resistor, bulb or LED to change its voltage, resistance or color.'],
  ['4 · TEST', 'Complete the loop with wire pieces. Lit bulbs, glowing wires and meters show if it works.'],
];

export default function Experiment() {
  useRememberLab('/experiment', 'Experiment bench');
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState(params.get('bench') === 'computer' ? 'computer' : 'circuits');
  const choose = (t) => {
    setTab(t);
    setParams(t === 'computer' ? { bench: 'computer' } : {}, { replace: true });
  };

  return (
    <div className="page container lab-page">
      <header className="lab-head">
        <div>
          <p className="kicker mono">VIRTUAL WORKBENCH</p>
          <h1 className="display-2">Experiment page</h1>
          <p className="muted">Build circuits and computers with no kit and no risk. Every circuit is solved with real circuit math, so series, parallel, LED polarity and short circuits all behave like the real thing.</p>
        </div>
        <Link to="/labs" className="btn btn-outline btn-sm">All labs →</Link>
      </header>
      <div className="bench-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'circuits'} className={tab === 'circuits' ? 'on' : ''} onClick={() => choose('circuits')}>
          <PartIcon type="bulb" size={36} /> Circuits
        </button>
        <button role="tab" aria-selected={tab === 'computer'} className={tab === 'computer' ? 'on' : ''} onClick={() => choose('computer')}>
          <PartArt part="motherboard" size={36} /> Computer parts
        </button>
      </div>
      {tab === 'circuits' ? (
        <>
          <div className="bench-help">
            {help.map(([h, t]) => (
              <div key={h}><strong>{h}</strong>{t}</div>
            ))}
          </div>
          <CircuitWorkbench />
        </>
      ) : (
        <>
          <p className="brief">Install every part in a working order, then press the power button. Want to customize your build and print a build card? Open the <Link to="/labs/build">Motherboard Playground</Link>.</p>
          <PCAssembly />
        </>
      )}
    </div>
  );
}
