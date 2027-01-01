import { Link } from 'react-router-dom';
import MagazineCover from '../components/MagazineCover.jsx';
import ProgressRoad from '../components/ProgressRoad.jsx';
import { units } from '../data/curriculum.js';
import { lessonsCompleted, useProgress } from '../context/ProgressContext.jsx';

export default function Chapters() {
  const { progress } = useProgress();
  const done = lessonsCompleted(progress);
  const unitProgress = (u) => (u.lessons.length ? u.lessons.filter((l) => progress.lessons?.[l]?.completedAt).length / u.lessons.length : 0);

  return (
    <div className="page">
      <header className="container page-head">
        <p className="kicker mono">THE CHAPTERS · VOL. 1</p>
        <h1 className="display-1">A collection of issues covering electricity, circuits, logic and hardware.</h1>
        <p className="lead">
          Each chapter is a magazine issue. Read it cover to cover, do every experiment, and pass Brain.exe to stamp it
          “READ”. You’ve completed <strong>{done} of 20</strong> lessons.
        </p>
      </header>

      <section className="container newsstand">
        {units.map((u, i) => (
          <Link key={u.id} to={u.special ? '/labs' : `/chapters/${u.id}`} className="newsstand-item" style={{ '--tilt': `${[-2, 1.5, -1, 2, -1.5, 1, -2][i]}deg` }}>
            <MagazineCover unit={u} progress={unitProgress(u)} />
            <div className="newsstand-meta">
              <span className="mono small">ISSUE {String(u.id).padStart(2, '0')}</span>
              <strong>{u.title}</strong>
              <span className="small muted">{u.special ? 'Open labs · museum · case files' : `${u.lessons.length} lessons`}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="container section">
        <div className="road-wrap">
          <div className="road-head">
            <div>
              <p className="kicker mono" style={{ color: '#C6FF3D' }}>PROGRESS TRACKER</p>
              <h2 className="display-2" style={{ color: '#F0EDE4' }}>What you’ll learn</h2>
            </div>
            <div className="road-legend mono small">
              <span><i style={{ background: '#C6FF3D' }} /> done</span>
              <span><i style={{ background: '#FFD23F' }} /> started</span>
              <span><i className="ring" /> up next</span>
            </div>
          </div>
          <ProgressRoad progress={progress} />
        </div>
      </section>
    </div>
  );
}
