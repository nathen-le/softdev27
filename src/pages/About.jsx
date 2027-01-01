import { Link } from 'react-router-dom';
import Character from '../components/Character.jsx';
import { characters } from '../data/characters.js';
import { badges } from '../data/badges.js';
import { exhibits } from '../data/museum.js';
import { cases } from '../data/mysteries.js';
import { careers } from '../data/careers.js';
import { quizzes } from '../data/quizzes.js';
import { lessonOrder, lessons } from '../data/curriculum.js';

const vocabCount = new Set(lessonOrder.flatMap((id) => lessons[id].vocab.map(([t]) => t.toLowerCase()))).size;
const questionCount = Object.values(quizzes).reduce((a, q) => a + q.length, 0);

const challenge = [
  ['Learn', 'A four-step loop in every lesson (read → vocabulary → experiment → quiz). Every quiz answer explains why, and a Continue button always knows what’s next.', '/chapters', 'Chapters'],
  ['Teach', 'Classroom mode: teachers create a class code, assign lessons, and see every student’s progress, streaks and the class’s most-missed questions. It exports to CSV or prints.', '/classroom', 'Classroom'],
  ['Practice', 'A spaced-repetition flashcard deck built from every lesson’s vocabulary, plus a mistake bank that re-asks exactly the questions a student missed.', '/practice', 'Practice Hub'],
  ['Develop new skills', 'Twenty hands-on experiments, a real circuit simulator, a PC-building bench, a skill-mastery radar, certificates, and a careers roadmap that reaches past the classroom.', '/careers', 'Careers'],
];

const centered = [
  ['Engaging', 'Magazine-style issues, collectible stickers, streaks, daily case files, a synth and a build-your-own-PC bench.'],
  ['Effective', 'Active learning (doing beats reading), immediate explanatory feedback, spaced repetition, and visible first-try → best improvement.'],
  ['User-centered', 'A one-question welcome, resume-where-you-left-off, a mobile-first toolbox, reading settings, read-aloud, offline install, and kid-safe community features.'],
  ['Accessible', 'Free, no kit, no account required. Keyboard and screen-reader friendly, high-contrast and easy-read modes, and it works offline on school Chromebooks and phones.'],
];

const palette = [
  ['#E74132', 'Signal Red', 'Warnings, energy, Issue 02'],
  ['#344AC4', 'Circuit Blue', 'Current, readouts, Issue 01'],
  ['#F500A5', 'LED Pink', 'Highlights & “up next”'],
  ['#C6FF3D', 'Electron Lime', 'Success, live wires, electrons'],
  ['#F0EDE4', 'Workbench Cream', 'Background — calm, paper-like'],
  ['#111111', 'Ink', 'Type, outlines, shadows'],
];

export default function About() {
  return (
    <div className="page container about">
      <section className="team">
        <div className="team-text">
          <p className="kicker mono">ABOUT CIRCUITCRAFT</p>
          <h1 className="display-1">CORE TEAM</h1>
          <ul className="team-list mono small">
            {characters.map((c) => (
              <li key={c.id}><strong>{c.name.toUpperCase()}</strong> <span>{c.role.toUpperCase()}</span></li>
            ))}
          </ul>
        </div>
        <div className="team-cards">
          {characters.map((c, i) => (
            <figure key={c.id} className="team-card" style={{ background: c.color, '--r': `${[-6, 4, -3, 7, -8, 3, 6, -4][i]}deg`, left: `${[2, 30, 58, 10, 40, 66, 20, 50][i]}%`, top: `${[0, 4, 0, 36, 32, 38, 66, 64][i]}%` }}>
              <Character id={c.id} size={120} />
              <figcaption>
                <span className="play">▶</span> This is {c.name}
              </figcaption>
              <blockquote className="small">“{c.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </section>

      <section className="section about-grid">
        <div>
          <p className="kicker mono">OUR MISSION</p>
          <h2 className="display-2">Make electronics feel like a playground, not a textbook.</h2>
        </div>
        <div className="about-copy">
          <p>Learning electronics usually means buying kits, finding a lab, or reading pages of theory. Plenty of curious 12–18 year olds never get that far. CircuitCraft gives every student a free workbench: twenty lessons, twenty hands-on experiments, four open labs, a museum and a daily mystery — all in the browser.</p>
          <p>Every lesson follows the same loop: <strong>read it, play with it, prove it, collect it.</strong> Mistakes are part of the design. You’re allowed to short a battery or fry an LED here, because that’s the fastest way to understand why you shouldn’t.</p>
        </div>
      </section>

      <section className="section tsa">
        <p className="kicker mono">THE CHALLENGE</p>
        <h2 className="display-2">“Improve how people learn, teach, practice, or develop new skills.”</h2>
        <p className="lead">The educational challenge we chose: <strong>electronics is intimidating, expensive and theory-heavy</strong>, so most 12–18 year olds never get hands-on with it. Here’s how CircuitCraft answers every part of the prompt.</p>
        <div className="tsa-grid">
          {challenge.map(([t, d, to, label]) => (
            <Link key={t} to={to} className="tsa-card">
              <span className="mono small">{t.toUpperCase()}</span>
              <p>{d}</p>
              <span className="mono small tsa-link">Open {label} →</span>
            </Link>
          ))}
        </div>
        <div className="tsa-pills">
          {centered.map(([t, d]) => (
            <div key={t}><strong>{t}</strong><span className="small">{d}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="kicker mono">THE PALETTE</p>
        <h2 className="display-3">Colors that mean something</h2>
        <div className="palette">
          {palette.map(([hex, name, use]) => (
            <div key={hex} className="swatch-card">
              <span style={{ background: hex }} />
              <strong>{name}</strong>
              <span className="mono small">{hex}</span>
              <span className="small muted">{use}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section facts">
        {[
          [lessonOrder.length, 'lessons across 6 issues'],
          [lessonOrder.length, 'interactive experiments'],
          [questionCount, 'Brain.exe quiz questions'],
          [vocabCount, 'glossary terms & flashcards'],
          [badges.length, 'collectible stickers'],
          [exhibits.length, 'museum exhibits'],
          [cases.length, 'rotating case files'],
          [careers.length, 'career paths'],
        ].map(([n, t]) => (
          <div key={t}><strong>{n}</strong><span>{t}</span></div>
        ))}
      </section>

      <section className="section community-pill">
        <Character id="volt" size={90} />
        <div>
          <p className="mono small">READY?</p>
          <h3>Start with Issue 01 — no experience needed.</h3>
        </div>
        <Link to="/lesson/1.1" className="btn btn-ink">Take tech apart →</Link>
      </section>
    </div>
  );
}
