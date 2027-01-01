import { Link } from 'react-router-dom';
import Character from './Character.jsx';
import { CourseProgress, Improvements, StreakCard } from './ProgressWidgets.jsx';
import { lessonOrder, lessons } from '../data/curriculum.js';
import { resumeTarget, useProgress } from '../context/ProgressContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function WelcomeBack() {
  const { progress, xp } = useProgress();
  const { profile } = useAuth();
  const target = resumeTarget(progress, lessons, lessonOrder);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return (
    <section className="container welcome-back" aria-label="Your progress">
      <div className="wb-main">
        <div className="wb-hello">
          <Character id={profile?.avatar || 'volt'} size={64} />
          <div>
            <p className="kicker mono">WELCOME BACK</p>
            <h2>{hello}{profile?.displayName ? `, ${profile.displayName}` : ''}!</h2>
          </div>
        </div>
        <Link to={target.href} className="resume-card">
          <span className="mono small">PICK UP WHERE YOU LEFT OFF</span>
          <strong>{target.title}</strong>
          <span className="resume-step">Next: {target.step}</span>
          <span className="btn btn-ink">Continue →</span>
        </Link>
        <div className="wb-improve">
          <p className="mono small">QUIZ IMPROVEMENT · FIRST TRY → BEST</p>
          <Improvements progress={progress} limit={3} />
        </div>
      </div>
      <div className="wb-side">
        <StreakCard progress={progress} />
        <CourseProgress progress={progress} xp={xp} />
      </div>
    </section>
  );
}
