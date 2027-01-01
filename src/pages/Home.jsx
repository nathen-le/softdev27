import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PartArt from '../components/PartArt.jsx';
import MagazineCover from '../components/MagazineCover.jsx';
import Character from '../components/Character.jsx';
import WelcomeBack from '../components/WelcomeBack.jsx';
import WelcomeModal from '../components/WelcomeModal.jsx';
import { lessonOrder, lessons, units } from '../data/curriculum.js';
import { caseForToday, dailyQuestionFor } from '../data/mysteries.js';
import { resumeTarget, useProgress } from '../context/ProgressContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const floaters = [
  { part: 'cpu', bg: '#344AC4', x: 6, y: 10, r: -10, d: 1.2, to: '/museum#cpu', label: 'CPU' },
  { part: 'ram', bg: '#C6FF3D', x: 30, y: 2, r: 6, d: 0.7, to: '/museum#ram', label: 'RAM' },
  { part: 'led', bg: '#F0EDE4', x: 72, y: 4, r: 8, d: 1.0, to: '/museum#led', label: 'LED' },
  { part: 'motherboard', bg: '#1E6B52', x: 86, y: 30, r: -6, d: 1.4, to: '/museum#motherboard', label: 'Motherboard' },
  { part: 'battery', bg: '#E74132', x: 2, y: 56, r: 7, d: 0.9, to: '/museum#battery', label: 'Battery' },
  { part: 'resistor', bg: '#fff', x: 18, y: 80, r: -4, d: 1.1, to: '/museum#resistor', label: 'Resistor' },
  { part: 'gpu', bg: '#111', x: 44, y: 86, r: 4, d: 0.6, to: '/museum#gpu', label: 'GPU' },
  { part: 'transistor', bg: '#F500A5', x: 72, y: 80, r: -9, d: 1.3, to: '/museum#transistor', label: 'Transistor' },
  { part: 'fan', bg: '#FFD23F', x: 90, y: 66, r: 10, d: 0.8, to: '/labs/build', label: 'Cooling fan' },
  { part: 'capacitor', bg: '#F0EDE4', x: 52, y: -2, r: -3, d: 0.5, to: '/museum#capacitor', label: 'Capacitor' },
];

function Hero({ cta }) {
  const ref = useRef(null);
  const [m, setM] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-frame">
        {floaters.map((f, i) => (
          <Link
            key={f.part}
            to={f.to}
            className="floater"
            aria-label={`Open ${f.label}`}
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              background: f.bg,
              '--r': `${f.r}deg`,
              '--delay': `${i * 0.35}s`,
              transform: `translate(${m.x * 40 * f.d}px, ${m.y * 40 * f.d}px) rotate(${f.r}deg)`,
            }}
          >
            <PartArt part={f.part} size={96} />
            <span className="floater-tag mono">{f.label}</span>
          </Link>
        ))}
        <div className="hero-center">
          <p className="kicker mono">An interactive electronics lab · ages 12–18</p>
          <h1 className="hero-title">
            Take tech <span className="hl">apart</span>
          </h1>
          <p className="hero-sub">
            Learn how electricity, circuits, logic and computers really work — by building, breaking and fixing them in a
            virtual lab. No kit. No cost. No fear of frying anything.
          </p>
          <div className="hero-cta">
            <Link to={cta.href} className="btn btn-ink btn-lg">{cta.label}</Link>
            <Link to="/experiment" className="btn btn-outline btn-lg">Open the Playground</Link>
          </div>
          <Link to="/try" className="hero-judge mono small">Judge, teacher or parent? Try it in 60 seconds →</Link>
        </div>
      </div>
    </section>
  );
}

