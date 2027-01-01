import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Quiz from '../features/quiz/Quiz.jsx';
import Character from '../components/Character.jsx';
import { lessonOrder, lessons, units } from '../data/curriculum.js';
import { quizzes } from '../data/quizzes.js';
import { todayKey } from '../lib/storage.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { useRememberLab } from '../lib/useRememberLab.js';

const GOAL = 10;
const BOXES = ['New', 'Learning', 'Familiar', 'Good', 'Strong', 'Mastered'];

export const allCards = lessonOrder.flatMap((id) => lessons[id].vocab.map(([term, def]) => ({ key: `${id}:${term}`, term, def, lessonId: id, unit: lessons[id].unit })));
const questionIndex = Object.fromEntries(Object.entries(quizzes).flatMap(([lid, qs]) => qs.map((q) => [q.id, { ...q, lessonId: lid }])));

function startedLessons(progress) {
  const ids = lessonOrder.filter((id) => progress.lessons?.[id]);
  return ids.length ? ids : units[0].lessons;
}

function GoalRing({ done }) {
  const pct = Math.min(1, done / GOAL);
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="goal-ring" aria-label={`Daily practice goal: ${done} of ${GOAL}`}>
      <svg viewBox="0 0 110 110" width="120" height="120">
        <circle cx="55" cy="55" r={r} fill="none" stroke="#e4dfd2" strokeWidth="12" />
        <circle cx="55" cy="55" r={r} fill="none" stroke={pct >= 1 ? '#1B8A4B' : '#F500A5'} strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 55 55)" style={{ transition: 'stroke-dashoffset .6s' }} />
      </svg>
      <div className="goal-ring-text">
        <strong>{Math.min(done, GOAL)}/{GOAL}</strong>
        <span className="mono small">{pct >= 1 ? 'GOAL MET ✓' : 'TODAY'}</span>
      </div>
    </div>
  );
}

function Flashcards({ deck, onDone }) {
  const { reviewCard, progress } = useProgress();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const card = deck[i];

  function answer(k) {
    reviewCard(card.key, k);
    if (k) setKnown((n) => n + 1);
    setFlipped(false);
    if (i + 1 >= deck.length) onDone({ known: known + (k ? 1 : 0), total: deck.length });
    else setI(i + 1);
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
      if (flipped && e.key === '1') answer(false);
      if (flipped && e.key === '2') answer(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!card) return null;
  const box = progress.cards?.[card.key]?.box || 0;
  return (
    <div className="flash-wrap">
      <div className="flash-meta mono small">
        <span>CARD {i + 1} / {deck.length}</span>
        <span>LESSON {card.lessonId} · {BOXES[box].toUpperCase()}</span>
      </div>
      <div className="pbar-track"><span style={{ width: `${(i / deck.length) * 100}%`, background: 'var(--pink)' }} /></div>
      <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)} aria-label={flipped ? `Definition: ${card.def}` : `Term: ${card.term}. Tap to flip.`}>
        <span className="flash-face front">
          <span className="mono small">TERM</span>
          <strong>{card.term}</strong>
          <span className="small muted">Say the meaning out loud, then tap to flip</span>
        </span>
        <span className="flash-face back">
          <span className="mono small">MEANING</span>
          <strong>{card.def}</strong>
          <span className="small">{card.term}</span>
        </span>
      </button>
      {flipped ? (
        <div className="flash-actions">
          <button className="btn btn-outline btn-lg" onClick={() => answer(false)}>↺ Still learning <kbd>1</kbd></button>
          <button className="btn btn-lime btn-lg" onClick={() => answer(true)}>✓ Got it <kbd>2</kbd></button>
        </div>
      ) : (
        <p className="mono small muted center">Tap the card or press space to flip</p>
      )}
    </div>
  );
}

