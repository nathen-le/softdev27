import { useMemo, useState } from 'react';
import QuestionRenderer from './QuestionRenderer.jsx';
import QuizFeedback from './QuizFeedback.jsx';
import QuizResults from './QuizResults.jsx';
import { isAnswered, isCorrect, responseText, scoreQuiz, shuffleOptions } from './quizEngine.js';
import './quiz.css';

export default function Quiz({ questions, best, latest, onFinish, nextHref = '/chapters', lessonDone = false, onContinue }) {
  const [attempt, setAttempt] = useState(0);
  const qs = useMemo(() => questions.map(shuffleOptions), [questions, attempt]);
  const [phase, setPhase] = useState('intro');
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [locked, setLocked] = useState(false);
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState(null);
  const [prevBest, setPrevBest] = useState(best);

  const q = qs[index];

  function start() {
    setAttempt((a) => a + 1);
    setResponses({});
    setIndex(0);
    setLocked(false);
    setHint(false);
    setResult(null);
    setPrevBest(best);
    setPhase('question');
  }

  function lock() {
    if (!isAnswered(q, responses[q.id]) || locked) return;
    setLocked(true);
  }

  function next() {
    if (index < qs.length - 1) {
      setIndex((i) => i + 1);
      setLocked(false);
      setHint(false);
    } else {
      const r = scoreQuiz(qs, responses);
      setResult(r);
      setPhase('results');
      onFinish?.({ score: r.score, total: r.total, pct: r.pct, wrongIds: r.wrongIds, rightIds: qs.filter((x) => !r.wrongIds.includes(x.id)).map((x) => x.id) });
    }
  }

  if (!questions.length) return null;

  if (phase === 'intro') {
    return (
      <div className="brain">
        <div className="brain-screen">
          <p className="mono">&gt; BRAIN.EXE v1.0</p>
          <p className="mono">&gt; {questions.length} questions loaded · explanations enabled</p>
          {best ? (
            <p className="mono">
              &gt; best attempt: {best.pct}% · latest: {latest?.pct ?? best.pct}%
            </p>
          ) : (
            <p className="mono">&gt; no attempts yet<span className="cursor">_</span></p>
          )}
        </div>
        <button className="btn btn-lime btn-lg" onClick={start}>
          {best ? 'Run it again' : 'Boot Brain.exe'} →
        </button>
      </div>
    );
  }

  if (phase === 'results') {
    return (
      <div className="brain">
        <QuizResults
          result={result}
          questions={qs}
          responses={responses}
          responseText={responseText}
          best={best}
          isNewBest={!prevBest || result.pct > prevBest.pct}
          onRetry={start}
          nextHref={nextHref}
          lessonDone={lessonDone}
          onContinue={onContinue}
        />
      </div>
    );
  }

  const answered = isAnswered(q, responses[q.id]);
  return (
    <div className="brain">
      <div className="q-progress" aria-label={`Question ${index + 1} of ${qs.length}`}>
        {qs.map((x, i) => (
          <span
            key={x.id}
            className={i < index ? (isCorrect(x, responses[x.id]) ? 'good' : 'bad') : i === index ? 'now' : ''}
          />
        ))}
      </div>
      <p className="mono small muted">QUESTION {index + 1} / {qs.length}</p>
      <QuestionRenderer
        question={q}
        value={responses[q.id]}
        locked={locked}
        onChange={(v) => setResponses((r) => ({ ...r, [q.id]: typeof v === 'function' ? v(r[q.id]) : v }))}
        onSubmit={lock}
      />
      {!locked && q.hint && (
        <div className="q-hint">
          {hint ? <p>💡 {q.hint}</p> : <button className="link-btn" onClick={() => setHint(true)}>Need a hint?</button>}
        </div>
      )}
      {locked && <QuizFeedback question={q} correct={isCorrect(q, responses[q.id])} />}
      <div className="q-actions">
        {!locked ? (
          <button className="btn btn-ink" disabled={!answered} onClick={lock}>
            Lock it in
          </button>
        ) : (
          <button className="btn btn-lime" onClick={next} autoFocus>
            {index < qs.length - 1 ? 'Next question →' : 'See results →'}
          </button>
        )}
      </div>
    </div>
  );
}
