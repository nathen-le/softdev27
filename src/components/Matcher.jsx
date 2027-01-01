import { useMemo, useState } from 'react';

function shuffle(arr, seed = 7) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Matcher({ pairs, onComplete, termLabel = 'Terms', defLabel = 'Definitions', done = false }) {
  const terms = useMemo(() => shuffle(pairs.map((p) => p[0]), pairs.length * 13), [pairs]);
  const defs = useMemo(() => shuffle(pairs.map((p) => p[1]), pairs.length * 31 + 3), [pairs]);
  const answer = useMemo(() => Object.fromEntries(pairs.map(([t, d]) => [d, t])), [pairs]);
  const [placed, setPlaced] = useState(() => (done ? { ...answer } : {}));
  const [selected, setSelected] = useState(null);
  const [wrong, setWrong] = useState(null);
  const [over, setOver] = useState(null);

  const usedTerms = new Set(Object.values(placed));
  const complete = Object.keys(placed).length === pairs.length;

  function tryPlace(term, def) {
    if (!term || placed[def]) return;
    if (answer[def] === term) {
      const next = { ...placed, [def]: term };
      setPlaced(next);
      setSelected(null);
      if (Object.keys(next).length === pairs.length) onComplete?.();
    } else {
      setWrong(def);
      setTimeout(() => setWrong(null), 600);
    }
  }

  return (
    <div className="matcher">
      <div className="matcher-terms" aria-label={termLabel}>
        <p className="mono small muted">{termLabel.toUpperCase()} — drag or tap</p>
        <div className="chips">
          {terms.map((t) => (
            <button
              key={t}
              type="button"
              draggable={!usedTerms.has(t)}
              disabled={usedTerms.has(t)}
              className={`chip ${selected === t ? 'selected' : ''} ${usedTerms.has(t) ? 'used' : ''}`}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', t);
                setSelected(t);
              }}
              onClick={() => setSelected((s) => (s === t ? null : t))}
              aria-pressed={selected === t}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <ul className="matcher-defs" aria-label={defLabel}>
        {defs.map((d) => (
          <li
            key={d}
            className={`drop ${placed[d] ? 'filled' : ''} ${wrong === d ? 'shake' : ''} ${over === d ? 'over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(d);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(null);
              tryPlace(e.dataTransfer.getData('text/plain'), d);
            }}
          >
            <button type="button" className="drop-slot" onClick={() => tryPlace(selected, d)} disabled={Boolean(placed[d])} aria-label={`Place ${selected || 'a term'} on: ${d}`}>
              {placed[d] ? <span className="chip placed">{placed[d]}</span> : <span className="slot-empty">drop here</span>}
            </button>
            <span className="drop-def">{d}</span>
          </li>
        ))}
      </ul>
      {complete && <p className="matcher-done">✓ All matched. Nice work!</p>}
    </div>
  );
}
