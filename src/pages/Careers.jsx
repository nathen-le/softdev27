import { useState } from 'react';
import { Link } from 'react-router-dom';
import PartArt from '../components/PartArt.jsx';
import { careers, projects, resources, roadmap } from '../data/careers.js';
import { units } from '../data/curriculum.js';
import { unitMastery } from '../components/SkillRadar.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

function fit(progress, career) {
  const vals = career.units.map((id) => unitMastery(progress, units.find((u) => u.id === id)));
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

export default function Careers() {
  const { progress } = useProgress();
  const [open, setOpen] = useState(null);
  const ranked = careers.map((c) => ({ ...c, fit: fit(progress, c) })).sort((a, b) => b.fit - a.fit);
  const hasProgress = ranked[0].fit > 0.05;

  return (
    <div className="page container careers">
      <header className="page-head careers-head">
        <p className="kicker mono">WHERE THIS CAN TAKE YOU</p>
        <h1 className="display-1">Today: a blinking LED. Someday: the next Mars rover.</h1>
        <p className="lead">Everything you practice on CircuitCraft is the first step of a real career. Here’s where the path goes after the classroom, and what to try next.</p>
      </header>

      {hasProgress && (
        <section className="fit-strip">
          <p className="mono small">BASED ON YOUR SKILLS SO FAR, YOU’D ENJOY…</p>
          <div className="fit-list">
            {ranked.slice(0, 3).map((c) => (
              <button key={c.id} className="fit-card" style={{ '--cc': c.color }} onClick={() => { setOpen(c.id); document.getElementById(`career-${c.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
                <PartArt part={c.part} size={48} />
                <span>
                  <strong>{c.title}</strong>
                  <span className="pbar-track"><span style={{ width: `${Math.round(c.fit * 100)}%`, background: 'var(--ink)' }} /></span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section" style={{ marginTop: 40 }}>
        <h2 className="display-2">10 careers that start with these lessons</h2>
        <div className="career-grid">
          {careers.map((c) => {
            const isOpen = open === c.id;
            return (
              <article key={c.id} id={`career-${c.id}`} className={`career ${isOpen ? 'open' : ''}`} style={{ '--cc': c.color }}>
                <button className="career-top" onClick={() => setOpen(isOpen ? null : c.id)} aria-expanded={isOpen}>
                  <span className="career-art"><PartArt part={c.part} size={70} /></span>
                  <span>
                    <strong>{c.title}</strong>
                    <span className="small">{c.what}</span>
                  </span>
                </button>
                {isOpen && (
                  <div className="career-body">
                    <p><strong>A day on the job:</strong> {c.day}</p>
                    <p className="mono small">HOW TO GET THERE</p>
                    <ol className="path">
                      {c.path.map((p) => <li key={p}>{p}</li>)}
                    </ol>
                    <p className="mono small">START PRACTICING WITH</p>
                    <div className="chips">
                      {c.units.map((id) => {
                        const u = units.find((x) => x.id === id);
                        return <Link key={id} to={`/chapters/${id}`} className="chip">Issue {String(id).padStart(2, '0')} · {u.title}</Link>;
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <p className="kicker mono">BEYOND CIRCUITCRAFT</p>
        <h2 className="display-2">Your learning roadmap</h2>
        <ol className="roadmap">
          {roadmap.map((r, i) => (
            <li key={r.title} className={i === 0 ? 'here' : ''}>
              <span className="rm-dot mono">{i + 1}</span>
              <div>
                <span className="mono small">{r.step.toUpperCase()} · {r.tag}</span>
                <strong>{r.title}</strong>
                <p className="small">{r.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <p className="kicker mono">TRY IT AT HOME</p>
        <h2 className="display-2">Six real projects, from kitchen table to garage</h2>
        <p className="small muted">Low-voltage projects only. Never experiment with wall outlets. Ask an adult to help with tools and purchases.</p>
        <div className="projects">
          {projects.map((p) => (
            <article key={p.title} className="project">
              <div className="project-tags mono small">
                <span className={`lvl lvl-${p.level.toLowerCase()}`}>{p.level}</span>
                <span>⏱ {p.time}</span>
                <span>💲 {p.cost}</span>
              </div>
              <h3>{p.title}</h3>
              <p className="small">{p.desc}</p>
              <div className="chips">
                {p.lessons.map((l) => <Link key={l} to={`/lesson/${l}`} className="chip">Lesson {l}</Link>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section resources">
        <h2 className="display-3">Free places to keep learning</h2>
        <ul>
          {resources.map(([t, d]) => (
            <li key={t}><strong>{t}</strong><span className="small muted">{d}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
