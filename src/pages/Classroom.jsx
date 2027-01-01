import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Character, { Avatar } from '../components/Character.jsx';
import { Bar } from '../components/ProgressWidgets.jsx';
import { lessonOrder, lessons, units } from '../data/curriculum.js';
import { quizzes } from '../data/quizzes.js';
import { useAuth, friendlyAuthError } from '../context/AuthContext.jsx';
import { computeXP, currentStreak, lessonsCompleted, useProgress } from '../context/ProgressContext.jsx';
import { createClass, deleteClass, joinClass, leaveClass, listenClass, listenMyClasses, listenStudents, removeStudent, setAssignment } from '../lib/classroom.js';
import { todayKey } from '../lib/storage.js';

const questionText = Object.fromEntries(Object.entries(quizzes).flatMap(([lid, qs]) => qs.map((q) => [q.id, { text: q.question, lessonId: lid }])));

function seeded(n) {
  let s = n * 9973 + 17;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function sampleStudents() {
  const names = [['sparky_07', 'volt', '#C6FF3D'], ['ohm_my_god', 'ohmie', '#E74132'], ['ledzeppelin', 'lumi', '#F500A5'], ['chipmunk42', 'chip', '#344AC4'], ['bit_by_bit', 'bitsy', '#FFD23F'], ['coolfan', 'whirl', '#7FD8FF'], ['cap_tain', 'cappy', '#FFB020'], ['ramen_ram', 'rammy', '#2BB673'], ['circuit_sam', 'volt', '#F0EDE4'], ['logic_lou', 'chip', '#C6FF3D']];
  return names.map(([username, avatar, color], k) => {
    const rnd = seeded(k + 3);
    const reach = Math.floor(2 + rnd() * 14);
    const progress = { lessons: {}, badges: {}, days: [], mistakes: {}, streak: {} };
    lessonOrder.slice(0, reach).forEach((id, i) => {
      const hard = ['1.3', '2.2', '4.1', '5.4'].includes(id);
      const first = Math.round(Math.max(20, Math.min(100, (hard ? 45 : 70) + (rnd() - 0.5) * 50)) / 20) * 20;
      const best = Math.min(100, first + Math.round((rnd() * 2) * 20));
      const done = i < reach - 1 || rnd() > 0.5;
      progress.lessons[id] = { experiment: done, vocab: true, quizFirst: { pct: first }, quizBest: { pct: best }, quizLatest: { pct: best }, ...(done && best >= 60 ? { completedAt: 1 } : {}) };
      if (best < 100) (quizzes[id] || []).forEach((q, qi) => { if (rnd() < (hard && qi < 2 ? 0.7 : 0.12)) progress.mistakes[q.id] = { lessonId: id }; });
    });
    const streak = rnd() < 0.3 ? 0 : Math.floor(1 + rnd() * 8);
    for (let d = 0; d < 14; d += 1) {
      if (d < streak || (d > streak + 1 && rnd() > 0.65)) {
        const day = new Date();
        day.setDate(day.getDate() - d);
        progress.days.push(todayKey(day));
      }
    }
    progress.days.sort();
    progress.streak = { last: streak ? todayKey() : progress.days[progress.days.length - 1], count: streak, best: streak + 2 };
    Object.keys(progress.lessons).slice(0, Math.floor(reach / 2)).forEach((_, i) => (progress.badges[`b${i}`] = 1));
    return { id: `sample-${k}`, username, avatar, color, progress, xp: computeXP(progress) };
  });
}

function insights(students) {
  const perLesson = lessonOrder.map((id) => {
    const scores = students.map((s) => s.progress?.lessons?.[id]?.quizBest?.pct).filter((x) => x != null);
    const done = students.filter((s) => s.progress?.lessons?.[id]?.completedAt).length;
    return { id, avg: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null, tried: scores.length, done };
  });
  const struggling = perLesson.filter((l) => l.avg != null && l.avg < 75).sort((a, b) => a.avg - b.avg).slice(0, 4);
  const mistakeCounts = {};
  students.forEach((s) => Object.keys(s.progress?.mistakes || {}).forEach((q) => (mistakeCounts[q] = (mistakeCounts[q] || 0) + 1)));
  const topMistakes = Object.entries(mistakeCounts).filter(([q]) => questionText[q]).sort((a, b) => b[1] - a[1]).slice(0, 4);
  return { perLesson, struggling, topMistakes };
}

function lastActive(p) {
  const d = (p?.days || []).slice(-1)[0];
  if (!d) return 'never';
  const diff = Math.round((new Date(todayKey()) - new Date(d)) / 86400000);
  return diff <= 0 ? 'today' : diff === 1 ? 'yesterday' : `${diff} days ago`;
}

function toCSV(students) {
  const head = ['username', 'lessons_completed', 'xp', 'streak', 'last_active', 'avg_best_quiz', 'open_mistakes', ...lessonOrder.map((id) => `quiz_${id}`)];
  const rows = students.map((s) => {
    const p = s.progress || {};
    const bests = lessonOrder.map((id) => p.lessons?.[id]?.quizBest?.pct ?? '');
    const nums = bests.filter((x) => x !== '');
    return [s.username, lessonsCompleted(p), computeXP(p), currentStreak(p), lastActive(p), nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : '', Object.keys(p.mistakes || {}).length, ...bests];
  });
  return [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
}

export function Dashboard({ cls, students, onAssign, onRemove, sample = false }) {
  const [sort, setSort] = useState('lessons');
  const info = useMemo(() => insights(students), [students]);
  const sorted = [...students].sort((a, b) => {
    if (sort === 'name') return a.username.localeCompare(b.username);
    if (sort === 'xp') return computeXP(b.progress || {}) - computeXP(a.progress || {});
    return lessonsCompleted(b.progress || {}) - lessonsCompleted(a.progress || {});
  });
  const activeToday = students.filter((s) => (s.progress?.days || []).includes(todayKey())).length;
  const avgLessons = students.length ? (students.reduce((a, s) => a + lessonsCompleted(s.progress || {}), 0) / students.length).toFixed(1) : 0;

  function download() {
    const blob = new Blob([toCSV(students)], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${cls.name.replace(/\W+/g, '-').toLowerCase()}-progress.csv`;
    a.click();
  }

  return (
    <div className="dash">
      <div className="dash-head">
        <div>
          <p className="mono small muted">{sample ? 'SAMPLE CLASS · PREVIEW' : `CLASS CODE ${cls.code}`}</p>
          <h2 className="display-3">{cls.name}</h2>
          {!sample && <p className="small">Students join at <strong>Classroom → Join a class</strong> with code <strong className="mono code-pill">{cls.code}</strong></p>}
        </div>
        <div className="q-actions">
          <button className="btn btn-sm btn-outline" onClick={download} disabled={!students.length}>⬇ Export CSV</button>
          <button className="btn btn-sm btn-outline" onClick={() => window.print()}>🖨 Print report</button>
        </div>
      </div>

      <div className="dash-stats">
        <div><span className="mono small">STUDENTS</span><strong>{students.length}</strong></div>
        <div><span className="mono small">ACTIVE TODAY</span><strong>{activeToday}</strong></div>
        <div><span className="mono small">AVG LESSONS DONE</span><strong>{avgLessons}/20</strong></div>
        <div><span className="mono small">LONGEST STREAK</span><strong>{Math.max(0, ...students.map((s) => currentStreak(s.progress || {})))}🔥</strong></div>
      </div>

      <div className="dash-grid">
        <section className="panel">
          <h3>Assign a lesson</h3>
          <p className="small muted">Students see it at the top of their home page.</p>
          <select value={cls.assigned || ''} onChange={(e) => onAssign(e.target.value || null)} aria-label="Assigned lesson">
            <option value="">No assignment</option>
            {lessonOrder.map((id) => (
              <option key={id} value={id}>Lesson {id} · {lessons[id].title}</option>
            ))}
          </select>
          {cls.assigned && (
            <Bar label={`Finished Lesson ${cls.assigned}`} value={students.filter((s) => s.progress?.lessons?.[cls.assigned]?.completedAt).length} max={students.length || 1} right={`${students.filter((s) => s.progress?.lessons?.[cls.assigned]?.completedAt).length}/${students.length}`} color="var(--pink)" />
          )}
        </section>

        <section className="panel">
          <h3>Needs attention</h3>
          {info.struggling.length === 0 ? (
            <p className="small muted">No weak spots yet. Quiz averages are all 75% or higher.</p>
          ) : (
            <ul className="attn">
              {info.struggling.map((l) => (
                <li key={l.id}>
                  <Link to={`/lesson/${l.id}`}><strong>{l.id}</strong> {lessons[l.id].title}</Link>
                  <Bar small value={l.avg} max={100} right={`avg ${l.avg}%`} color={l.avg < 60 ? 'var(--red)' : '#FFB020'} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <h3>Most-missed questions</h3>
          {info.topMistakes.length === 0 ? (
            <p className="small muted">No saved mistakes across the class.</p>
          ) : (
            <ol className="missed">
              {info.topMistakes.map(([q, n]) => (
                <li key={q}>
                  <span>{questionText[q].text}</span>
                  <span className="mono small muted">Lesson {questionText[q].lessonId} · {n} student{n === 1 ? '' : 's'}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="panel">
          <h3>Class progress by issue</h3>
          {units.filter((u) => !u.special).map((u) => {
            const total = u.lessons.length * (students.length || 1);
            const done = students.reduce((a, s) => a + u.lessons.filter((l) => s.progress?.lessons?.[l]?.completedAt).length, 0);
            return <Bar key={u.id} small label={`${String(u.id).padStart(2, '0')} ${u.title}`} value={done} max={total} color={u.cover.bg === '#F0EDE4' ? '#111' : u.cover.bg} />;
          })}
        </section>
      </div>

      <section className="panel roster-panel">
        <div className="deck-head">
          <h3>Students</h3>
          <div className="seg">
            {[['lessons', 'Most lessons'], ['xp', 'Most XP'], ['name', 'A–Z']].map(([k, l]) => (
              <button key={k} className={sort === k ? 'on' : ''} onClick={() => setSort(k)}>{l}</button>
            ))}
          </div>
        </div>
        {students.length === 0 ? (
          <p className="muted">No students yet. Share the class code <strong className="mono">{cls.code}</strong>.</p>
        ) : (
          <div className="table-wrap">
            <table className="roster">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Progress</th>
                  <th>XP</th>
                  <th>Streak</th>
                  <th>Last active</th>
                  <th>Quiz avg</th>
                  <th>Mistakes</th>
                  {!sample && <th />}
                </tr>
              </thead>
              <tbody>
                {sorted.map((s) => {
                  const p = s.progress || {};
                  const bests = lessonOrder.map((id) => p.lessons?.[id]?.quizBest?.pct).filter((x) => x != null);
                  const avg = bests.length ? Math.round(bests.reduce((a, b) => a + b, 0) / bests.length) : null;
                  return (
                    <tr key={s.id}>
                      <td><span className="roster-name"><Avatar profile={s} size={32} /> {sample ? s.username : <Link to={`/profile/${s.id}`}>{s.username}</Link>}</span></td>
                      <td className="roster-bar"><Bar small value={lessonsCompleted(p)} max={20} right={`${lessonsCompleted(p)}/20`} color="var(--lime)" /></td>
                      <td className="mono">{computeXP(p)}</td>
                      <td className="mono">{currentStreak(p)}🔥</td>
                      <td className="small">{lastActive(p)}</td>
                      <td className={`mono ${avg != null && avg < 60 ? 'bad-text' : ''}`}>{avg != null ? `${avg}%` : '—'}</td>
                      <td className="mono">{Object.keys(p.mistakes || {}).length}</td>
                      {!sample && <td><button className="link-btn small" onClick={() => window.confirm(`Remove ${s.username} from this class?`) && onRemove(s.id)}>remove</button></td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function SampleDashboard() {
  const [cls, setCls] = useState({ name: 'Period 3 · Intro to Engineering', code: 'SAMPLE', assigned: '2.2' });
  const students = useMemo(sampleStudents, []);
  return <Dashboard cls={cls} students={students} sample onAssign={(a) => setCls((c) => ({ ...c, assigned: a }))} />;
}

function StudentJoin() {
  const { profile } = useAuth();
  const { setFlag } = useProgress();
  const [code, setCode] = useState('');
  const [cls, setCls] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!profile?.classCode) {
      setCls(null);
      return undefined;
    }
    return listenClass(profile.classCode, setCls);
  }, [profile?.classCode]);

  async function join(e) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      await joinClass(profile, code);
      setFlag('classJoined');
      setCode('');
    } catch (e2) {
      setErr(e2.code ? friendlyAuthError(e2) : e2.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel">
      <h3>Join a class <span className="mono small muted">(students)</span></h3>
      {cls ? (
        <div className="joined">
          <p>You’re in <strong>{cls.name}</strong> with {cls.teacherName}.</p>
          {cls.assigned && <Link className="btn btn-lime btn-sm" to={`/lesson/${cls.assigned}`}>📌 Assigned: Lesson {cls.assigned} →</Link>}
          <button className="link-btn small" onClick={() => leaveClass(profile)}>Leave class</button>
        </div>
      ) : (
        <form onSubmit={join} className="search-row">
          <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))} placeholder="6-letter class code" aria-label="Class code" className="mono" />
          <button className="btn btn-ink" disabled={busy || code.length < 6}>Join</button>
        </form>
      )}
      {err && <p className="bad-text small">{err}</p>}
    </section>
  );
}

function TeacherArea() {
  const { profile } = useAuth();
  const [classes, setClasses] = useState([]);
  const [active, setActive] = useState(null);
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => listenMyClasses(profile.uid, setClasses), [profile.uid]);
  useEffect(() => {
    if (!active) return undefined;
    return listenStudents(active, setStudents);
  }, [active]);
  useEffect(() => {
    if (!active && classes.length) setActive(classes[0].code);
  }, [classes, active]);

  const cls = classes.find((c) => c.code === active);

  async function create(e) {
    e.preventDefault();
    setErr('');
    try {
      const code = await createClass(profile, name);
      setName('');
      setActive(code);
    } catch (e2) {
      setErr(friendlyAuthError(e2));
    }
  }

  return (
    <>
      <section className="panel">
        <h3>Teach a class <span className="mono small muted">(teachers & club leaders)</span></h3>
        <form onSubmit={create} className="search-row">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Class name, e.g. Period 3 Engineering" aria-label="New class name" maxLength={40} />
          <button className="btn btn-ink">Create class</button>
        </form>
        {err && <p className="bad-text small">{err}</p>}
        {classes.length > 0 && (
          <div className="seg class-tabs">
            {classes.map((c) => (
              <button key={c.code} className={active === c.code ? 'on' : ''} onClick={() => setActive(c.code)}>{c.name} · {c.code}</button>
            ))}
          </div>
        )}
      </section>
      {cls && (
        <>
          <Dashboard cls={cls} students={students} onAssign={(a) => setAssignment(cls.code, a)} onRemove={(uid) => removeStudent(cls.code, uid)} />
          <button className="link-btn small danger" onClick={async () => { if (window.confirm(`Delete “${cls.name}”? Students stay, but the class and roster are removed.`)) { await deleteClass(cls.code); setActive(null); } }}>Delete this class</button>
        </>
      )}
    </>
  );
}

export default function Classroom() {
  const { firebaseReady, user, profile } = useAuth();
  const [preview, setPreview] = useState(false);
  const signedIn = firebaseReady && user && profile;

  return (
    <div className="page container classroom">
      <header className="page-head class-head">
        <div>
          <p className="kicker mono">FOR TEACHERS, CLUBS & TSA CHAPTERS</p>
          <h1 className="display-1">Teach with CircuitCraft.</h1>
          <p className="lead">Create a class, share a 6-letter code, and see every student’s lessons, quiz scores, streaks and most-missed questions in one dashboard. Assign a lesson, export a CSV or print a report.</p>
          <div className="q-actions">
            <button className={`btn ${preview ? 'btn-ink' : 'btn-lime'}`} onClick={() => setPreview((p) => !p)}>{preview ? 'Hide sample dashboard' : '👀 Preview with a sample class'}</button>
            {!signedIn && <Link className="btn btn-outline" to="/login">Log in to create a real class</Link>}
          </div>
        </div>
        <Character id="chip" size={150} />
      </header>

      {preview && <SampleDashboard />}

      {signedIn ? (
        <div className="class-areas">
          <StudentJoin />
          <TeacherArea />
        </div>
      ) : (
        !preview && (
          <div className="class-how">
            {[
              ['1', 'Create a class', 'Log in and name your class. You get a 6-letter code.'],
              ['2', 'Students join', 'Students log in and enter the code under Classroom → Join a class.'],
              ['3', 'Watch them grow', 'See progress, streaks, quiz averages and the questions your class finds hardest.'],
              ['4', 'Act on it', 'Assign a lesson, export a CSV, or print a report for parents and admins.'],
            ].map(([n, t, d]) => (
              <div key={n} className="step-card"><span className="mono">{n}</span><strong>{t}</strong><p className="small">{d}</p></div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
