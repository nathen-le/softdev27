import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { lessonOrder, lessons } from '../data/curriculum.js';

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

const entries = (() => {
  const map = new Map();
  lessonOrder.forEach((id) =>
    lessons[id].vocab.forEach(([term, def]) => {
      const k = term.toLowerCase();
      if (!map.has(k)) map.set(k, { term, defs: [] });
      const e = map.get(k);
      if (!e.defs.some((d) => d.def === def)) e.defs.push({ def, lessonId: id });
    })
  );
  return [...map.values()].sort((a, b) => a.term.localeCompare(b.term));
})();

export default function Glossary() {
  const [q, setQ] = useState('');
  const [letter, setLetter] = useState(null);
  const letters = [...new Set(entries.map((e) => e.term[0].toUpperCase()))];
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return entries.filter((e) => (!letter || e.term[0].toUpperCase() === letter) && (!t || e.term.toLowerCase().includes(t) || e.defs.some((d) => d.def.toLowerCase().includes(t))));
  }, [q, letter]);

  return (
    <div className="page container glossary">
      <header className="page-head">
        <p className="kicker mono">GLOSSARY · {entries.length} TERMS</p>
        <h1 className="display-1">Every word, in plain English.</h1>
        <p className="lead">All the vocabulary from every lesson in one place. Tap 🔊 to hear how a word is pronounced.</p>
      </header>
      <div className="gloss-tools">
        <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setLetter(null); }} placeholder="Search a word or meaning…" aria-label="Search the glossary" />
        <div className="letters" role="group" aria-label="Filter by first letter">
          <button className={!letter ? 'on' : ''} onClick={() => setLetter(null)}>All</button>
          {letters.map((l) => (
            <button key={l} className={letter === l ? 'on' : ''} onClick={() => { setLetter(l); setQ(''); }}>{l}</button>
          ))}
        </div>
      </div>
      {shown.length === 0 && <p className="muted">No matches. Try a shorter word.</p>}
      <dl className="gloss-list">
        {shown.map((e) => (
          <div key={e.term} className="gloss-item">
            <dt>
              <span>{e.term}</span>
              <button className="gloss-speak" onClick={() => speak(e.term)} aria-label={`Pronounce ${e.term}`}>🔊</button>
            </dt>
            {e.defs.map((d) => (
              <dd key={d.def}>
                {d.def} <Link to={`/lesson/${d.lessonId}`} className="mono small">Lesson {d.lessonId}</Link>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  );
}
