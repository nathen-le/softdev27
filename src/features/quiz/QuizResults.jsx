import { Link } from 'react-router-dom';
import { correctAnswerText, resultLabel } from './quizEngine.js';

export default function QuizResults({ result, questions, responses, responseText, best, isNewBest, onRetry, nextHref, lessonDone, onContinue }) {
  const { label, tone } = resultLabel(result.pct);
  const wrong = questions.filter((q) => result.wrongIds.includes(q.id));
  return (
    <div className="q-results">
      <div className={`q-score tone-${tone}`}>
        <div className="q-score-ring" style={{ '--pct': result.pct }}>
          <span>{result.pct}%</span>
        </div>
        <div>
          <p className="mono small">BRAIN.EXE · RESULTS</p>
          <h3>{label}</h3>
          <p>
            You scored <strong>{result.score} / {result.total}</strong>.
            {best && <> Best attempt: <strong>{best.pct}%</strong>.</>}
          </p>
          {isNewBest && result.pct > 0 && <p className="achv">🏆 New personal best!</p>}
          {result.pct === 100 && <p className="achv">⭐ Achievement: Perfect Score</p>}
          {result.pct >= 60 && !lessonDone && <p className="small">Finish the experiment above to complete this lesson.</p>}
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="q-review">
          <h4>Questions to revisit</h4>
          <ul>
            {wrong.map((q) => (
              <li key={q.id}>
                <p className="q-review-q">{q.question}</p>
                <p className="small">
                  You said: <span className="bad-text">{responseText(q, responses[q.id])}</span> · Answer:{' '}
                  <span className="ok-text">{correctAnswerText(q)}</span>
                </p>
                <p className="small muted">{q.explanation}</p>
              </li>
            ))}
          </ul>
          {!onContinue && <p className="small">📥 These questions were saved to your <Link to="/practice">mistake bank</Link>. Get them right in the Practice Hub to clear them.</p>}
          {result.topics.length > 0 && (
            <div className="q-topics">
              <span className="mono small">RECOMMENDED TOPICS TO REVIEW:</span>
              {result.topics.map((t) => (
                <a key={t} href="#read" className="chip">{t}</a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="q-actions">
        <button className="btn btn-outline" onClick={onRetry}>↺ Retry quiz</button>
        {onContinue ? <button className="btn btn-ink" onClick={onContinue}>Continue →</button> : <Link className="btn btn-ink" to={nextHref}>Continue learning →</Link>}
      </div>
    </div>
  );
}