function StackedQuestion() {
  const [flipped, setFlipped] = useState(false);
  const q = dailyQuestionFor();
  return (
    <div className="stack">
      <div className="stack-card s3" />
      <div className="stack-card s2" />
      <button className={`stack-card s1 ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
        <span className="mono small">DAILY ENGINEERING QUESTION · {new Date().toLocaleDateString()}</span>
        <span className="stack-q">{flipped ? q.a : q.q}</span>
        <span className="mono small stack-hint">{flipped ? '← tap to see the question' : 'Think first… then tap to reveal →'}</span>
      </button>
    </div>
  );
}

export default function Home() {
  const { progress } = useProgress();
  const { user } = useAuth();
  const today = caseForToday();
  const started = Object.keys(progress.lessons || {}).length > 0 || Boolean(progress.last) || (progress.days || []).length > 0;

  return (
    <>
      {started && <WelcomeBack />}
      <WelcomeModal show={!started} />
      <Hero cta={started ? { href: resumeTarget(progress, lessons, lessonOrder).href, label: 'Continue learning →' } : { href: '/lesson/1.1', label: 'Start Issue 01 →' }} />

      <section className="container section why">
        <div className="why-grid">
          <div>
            <p className="kicker mono">THE PROBLEM</p>
            <h2 className="display-2">Electronics is hard to learn when you can’t touch it.</h2>
          </div>
          <div className="why-cards">
            <div className="why-card" style={{ background: '#E74132' }}>
              <strong>Kits cost money.</strong>
              <span>Breadboards, meters and parts add up fast — and a mistake can literally burn them out.</span>
            </div>
            <div className="why-card" style={{ background: '#344AC4', color: '#F0EDE4' }}>
              <strong>Textbooks are all theory.</strong>
              <span>Reading about current is nothing like watching it flow.</span>
            </div>
            <div className="why-card" style={{ background: '#C6FF3D' }}>
              <strong>CircuitCraft is free and hands-on.</strong>
              <span>20 lessons, 20 experiments, 100 quiz questions and 4 open labs. Break anything. Reset. Try again.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <p className="kicker mono">HOW IT WORKS</p>
        <h2 className="display-2">Every lesson is a four-step loop.</h2>
        <ol className="steps">
          {[
            ['01', 'Read it', 'Short, punchy explanations — no wall of text, no prior knowledge needed.', '#F0EDE4'],
            ['02', 'Play with it', 'An interactive experiment for every single lesson. Sliders, wires, gates and real physics.', '#C6FF3D'],
            ['03', 'Prove it', 'Brain.exe quizzes explain every answer, right or wrong — and tell you what to review.', '#F500A5'],
            ['04', 'Collect it', 'Earn stickers, level up and paste your wins into your personal engineering notebook.', '#344AC4'],
          ].map(([n, t, d, bg]) => (
            <li key={n} className="step" style={{ background: bg, color: bg === '#344AC4' ? '#F0EDE4' : undefined }}>
              <span className="step-n mono">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section rack-section">
        <div className="container rack-head">
          <div>
            <p className="kicker mono">THIS SEASON’S ISSUES</p>
            <h2 className="display-2">Seven issues. From spark to supercomputer.</h2>
          </div>
          <Link to="/chapters" className="btn btn-outline">See all chapters →</Link>
        </div>
        <div className="rack-scroll">
          {units.map((u) => (
            <Link key={u.id} to={u.special ? '/labs' : `/chapters/${u.id}`} className="rack-item">
              <MagazineCover unit={u} compact />
            </Link>
          ))}
        </div>
      </section>

      <section className="container section daily">
        <div>
          <p className="kicker mono">COME BACK TOMORROW</p>
          <h2 className="display-2">A new question and a new mystery, every day.</h2>
          <p className="lead">
            Today’s Case File: <strong>{today.title}</strong>. Read the clues, question the suspects, and crack it
            before midnight.
          </p>
          <Link to="/case-files" className="btn btn-ink">Open today’s case →</Link>
        </div>
        <StackedQuestion />
      </section>

      <section className="container section labs-teaser">
        <p className="kicker mono">FREE PLAY</p>
        <h2 className="display-2">Four labs with no wrong answers.</h2>
        <div className="lab-cards">
          {[
            ['/experiment', 'Circuit Playground', 'Drag parts onto the cutting mat and build real circuits.', 'bulb', '#C6FF3D'],
            ['/labs/logic', 'Logic Lab', 'Wire up gates and crack logic puzzles.', 'ic', '#344AC4'],
            ['/labs/sound', 'Sound Lab', 'A retro synth that shows you what sound looks like.', 'speaker', '#F500A5'],
            ['/labs/build', 'Motherboard Playground', 'Build, customize and share your dream PC.', 'motherboard', '#E74132'],
          ].map(([to, t, d, part, bg]) => (
            <Link key={to} to={to} className="lab-card" style={{ '--lab': bg }}>
              <div className="lab-card-art">
                <PartArt part={part} size={90} />
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section future">
        <div className="future-card">
          <div>
            <p className="kicker mono">WHERE THIS CAN TAKE YOU</p>
            <h2 className="display-2">Today a blinking LED. Tomorrow, the next Mars rover.</h2>
            <p className="lead">See 10 real careers that start with these lessons, a roadmap past the classroom, and projects to build at home.</p>
            <div className="q-actions">
              <Link to="/careers" className="btn btn-lime">Explore careers →</Link>
              <Link to="/families" className="btn btn-outline">For families</Link>
              <Link to="/classroom" className="btn btn-outline">For teachers</Link>
            </div>
          </div>
          <div className="future-art" aria-hidden="true">
            {['bulb', 'ic', 'cpu', 'motherboard'].map((p, i) => (
              <span key={p} style={{ '--i': i }}><PartArt part={p} size={80} /></span>
            ))}
          </div>
        </div>
      </section>

      {!user && (
        <section className="container section">
          <div className="community-pill">
            <Character id="chip" size={90} />
            <div>
              <p className="mono small">LOGIN TO SAVE PROGRESS AND BE A PART OF THE CIRCUIT COMMUNITY</p>
              <h3>Add friends, compare stickers, send sparks and keep your notebook on every device.</h3>
            </div>
            <Link to="/login" className="btn btn-ink">Join free →</Link>
          </div>
        </section>
      )}
    </>
  );
}