export default function Practice() {
  useRememberLab('/practice', 'Practice Hub');
  const { progress, fixMistakes } = useProgress();
  const [mode, setMode] = useState(null);
  const [deck, setDeck] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [unitFilter, setUnitFilter] = useState('started');
  const today = todayKey();
  const doneToday = progress.practice?.[today] || 0;

  const pool = useMemo(() => {
    if (unitFilter === 'started') {
      const ids = new Set(startedLessons(progress));
      return allCards.filter((c) => ids.has(c.lessonId));
    }
    return allCards.filter((c) => String(c.unit) === unitFilter);
  }, [unitFilter, progress.lessons]);
  const due = pool.filter((c) => {
    const rec = progress.cards?.[c.key];
    return !rec || rec.due <= today;
  });
  const mistakeIds = Object.keys(progress.mistakes || {}).filter((q) => questionIndex[q]);
  const boxes = BOXES.map((_, b) => pool.filter((c) => (progress.cards?.[c.key]?.box || 0) === b).length);

  function startCards() {
    const d = (due.length ? due : pool).slice().sort(() => Math.random() - 0.5).slice(0, 12);
    setDeck(d);
    setSummary(null);
    setMode('cards');
  }
  function startMistakes() {
    setQuestions(mistakeIds.slice(0, 8).map((q) => questionIndex[q]));
    setSummary(null);
    setMode('mistakes');
  }
  function startQuick() {
    const ids = new Set(startedLessons(progress));
    const qs = Object.values(questionIndex).filter((q) => ids.has(q.lessonId)).sort(() => Math.random() - 0.5).slice(0, 5);
    setQuestions(qs);
    setSummary(null);
    setMode('quick');
  }

  return (
    <div className="page container practice">
      <header className="practice-head">
        <div>
          <p className="kicker mono">PRACTICE HUB</p>
          <h1 className="display-1">A few minutes a day beats cramming.</h1>
          <p className="lead">Flashcards come back right before you’d forget them (that’s <strong>spaced repetition</strong>). Questions you miss land in your mistake bank until you get them right.</p>
        </div>
        <GoalRing done={doneToday} />
      </header>

      {!mode && (
        <>
          <div className="practice-tiles">
            <button className="practice-tile" style={{ '--pt': '#C6FF3D' }} onClick={startCards} disabled={!pool.length}>
              <span className="pt-count">{due.length}</span>
              <strong>Flashcards</strong>
              <span className="small">{due.length ? `${due.length} card${due.length === 1 ? '' : 's'} due for review` : 'All caught up! Review anyway?'}</span>
            </button>
            <button className="practice-tile" style={{ '--pt': '#F0A3D0' }} onClick={startMistakes} disabled={!mistakeIds.length}>
              <span className="pt-count">{mistakeIds.length}</span>
              <strong>Fix my mistakes</strong>
              <span className="small">{mistakeIds.length ? 'Re-try questions you missed in Brain.exe' : 'No mistakes saved. Nice!'}</span>
            </button>
            <button className="practice-tile" style={{ '--pt': '#BFE3FF' }} onClick={startQuick}>
              <span className="pt-count">5</span>
              <strong>Quick review</strong>
              <span className="small">5 random questions from lessons you’ve started</span>
            </button>
          </div>

          <section className="panel practice-deck">
            <div className="deck-head">
              <h3>Your card deck</h3>
              <div className="seg">
                <button className={unitFilter === 'started' ? 'on' : ''} onClick={() => setUnitFilter('started')}>My lessons</button>
                {units.filter((u) => !u.special).map((u) => (
                  <button key={u.id} className={unitFilter === String(u.id) ? 'on' : ''} onClick={() => setUnitFilter(String(u.id))}>Issue {u.id}</button>
                ))}
              </div>
            </div>
            <div className="boxes" aria-label="Cards by memory strength">
              {BOXES.map((b, k) => (
                <div key={b} className="box-col">
                  <div className="box-stack" style={{ '--h': `${Math.max(6, pool.length ? (boxes[k] / pool.length) * 100 : 0)}%`, '--c': ['#d9d4c6', '#F500A5', '#FFB020', '#FFD23F', '#7FD8FF', '#C6FF3D'][k] }}>
                    <span />
                  </div>
                  <strong className="mono">{boxes[k]}</strong>
                  <span className="small">{b}</span>
                </div>
              ))}
            </div>
            <p className="small muted">Each time you get a card right it moves up a level and comes back later (1, 2, 4, 7, then 14 days). Miss it and it drops back to “Learning”.</p>
          </section>
        </>
      )}

      {mode === 'cards' && !summary && <Flashcards deck={deck} onDone={(s) => setSummary(s)} />}

      {mode === 'cards' && summary && (
        <div className="practice-done">
          <Character id="lumi" size={110} />
          <h2>Deck complete!</h2>
          <p>You knew <strong>{summary.known}</strong> of {summary.total} cards. The ones you missed will come back tomorrow.</p>
          <div className="q-actions center">
            <button className="btn btn-ink" onClick={startCards}>Another round</button>
            <button className="btn btn-outline" onClick={() => setMode(null)}>Back to Practice Hub</button>
          </div>
        </div>
      )}

      {(mode === 'mistakes' || mode === 'quick') && (
        <div className="practice-quiz">
          <button className="link-btn small" onClick={() => setMode(null)}>← Back to Practice Hub</button>
          <h2 className="display-3">{mode === 'mistakes' ? 'Fix my mistakes' : 'Quick review'}</h2>
          <Quiz
            key={mode + questions.map((q) => q.id).join()}
            questions={questions}
            onContinue={() => setMode(null)}
            lessonDone
            onFinish={(r) => {
              const wrongMap = Object.fromEntries((r.wrongIds || []).map((q) => [q, questionIndex[q]?.lessonId]));
              fixMistakes(r.rightIds || [], wrongMap);
            }}
          />
        </div>
      )}

      {!mode && (
        <p className="small muted center">New to a topic? Cards come from the lessons you’ve opened. <Link to="/chapters">Start a lesson</Link> to add more.</p>
      )}
    </div>
  );
}
