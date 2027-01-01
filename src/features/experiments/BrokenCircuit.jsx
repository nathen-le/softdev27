import { useState } from 'react';
import CircuitBoard from '../circuit/CircuitBoard.jsx';
import { Goals, useCompletion } from '../../components/ui.jsx';

const puzzles = [
  {
    title: 'Puzzle 1 · Mind the gap',
    brief: 'The bottom wire is broken. Place wire pieces to close the loop. Placed pieces come in vertical — rotate them (press R, or click them again) to lie flat.',
    initial: {
      '1,1': { type: 'corner', rot: 1 },
      '1,2': { type: 'wire', rot: 1 },
      '1,3': { type: 'wire', rot: 1 },
      '1,4': { type: 'wire', rot: 1 },
      '1,5': { type: 'corner', rot: 2 },
      '2,1': { type: 'battery', rot: 0 },
      '2,5': { type: 'bulb', rot: 0 },
      '3,1': { type: 'corner', rot: 0 },
      '3,2': { type: 'wire', rot: 1 },
      '3,5': { type: 'corner', rot: 3 },
    },
    palette: ['wire', 'corner'],
    limits: { wire: 2, corner: 1 },
  },
  {
    title: 'Puzzle 2 · Corner case',
    brief: 'A corner piece is missing AND the switch is open. Fix the corner (rotate it to fit), then use the ✋ hand tool to close the switch.',
    initial: {
      '1,1': { type: 'corner', rot: 1 },
      '1,2': { type: 'wire', rot: 1 },
      '1,3': { type: 'bulb', rot: 1 },
      '1,4': { type: 'wire', rot: 1 },
      '2,1': { type: 'battery', rot: 0 },
      '2,5': { type: 'switch', rot: 0, on: false },
      '3,1': { type: 'corner', rot: 0 },
      '3,2': { type: 'wire', rot: 1 },
      '3,3': { type: 'wire', rot: 1 },
      '3,4': { type: 'wire', rot: 1 },
      '3,5': { type: 'corner', rot: 3 },
    },
    palette: ['corner', 'wire'],
    limits: { corner: 1, wire: 1 },
  },
];

export default function BrokenCircuit({ done, onComplete }) {
  const [stage, setStage] = useState(0);
  const [solved, setSolved] = useState(done ? [true, true] : [false, false]);
  const p = puzzles[stage];
  useCompletion(solved[0] && solved[1], done, onComplete);

  function onChange(sim) {
    if (sim.anyLit && !solved[stage]) {
      setSolved((s) => s.map((v, i) => (i === stage ? true : v)));
    }
  }

  return (
    <div>
      <div className="stage-tabs">
        {puzzles.map((pz, i) => (
          <button key={pz.title} className={stage === i ? 'on' : ''} onClick={() => setStage(i)}>
            {solved[i] ? '✓ ' : ''}{pz.title}
          </button>
        ))}
      </div>
      <p className="brief">{p.brief}</p>
      <CircuitBoard key={stage} rows={5} cols={7} initial={p.initial} locked={Object.keys(p.initial).filter((k) => p.initial[k].type !== 'switch')} palette={p.palette} limits={p.limits} onChange={onChange} compact />
      {solved[stage] && (
        <div className="feedback good" role="status">
          <strong>💡 Closed circuit!</strong> Current now has a complete path from + back to −, so the bulb lights.
          {stage === 0 && <button className="btn btn-sm btn-ink" style={{ marginLeft: 12 }} onClick={() => setStage(1)}>Next puzzle →</button>}
        </div>
      )}
      <Goals items={[[solved[0], 'Close the gap in puzzle 1'], [solved[1], 'Fix the corner and close the switch in puzzle 2']]} />
    </div>
  );
}
