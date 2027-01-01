import { useState } from 'react';
import { Goals, useCompletion } from '../../components/ui.jsx';

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];
const rand = (max) => 1 + Math.floor(Math.random() * max);

function makeRound(n) {
  const max = n < 2 ? 15 : n < 4 ? 63 : 255;
  return { kind: n % 2 === 0 ? 'toBinary' : 'toDecimal', value: rand(max) };
}

export default function BinaryGame({ done, onComplete }) {
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(() => makeRound(0));
  const [bits, setBits] = useState(Array(8).fill(0));
  const [guess, setGuess] = useState('');
  const [flash, setFlash] = useState(null);
  useCompletion(score >= 5, done, onComplete);

  const sum = bits.reduce((a, b, i) => a + b * PLACES[i], 0);
  const targetBits = PLACES.map((p) => ((round.value & p) ? 1 : 0));

  function win() {
    setFlash('good');
    setTimeout(() => {
      setFlash(null);
      setScore((s) => {
        const n = s + 1;
        setRound(makeRound(n));
        return n;
      });
      setBits(Array(8).fill(0));
      setGuess('');
    }, 700);
  }

  function flip(i) {
    if (round.kind !== 'toBinary' || flash) return;
    const next = bits.map((b, k) => (k === i ? 1 - b : b));
    setBits(next);
    if (next.reduce((a, b, k) => a + b * PLACES[k], 0) === round.value) win();
  }

  function check() {
    if (Number(guess) === round.value) win();
    else {
      setFlash('bad');
      setTimeout(() => setFlash(null), 600);
    }
  }

  return (
    <div className={`binary ${flash || ''}`}>
      <div className="binary-head">
        <div>
          <p className="mono small muted">ROUND {score + 1} · {round.kind === 'toBinary' ? 'DECIMAL → BINARY' : 'BINARY → DECIMAL'}</p>
          {round.kind === 'toBinary' ? (
            <h3 className="display-3">Make <span className="hl">{round.value}</span> by flipping bits.</h3>
          ) : (
            <h3 className="display-3">What number is <span className="hl mono">{targetBits.join('')}</span>?</h3>
          )}
        </div>
        <div className="score-pill mono">{score} / 5</div>
      </div>
      <div className="bits">
        {PLACES.map((p, i) => {
          const on = round.kind === 'toBinary' ? bits[i] : targetBits[i];
          return (
            <button key={p} className={`bit ${on ? 'on' : ''}`} onClick={() => flip(i)} disabled={round.kind !== 'toBinary'} aria-pressed={Boolean(on)} aria-label={`${p} place, ${on ? 'on' : 'off'}`}>
              <span className="bit-led" />
              <span className="bit-val mono">{on}</span>
              <span className="bit-place mono">{p}</span>
            </button>
          );
        })}
      </div>
      {round.kind === 'toBinary' ? (
        <p className="mono sum-line">
          {PLACES.filter((_, i) => bits[i]).join(' + ') || '0'} = <strong>{sum}</strong>
        </p>
      ) : (
        <div className="calc-row">
          <input className="big-input mono" inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => e.key === 'Enter' && check()} placeholder="?" aria-label="Decimal answer" />
          <button className="btn btn-ink" onClick={check} disabled={!guess}>Check</button>
          <span className="small muted">Add up the place values of every lit bit.</span>
        </div>
      )}
      <Goals items={[[score >= 5, `Score 5 conversions (${Math.min(score, 5)}/5)`]]} />
    </div>
  );
}
