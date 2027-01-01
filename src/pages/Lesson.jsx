import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { getLesson, getUnit, nextLessonId, prevLessonId } from '../data/curriculum.js';
import { getQuiz } from '../data/quizzes.js';
import { badges } from '../data/badges.js';
import { experiments } from '../features/experiments/index.js';
import Quiz from '../features/quiz/Quiz.jsx';
import Matcher from '../components/Matcher.jsx';
import LessonArt from '../components/LessonArt.jsx';
import Sticker from '../components/Sticker.jsx';
import ReadAloud from '../components/ReadAloud.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

function PosterModal({ lesson, unit, onClose, nextId }) {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const recent = badges.filter((b) => progress.badges?.[b.id] && Date.now() - progress.badges[b.id] < 60_000);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="poster-title" onClick={onClose}>
      <div className="modal poster-modal" onClick={(e) => e.stopPropagation()}>
        <div className="poster" style={{ '--pbg': unit.cover.bg, '--pink': unit.cover.ink, '--pacc': unit.cover.accent }}>
          <span className="mono small">CIRCUITCRAFT · LESSON {lesson.id} · COMPLETE</span>
          <LessonArt art={lesson.art} size={150} />
          <h2 id="poster-title">{lesson.title}</h2>
          <p>{lesson.keyIdeas.join(' · ')}</p>
          <span className="poster-date mono small">{new Date().toLocaleDateString()}</span>
        </div>
        <div className="poster-side">
          <p className="kicker mono">POSTER UNLOCKED</p>
          <h3>This poster has been pinned to your Notebook.</h3>
          {recent.length > 0 && (
            <>
              <p className="small">And you peeled off new stickers:</p>
              <div className="sticker-row">
                {recent.map((b, i) => (
                  <Sticker key={b.id} badge={b} size={70} tilt={i % 2 ? 6 : -6} showName />
                ))}
              </div>
            </>
          )}
          <div className="poster-actions">
            {nextId ? (
              <button className="btn btn-ink" onClick={() => { onClose(); navigate(`/lesson/${nextId}`); }}>
                Next lesson →
              </button>
            ) : (
              <Link className="btn btn-ink" to="/notebook">See your notebook →</Link>
            )}
            <button className="btn btn-outline" onClick={onClose}>Stay here</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Lesson() {
  const { lessonId } = useParams();
  const lesson = getLesson(lessonId);
  const { progress, markExperiment, markVocab, recordQuiz, setLast } = useProgress();
  const { hash } = useLocation();

  useEffect(() => {
    if (!lesson) return;
    setLast({ kind: 'lesson', id: lesson.id, href: `/lesson/${lesson.id}`, label: `Lesson ${lesson.id} · ${lesson.title}` });
  }, [lessonId]);

  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
    return () => clearTimeout(t);
  }, [lessonId, hash]);
  const [poster, setPoster] = useState(false);
  const wasComplete = useRef(null);

  const lp = progress.lessons?.[lessonId] || {};
  useEffect(() => {
    wasComplete.current = Boolean(progress.lessons?.[lessonId]?.completedAt);
    setPoster(false);
  }, [lessonId]);
  useEffect(() => {
    if (wasComplete.current === false && lp.completedAt) {
      wasComplete.current = true;
      setTimeout(() => setPoster(true), 900);
    }
  }, [lp.completedAt]);

  if (!lesson) return <Navigate to="/chapters" replace />;
  const unit = getUnit(lesson.unit);
  const Experiment = experiments[lesson.experiment.key];
  const nextId = nextLessonId(lesson.id);
  const prevId = prevLessonId(lesson.id);
  const steps = [
    ['read', 'Read', true],
    ['vocab', 'Vocabulary', lp.vocab],
    ['experiment', 'Experiment', lp.experiment],
    ['quiz', 'Brain.exe', lp.quizBest && lp.quizBest.pct >= 60],
  ];

  return (
    <div className="lesson" style={{ '--ubg': unit.cover.bg, '--uink': unit.cover.ink, '--uacc': unit.cover.accent }}>
      <nav className="lesson-steps" aria-label="Lesson sections">
        <div className="container lesson-steps-inner">
          <Link to={`/chapters/${unit.id}`} className="mono small crumb">
            ← ISSUE {String(unit.id).padStart(2, '0')} · {unit.title.toUpperCase()}
          </Link>
          <ol>
            {steps.map(([id, label, ok], i) => (
              <li key={id}>
                <a href={`#${id}`} className={ok && id !== 'read' ? 'ok' : ''}>
                  <span className="mono">{ok && id !== 'read' ? '✓' : `0${i + 1}`}</span> {label}
                </a>
              </li>
            ))}
          </ol>
          {lp.completedAt && <span className="badge-done mono small">COMPLETE</span>}
        </div>
      </nav>

      <header className="container lesson-hero" id="read">
        <p className="lesson-num">Lesson {lesson.id}</p>
        <div className="lesson-hero-grid">
          <div className="bowtie">
            <LessonArt art={lesson.art} size={200} />
          </div>
          <h1 className="lesson-headline">{lesson.headline}</h1>
        </div>
        <p className="lesson-big">{lesson.title}</p>
        <div className="lesson-tools">
          <ReadAloud key={lesson.id} text={`${lesson.title}. ${lesson.reading.map((r) => `${r.h}. ${r.p}`).join(' ')} Key ideas: ${lesson.keyIdeas.join('. ')}.`} label="Read this lesson aloud" />
          <span className="mono small muted">≈ {Math.max(2, Math.round(lesson.reading.map((r) => r.p).join(' ').split(' ').length / 180) + 6)} min lesson</span>
        </div>
      </header>

      <section className="container lesson-reading">
        <div className="article">
          {lesson.reading.map((r, i) => (
            <div key={r.h} className="article-block">
              <h3>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span> {r.h}
              </h3>
              <p className={i === 0 ? 'dropcap' : ''}>{r.p}</p>
            </div>
          ))}
        </div>
        <aside className="key-ideas">
          <p className="mono small">KEY IDEAS</p>
          {lesson.keyIdeas.map((k, i) => (
            <div key={k} className="sticky-note" style={{ '--tilt': `${[-2, 1.5, -1][i % 3]}deg`, background: ['#C6FF3D', '#FFD23F', '#F0A3D0'][i % 3] }}>
              {k}
            </div>
          ))}
        </aside>
      </section>

      <section className="container lesson-section" id="vocab">
        <div className="section-label">
          <span className="mono">02</span>
          <h2>Vocabulary</h2>
          <p className="muted">Match every word to its meaning. {lp.vocab && <><strong className="ok-text">✓ Done (+20 XP)</strong> · <Link to="/practice">Practice these words as flashcards →</Link></>}</p>
        </div>
        <Matcher key={lesson.id} pairs={lesson.vocab} done={Boolean(lp.vocab)} onComplete={() => markVocab(lesson.id)} />
      </section>

      <section className="container lesson-section" id="experiment">
        <div className="section-label">
          <span className="mono">03</span>
          <h2>Experiment</h2>
          <p className="muted">Goal: {lesson.experiment.goal}</p>
        </div>
        <div className={`experiment ${lp.experiment ? 'is-done' : ''}`}>
          <div className="experiment-head">
            <span className="mono small">{lesson.experiment.code}</span>
            {lp.experiment ? <span className="exp-status done mono small">✓ COMPLETE</span> : <span className="exp-status mono small">IN PROGRESS</span>}
          </div>
          <h3 className="experiment-title">{lesson.experiment.title}</h3>
          <Suspense fallback={<div className="page-loading"><span className="spinner" /> Loading experiment…</div>}>
            {Experiment ? <Experiment key={lesson.id} done={Boolean(lp.experiment)} onComplete={() => markExperiment(lesson.id)} /> : <p>Coming soon.</p>}
          </Suspense>
          <p className="model-note mono small">Simplified model for learning — real components vary.</p>
        </div>
      </section>

      <section className="container lesson-section" id="quiz">
        <div className="section-label">
          <span className="mono">04</span>
          <h2>Brain.exe</h2>
          <p className="muted">Quiz focus: {lesson.quizFocus} Score 60% or more (plus the experiment) to complete the lesson.</p>
        </div>
        <Quiz
          key={lesson.id}
          lessonId={lesson.id}
          questions={getQuiz(lesson.id)}
          best={lp.quizBest}
          latest={lp.quizLatest}
          onFinish={(r) => recordQuiz(lesson.id, r)}
          nextHref={nextId ? `/lesson/${nextId}` : '/notebook'}
          lessonDone={Boolean(lp.experiment)}
        />
      </section>

      <nav className="container lesson-pager">
        {prevId ? <Link to={`/lesson/${prevId}`} className="btn btn-outline">← Lesson {prevId}</Link> : <span />}
        {nextId && <Link to={`/lesson/${nextId}`} className="btn btn-ink">Lesson {nextId} →</Link>}
      </nav>

      {poster && <PosterModal lesson={lesson} unit={unit} nextId={nextId} onClose={() => setPoster(false)} />}
    </div>
  );
}
