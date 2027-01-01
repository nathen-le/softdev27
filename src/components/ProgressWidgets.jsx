import { Link } from 'react-router-dom';
import { todayKey } from '../lib/storage.js';
import { lessonOrder, lessons, units } from '../data/curriculum.js';
import { currentStreak, lessonsCompleted, levelFor } from '../context/ProgressContext.jsx';

export function Bar({ value, max, color = 'var(--lime)', label, right, small = false }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`pbar ${small ? 'small' : ''}`}>
      {(label || right) && (
        <div className="pbar-head">
          <span>{label}</span>
          <span className="mono">{right ?? `${pct}%`}</span>
        </div>
      )}
      <div className="pbar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={typeof label === 'string' ? label : undefined}>
        <span style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export function StreakCard({ progress }) {
  const streak = currentStreak(progress);
  const days = new Set(progress.days || []);
  const week = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: todayKey(d), label: d.toLocaleDateString(undefined, { weekday: 'narrow' }), today: i === 6 };
  });
  const doneToday = days.has(todayKey());
  return (
    <div className="streak-card">
      <div className="streak-top">
        <span className={`flame ${streak > 0 ? 'lit' : ''}`} aria-hidden="true">🔥</span>
        <div>
          <strong className="streak-num">{streak} day{streak === 1 ? '' : 's'}</strong>
          <span className="small">{streak === 0 ? 'Learn today to start a streak!' : doneToday ? 'Streak safe for today ✓' : 'Do one activity today to keep it going'}</span>
        </div>
      </div>
      <div className="week" aria-label="Activity over the last 7 days">
        {week.map((d) => (
          <span key={d.key} className={`wday ${days.has(d.key) ? 'on' : ''} ${d.today ? 'today' : ''}`} title={d.key}>
            <i />
            {d.label}
          </span>
        ))}
      </div>
      <span className="mono small muted">BEST STREAK: {progress.streak?.best || 0} {(progress.streak?.best || 0) === 1 ? 'DAY' : 'DAYS'}</span>
    </div>
  );
}

export function CourseProgress({ progress, xp }) {
  const done = lessonsCompleted(progress);
  const lvl = levelFor(xp);
  return (
    <div className="course-progress">
      <Bar label={<strong>Course progress</strong>} value={done} max={lessonOrder.length} right={`${done}/${lessonOrder.length} lessons`} color="var(--pink)" />
      <Bar label={<strong>Level {lvl.level} · {lvl.title}</strong>} value={lvl.into} max={lvl.need} right={`${lvl.into}/${lvl.need} XP`} />
      <div className="issue-bars">
        {units.filter((u) => !u.special).map((u) => {
          const d = u.lessons.filter((l) => progress.lessons?.[l]?.completedAt).length;
          return (
            <Link key={u.id} to={`/chapters/${u.id}`} className="issue-bar">
              <Bar small label={`${String(u.id).padStart(2, '0')} ${u.title}`} value={d} max={u.lessons.length} right={`${d}/${u.lessons.length}`} color={u.cover.bg === '#F0EDE4' ? '#111' : u.cover.bg} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function Improvements({ progress, limit = 4 }) {
  const rows = lessonOrder
    .map((id) => ({ id, l: progress.lessons?.[id] }))
    .filter((r) => r.l?.quizFirst && r.l?.quizBest)
    .map((r) => ({ ...r, gain: r.l.quizBest.pct - r.l.quizFirst.pct }))
    .sort((a, b) => b.gain - a.gain)
    .slice(0, limit);
  if (!rows.length) return <p className="small muted">Take a Brain.exe quiz and your scores will show up here. Retry any quiz to watch your score climb.</p>;
  return (
    <ul className="improve">
      {rows.map(({ id, l, gain }) => (
        <li key={id}>
          <Link to={`/lesson/${id}#quiz`} className="improve-name">{id} · {lessons[id].title}</Link>
          <div className="improve-bars">
            <span className="ib first" style={{ width: `${Math.max(l.quizFirst.pct, 4)}%` }}>{l.quizFirst.pct}%</span>
            <span className="ib best" style={{ width: `${Math.max(l.quizBest.pct, 4)}%` }}>{l.quizBest.pct}%</span>
          </div>
          <span className={`gain mono ${gain > 0 ? 'up' : ''}`}>{gain > 0 ? `+${gain}` : gain === 0 && l.quizBest.pct === 100 ? '★' : '±0'}</span>
        </li>
      ))}
    </ul>
  );
}
