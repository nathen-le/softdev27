import { Link } from 'react-router-dom';
import Character from '../components/Character.jsx';
import { characters } from '../data/characters.js';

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
          ['20', 'lessons across 6 issues'],
          ['20', 'interactive experiments'],
          ['100', 'Brain.exe quiz questions'],
          ['22', 'collectible stickers'],
          ['16', 'museum exhibits'],
          ['12', 'rotating case files'],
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
