import { useState } from 'react';
import PartArt from '../../components/PartArt.jsx';
import { Goals, useCompletion } from '../../components/ui.jsx';

const pool = [
  { part: 'cpu', name: 'CPU', clue: 'Square chip with pins on every side.' },
  { part: 'ram', name: 'RAM stick', clue: 'Long green board with a row of memory chips and gold contacts.' },
  { part: 'ssd', name: 'M.2 SSD', clue: 'Tiny flat stick with a screw notch at one end.' },
  { part: 'hdd', name: 'Hard disk drive', clue: 'A spinning platter and a moving arm.' },
  { part: 'gpu', name: 'Graphics card', clue: 'Big card with fans and a gold edge connector.' },
  { part: 'psu', name: 'Power supply', clue: 'Metal box with a big fan and a wattage label.' },
  { part: 'fan', name: 'Case fan', clue: 'Square frame with blades.' },
  { part: 'motherboard', name: 'Motherboard', clue: 'Big green board with slots and sockets.' },
];

function makeRound(exclude) {
  const options = pool.filter((p) => p.part !== exclude);
  const answer = options[Math.floor(Math.random() * options.length)];
  const others = pool.filter((p) => p.part !== answer.part).sort(() => Math.random() - 0.5).slice(0, 3);
  return { answer, choices: [answer, ...others].sort(() => Math.random() - 0.5) };
}

export default function IdentifyHardware({ done, onComplete }) {
  const [round, setRound] = useState(() => makeRound());
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState(null);
  useCompletion(correct >= 6, done, onComplete);

  function choose(c) {
    if (picked) return;
    setPicked(c.part);
    if (c.part === round.answer.part) setCorrect((n) => n + 1);
  }

  function next() {
    setRound(makeRound(round.answer.part));
    setPicked(null);
  }

  const right = picked === round.answer.part;
  return (
    <div className="identify">
      <div className="identify-art">
        <PartArt part={round.answer.part} size={200} />
        <p className="mono small muted">WHAT IS THIS? · {correct}/6 correct</p>
      </div>
      <div className="identify-choices">
        {round.choices.map((c) => (
          <button key={c.part} className={`q-option ${picked && c.part === round.answer.part ? 'correct' : ''} ${picked === c.part && !right ? 'wrong' : ''}`} onClick={() => choose(c)} disabled={Boolean(picked)}>
            {c.name}
          </button>
        ))}
        {picked && (
          <div className={`feedback ${right ? 'good' : 'bad'}`}>
            <strong>{right ? 'Correct!' : `That’s a ${round.answer.name}.`}</strong> {round.answer.clue}
            <div><button className="btn btn-sm btn-ink" onClick={next} style={{ marginTop: 8 }}>Next part →</button></div>
          </div>
        )}
        <Goals items={[[correct >= 6, `Identify 6 parts (${Math.min(correct, 6)}/6)`]]} />
      </div>
    </div>
  );
}
