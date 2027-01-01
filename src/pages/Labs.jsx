import { Link } from 'react-router-dom';
import PartArt from '../components/PartArt.jsx';
import MagazineCover from '../components/MagazineCover.jsx';
import { units } from '../data/curriculum.js';

const labs = [
  { to: '/labs/circuit', n: '01', title: 'Circuit Playground', desc: 'A toolbox of batteries, bulbs, LEDs, resistors, motors and switches, a cutting mat, and a real circuit solver. Seven missions to beat.', part: 'bulb', bg: '#C6FF3D' },
  { to: '/labs/logic', n: '02', title: 'Logic Lab', desc: 'Pick the right gates to fix burglar alarms, vending machines and warning lamps. Every row of the truth table must match.', part: 'ic', bg: '#344AC4' },
  { to: '/labs/sound', n: '03', title: 'Sound Lab', desc: 'A retro synthesizer with knobs, waveforms and a live oscilloscope — see the voltage that becomes sound.', part: 'speaker', bg: '#F500A5' },
  { to: '/labs/build', n: '04', title: 'Motherboard Playground', desc: 'Assemble a PC part by part, boot it, customize the case and RGB, and download a build card to share.', part: 'motherboard', bg: '#E74132' },
];

export default function Labs() {
  return (
    <div className="page container">
      <header className="page-head labs-head">
        <div>
          <p className="kicker mono">ISSUE 07 · FREE PLAY</p>
          <h1 className="display-1">No rules. No grades. Just experiments.</h1>
          <p className="lead">The labs are open sandboxes. Make mistakes on purpose — short a battery, fry an LED, plug RAM into the wrong slot. That’s how engineers learn.</p>
        </div>
        <div className="labs-cover"><MagazineCover unit={units[6]} compact /></div>
      </header>
      <div className="labs-list">
        {labs.map((l) => (
          <Link key={l.to} to={l.to} className="lab-row" style={{ '--lab': l.bg }}>
            <span className="lab-n mono">LAB {l.n}</span>
            <div className="lab-row-art"><PartArt part={l.part} size={110} /></div>
            <div>
              <h2>{l.title}</h2>
              <p>{l.desc}</p>
            </div>
            <span className="lab-go">→</span>
          </Link>
        ))}
      </div>
      <div className="labs-extra">
        <Link to="/museum" className="extra-card" style={{ background: '#F0EDE4' }}>
          <p className="mono small">EXHIBITION</p>
          <h3>The Component Museum</h3>
          <p className="small">16 exhibits: what they do, who invented them and where they hide in everyday life.</p>
        </Link>
        <Link to="/case-files" className="extra-card" style={{ background: '#111', color: '#F0EDE4' }}>
          <p className="mono small" style={{ color: '#C6FF3D' }}>DAILY</p>
          <h3>Case Files</h3>
          <p className="small">A new broken machine to diagnose every day.</p>
        </Link>
      </div>
    </div>
  );
}
