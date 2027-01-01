import { Link } from 'react-router-dom';
import Sticker from '../components/Sticker.jsx';
import LessonArt from '../components/LessonArt.jsx';
import PartArt from '../components/PartArt.jsx';
import { badges } from '../data/badges.js';
import { lessonOrder, lessons, units } from '../data/curriculum.js';
import { exhibits } from '../data/museum.js';
import { cases } from '../data/mysteries.js';
import { levelFor, lessonsCompleted, useProgress } from '../context/ProgressContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { CourseProgress, Improvements, StreakCard } from '../components/ProgressWidgets.jsx';
import SkillRadar from '../components/SkillRadar.jsx';
import { downloadCertificate } from '../lib/certificate.js';
import { load, save } from '../lib/storage.js';
import { useState } from 'react';

function Spine({ unit, progress }) {
  const done = unit.lessons.filter((l) => progress.lessons?.[l]?.completedAt).length;
  return (
    <Link to={`/chapters/${unit.id}`} className="spine" style={{ background: unit.cover.bg, color: unit.cover.ink, '--h': `${190 + (unit.id % 3) * 18}px` }}>
      <span className="spine-issue mono">{String(unit.id).padStart(2, '0')}</span>
      <span className="spine-title">{unit.coverWord}</span>
      <span className="spine-prog mono">{done}/{unit.lessons.length}</span>
    </Link>
  );
}

