import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseForToday, cases } from '../data/mysteries.js';
import { dayNumber, todayKey } from '../lib/storage.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { lessons } from '../data/curriculum.js';

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const mid = new Date();
  mid.setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((mid - now) / 1000));
  return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function CaseFile({ c, dateKey, number }) {
  const { progress, recordMystery } = useProgress();
  const rec = progress.mysteries?.[dateKey];
  const [pick, setPick] = useState(null);
  const [wrong, setWrong] = useState([]);
  const solved = rec?.solved;

  function accuse(i) {
    if (solved) return;
    setPick(i);
    const ok = i === c.answer;
    recordMystery(dateKey, c.id, ok);
    if (!ok) setWrong((w) => [...w, i]);
  }

  return (
    <article className="folder">
      <div className="folder-tab mono small">CASE FILE #{String(number).padStart(4, '0')}</div>
      <div className="folder-body">
        {solved ? <div className="stamp closed">CASE CLOSED</div> : <div className="stamp">CLASSIFIED</div>}
        <p className="mono small">CLIENT: {c.client.toUpperCase()}</p>
        <h2 className="display-3">{c.title}</h2>
        <p className="case-story">{c.story}</p>
        <h4 className="mono small">EVIDENCE</h4>
        <div className="evidence">
          {c.clues.map((cl, i) => (
            <div key={cl} className="evidence-card" style={{ '--tilt': `${[-3, 2, -1.5][i % 3]}deg` }}>
              <span className="pin" />
              <span className="mono small">EXHIBIT {String.fromCharCode(65 + i)}</span>
              <p>{cl}</p>
            </div>
          ))}
        </div>
        <h4 className="mono small">SUSPECTS — WHO DID IT?</h4>
        <div className="suspects">
          {c.suspects.map((s, i) => (
            <button key={s} className={`suspect ${solved && i === c.answer ? 'guilty' : ''} ${wrong.includes(i) ? 'cleared' : ''}`} disabled={solved || wrong.includes(i)} onClick={() => accuse(i)}>
              <span className="mono small">SUSPECT {i + 1}</span>
              <strong>{s}</strong>
              {wrong.includes(i) && <span className="mono small">✗ ALIBI CHECKS OUT</span>}
              {solved && i === c.answer && <span className="mono small">✓ GUILTY</span>}
            </button>
          ))}
        </div>
        {pick != null && !solved && <p className="bad-text">Not them. Look at the evidence again.</p>}
        {solved && (
          <div className="feedback good">
            <strong>Solved{rec.attempts > 1 ? ` in ${rec.attempts} tries` : ' on the first try!'}.</strong>
            <p>{c.explain}</p>
            {c.lesson && lessons[c.lesson] && <Link to={`/lesson/${c.lesson}`} className="small">Related lesson: {c.lesson} · {lessons[c.lesson].title} →</Link>}
          </div>
        )}
      </div>
    </article>
  );
}

export default function CaseFiles() {
  const today = caseForToday();
  const countdown = useCountdown();
  const { progress } = useProgress();
  const [archiveDay, setArchiveDay] = useState(null);
  const solvedCount = Object.values(progress.mysteries || {}).filter((m) => m.solved).length;
  const past = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (i + 1));
    return { key: todayKey(d), c: caseForToday(d), n: dayNumber(d) % 10000, label: d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) };
  });
  const arch = past.find((p) => p.key === archiveDay);

  return (
    <div className="page container cases">
      <header className="page-head cases-head">
        <div>
          <p className="kicker mono">DAILY ENGINEERING MYSTERIES</p>
          <h1 className="display-1">Case Files</h1>
          <p className="lead">Every day a new machine breaks. Study the evidence, clear the innocent suspects and name the real fault.</p>
        </div>
        <div className="case-meta">
          <div><span className="mono small">NEXT CASE IN</span><strong className="mono">{countdown}</strong></div>
          <div><span className="mono small">CASES SOLVED</span><strong className="mono">{solvedCount}</strong></div>
          <div><span className="mono small">CASES ON FILE</span><strong className="mono">{cases.length}</strong></div>
        </div>
      </header>
      <CaseFile key={todayKey()} c={today} dateKey={todayKey()} number={dayNumber() % 10000} />
      <section className="section">
        <h3>The archive</h3>
        <p className="small muted">Missed a day? Cold cases stay open for a week.</p>
        <div className="archive">
          {past.map((p) => (
            <button key={p.key} className={`archive-item ${archiveDay === p.key ? 'on' : ''} ${progress.mysteries?.[p.key]?.solved ? 'solved' : ''}`} onClick={() => setArchiveDay(archiveDay === p.key ? null : p.key)}>
              <span className="mono small">{p.label}</span>
              <strong>{p.c.title.replace('The Case of the ', '')}</strong>
              {progress.mysteries?.[p.key]?.solved && <span className="mono small">✓ CLOSED</span>}
            </button>
          ))}
        </div>
        {arch && <CaseFile key={arch.key} c={arch.c} dateKey={arch.key} number={arch.n} />}
      </section>
    </div>
  );
}
