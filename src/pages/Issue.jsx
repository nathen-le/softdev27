import { Link, Navigate, useParams } from 'react-router-dom';
import MagazineCover from '../components/MagazineCover.jsx';
import { getUnit, lessons, units } from '../data/curriculum.js';
import { useProgress } from '../context/ProgressContext.jsx';

export default function Issue() {
  const { unitId } = useParams();
  const unit = getUnit(unitId);
  const { progress } = useProgress();
  if (!unit) return <Navigate to="/chapters" replace />;
  if (unit.special) return <Navigate to="/labs" replace />;

  const done = unit.lessons.filter((l) => progress.lessons?.[l]?.completedAt).length;
  const nextUnit = units.find((u) => u.id === unit.id + 1);

  return (
    <div className="page container issue">
      <div className="issue-cover">
        <MagazineCover unit={unit} progress={done / unit.lessons.length} />
      </div>
      <div className="issue-contents">
        <p className="kicker mono">ISSUE {String(unit.id).padStart(2, '0')} · CONTENTS</p>
        <h1 className="display-1">{unit.title}</h1>
        <p className="lead">{unit.purpose}</p>
        <ol className="toc">
          {unit.lessons.map((id, i) => {
            const l = lessons[id];
            const p = progress.lessons?.[id] || {};
            const status = p.completedAt ? 'Complete' : p.experiment || p.quizLatest ? 'In progress' : 'Not started';
            return (
              <li key={id}>
                <Link to={`/lesson/${id}`} className="toc-row">
                  <span className="toc-page mono">p.{String((i + 1) * 8).padStart(2, '0')}</span>
                  <span className="toc-main">
                    <strong>
                      {id} — {l.title}
                    </strong>
                    <span className="small muted">Experiment: {l.experiment.title}</span>
                  </span>
                  <span className={`toc-status ${p.completedAt ? 'done' : ''}`}>{status}</span>
                  {p.quizBest && <span className="toc-score mono">{p.quizBest.pct}%</span>}
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="issue-actions">
          <Link className="btn btn-ink" to={`/lesson/${unit.lessons.find((l) => !progress.lessons?.[l]?.completedAt) || unit.lessons[0]}`}>
            {done === 0 ? 'Start reading →' : done === unit.lessons.length ? 'Read again' : 'Continue →'}
          </Link>
          {nextUnit && !nextUnit.special && (
            <Link className="btn btn-outline" to={`/chapters/${nextUnit.id}`}>Next issue: {nextUnit.title}</Link>
          )}
        </div>
      </div>
    </div>
  );
}