export default function Notebook() {
  const { progress, xp } = useProgress();
  const { user, profile } = useAuth();
  const [certName, setCertName] = useState(() => load('circuitcraft-cert-name', '') || profile?.displayName || '');
  const unitDone = (u) => u.lessons.every((l) => progress.lessons?.[l]?.completedAt);
  const allDone = lessonOrder.every((id) => progress.lessons?.[id]?.completedAt);
  function cert(u) {
    save('circuitcraft-cert-name', certName);
    if (u === 'all') {
      downloadCertificate({ name: certName, title: 'The Complete CircuitCraft Course', subtitle: '20 lessons · 20 experiments · 6 issues of electronics and computer hardware', skills: real.map((x) => x.title), color: '#F500A5' }, 'circuitcraft-course-certificate.png');
    } else {
      downloadCertificate({ name: certName, title: `Issue ${String(u.id).padStart(2, '0')}: ${u.title}`, subtitle: u.purpose, skills: u.lessons.map((l) => lessons[l].title), color: u.cover.bg === '#111111' ? '#C6FF3D' : u.cover.bg }, `circuitcraft-issue-${u.id}-certificate.png`);
    }
  }
  const lvl = levelFor(xp);
  const real = units.filter((u) => !u.special);
  const isRead = (u) => u.lessons.every((l) => progress.lessons?.[l]?.completedAt);
  const reading = real.filter((u) => !isRead(u) && u.lessons.some((l) => progress.lessons?.[l]));
  const read = real.filter(isRead);
  const unread = real.filter((u) => !isRead(u) && !u.lessons.some((l) => progress.lessons?.[l]));
  const posters = lessonOrder.filter((id) => progress.lessons?.[id]?.completedAt);
  const earned = badges.filter((b) => progress.badges?.[b.id]);
  const solved = Object.entries(progress.mysteries || {}).filter(([, m]) => m.solved);

  return (
    <div className="page notebook">
      <div className="container">
        <header className="nb-head">
          <div>
            <p className="kicker mono">PERSONAL ENGINEERING NOTEBOOK</p>
            <h1 className="display-1">{user ? 'My notebook' : 'Guest notebook'}</h1>
            {!user && <p className="small muted">Saved in this browser only. <Link to="/login">Log in</Link> to keep it forever.</p>}
          </div>
          <div className="nb-level">
            <span className="mono small">LEVEL {lvl.level}</span>
            <strong>{lvl.title}</strong>
            <div className="build-bar"><span style={{ width: `${(lvl.into / lvl.need) * 100}%` }} /></div>
            <span className="mono small">{lvl.into}/{lvl.need} XP to level {lvl.level + 1} · total {xp} XP</span>
          </div>
        </header>

        <section className="nb-section">
          <h2 className="nb-h">Progress report</h2>
          <div className="report">
            <StreakCard progress={progress} />
            <div className="report-card"><CourseProgress progress={progress} xp={xp} /></div>
            <div className="report-card radar-card">
              <p className="mono small">SKILL MASTERY</p>
              <SkillRadar progress={progress} size={300} />
            </div>
            <div className="report-card">
              <p className="mono small">QUIZ IMPROVEMENT · FIRST TRY → BEST</p>
              <Improvements progress={progress} limit={6} />
            </div>
          </div>
        </section>

        <section className="nb-section">
          <h2 className="nb-h">Bookshelf</h2>
          <div className="shelves">
            <div className="shelf">
              <span className="shelf-label mono small">READING</span>
              <div className="shelf-books">{reading.length ? reading.map((u) => <Spine key={u.id} unit={u} progress={progress} />) : <span className="muted small">Start an issue and it’ll sit here.</span>}</div>
            </div>
            <div className="shelf">
              <span className="shelf-label mono small">READ</span>
              <div className="shelf-books">{read.length ? read.map((u) => <Spine key={u.id} unit={u} progress={progress} />) : <span className="muted small">Finish every lesson in an issue to shelve it here.</span>}</div>
            </div>
            <div className="shelf">
              <span className="shelf-label mono small">UP NEXT</span>
              <div className="shelf-books">{unread.map((u) => <Spine key={u.id} unit={u} progress={progress} />)}</div>
            </div>
          </div>
        </section>

        <section className="nb-section">
          <h2 className="nb-h">Certificates</h2>
          <div className="cert-name">
            <label className="field">
              <span className="small">Name on your certificates (first name or nickname)</span>
              <input value={certName} maxLength={40} onChange={(e) => setCertName(e.target.value)} placeholder="Your name" />
            </label>
          </div>
          <div className="certs">
            {real.map((u) => {
              const ok = unitDone(u);
              return (
                <div key={u.id} className={`cert ${ok ? 'earned' : ''}`} style={{ '--cc': u.cover.bg }}>
                  <span className="mono small">ISSUE {String(u.id).padStart(2, '0')}</span>
                  <strong>{u.title}</strong>
                  {ok ? <button className="btn btn-sm btn-ink" onClick={() => cert(u)}>⬇ Download</button> : <span className="small muted">🔒 Finish all {u.lessons.length} lessons</span>}
                </div>
              );
            })}
            <div className={`cert big ${allDone ? 'earned' : ''}`} style={{ '--cc': '#F500A5' }}>
              <span className="mono small">THE WHOLE COURSE</span>
              <strong>CircuitCraft Certified Engineer</strong>
              {allDone ? <button className="btn btn-sm btn-ink" onClick={() => cert('all')}>⬇ Download</button> : <span className="small muted">🔒 {lessonsCompleted(progress)}/20 lessons</span>}
            </div>
          </div>
        </section>

        <section className="nb-section scrap">
          <h2 className="nb-h">Sticker page <span className="mono small muted">{earned.length}/{badges.length}</span></h2>
          <div className="scrap-board">
            {badges.map((b, i) => (
              <div key={b.id} className="scrap-sticker" style={{ '--r': `${((i * 53) % 24) - 12}deg` }}>
                <Sticker badge={b} size={100} locked={!progress.badges?.[b.id]} showName />
              </div>
            ))}
          </div>
        </section>

        <section className="nb-section">
          <h2 className="nb-h">Lesson posters <span className="mono small muted">{posters.length}/20</span></h2>
          {posters.length === 0 ? (
            <p className="muted">Complete a lesson (experiment + Brain.exe ≥ 60%) to pin its poster here.</p>
          ) : (
            <div className="poster-wall">
              {posters.map((id, i) => {
                const l = lessons[id];
                const u = units.find((x) => x.id === l.unit);
                return (
                  <Link key={id} to={`/lesson/${id}`} className="mini-poster" style={{ background: u.cover.bg, color: u.cover.ink, '--r': `${((i * 41) % 10) - 5}deg` }}>
                    <span className="tape" />
                    <span className="mono small">LESSON {id}</span>
                    <LessonArt art={l.art} size={80} />
                    <strong>{l.title}</strong>
                    {progress.lessons[id].quizBest && <span className="mono small">BEST {progress.lessons[id].quizBest.pct}%</span>}
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <section className="nb-section">
          <h2 className="nb-h">Quiz log</h2>
          <div className="table-wrap">
            <table className="log">
              <thead><tr><th>Lesson</th><th>First try</th><th>Latest</th><th>Best</th><th>Status</th></tr></thead>
              <tbody>
                {lessonOrder.map((id) => {
                  const lp = progress.lessons?.[id];
                  return (
                    <tr key={id}>
                      <td><Link to={`/lesson/${id}`}>{id} · {lessons[id].title}</Link></td>
                      <td className="mono">{lp?.quizFirst ? `${lp.quizFirst.pct}%` : '—'}</td>
                      <td className="mono">{lp?.quizLatest ? `${lp.quizLatest.pct}%` : '—'}</td>
                      <td className="mono">{lp?.quizBest ? `${lp.quizBest.pct}%` : '—'}</td>
                      <td>{lp?.completedAt ? '✓ complete' : lp ? 'in progress' : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="small muted">{lessonsCompleted(progress)} of 20 lessons complete.</p>
        </section>

        <div className="nb-two">
          <section className="nb-section">
            <h2 className="nb-h">Saved builds</h2>
            {(progress.builds || []).length === 0 ? (
              <p className="muted">Build, boot and save a PC in the <Link to="/labs/build">Motherboard Playground</Link>.</p>
            ) : (
              <div className="builds">
                {progress.builds.map((b) => (
                  <div key={b.id} className="build-chip" style={{ '--rgb': b.rgb }}>
                    <PartArt part="tower" size={64} colors={{ a: b.caseColor, b: b.rgb }} />
                    <div><strong>{b.name}</strong><span className="small muted">{new Date(b.at).toLocaleDateString()}</span></div>
                  </div>
                ))}
              </div>
            )}
          </section>
          <section className="nb-section">
            <h2 className="nb-h">Discoveries</h2>
            <p className="small">Museum exhibits visited: <strong>{(progress.museumVisited || []).length}/{exhibits.length}</strong></p>
            <div className="chips">
              {(progress.museumVisited || []).map((id) => {
                const e = exhibits.find((x) => x.id === id);
                return e ? <Link key={id} to={`/museum#${id}`} className="chip">{e.name}</Link> : null;
              })}
            </div>
            <p className="small" style={{ marginTop: 16 }}>Case files closed: <strong>{solved.length}</strong></p>
            <div className="chips">
              {solved.map(([k, m]) => <span key={k} className="chip">{cases.find((c) => c.id === m.caseId)?.title.replace('The Case of the ', '') || k}</span>)}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
