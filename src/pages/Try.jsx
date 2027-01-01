import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import Character from '../components/Character.jsx';
import PartArt from '../components/PartArt.jsx';
import { buildDemoStudent } from '../data/demoStudent.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useProgress } from '../context/ProgressContext.jsx';
import { useToast } from '../components/Toasts.jsx';

const quick = [
  { to: '/lesson/2.2#experiment', time: '20 sec', title: 'Don’t fry the LED', desc: 'Drag one slider until the LED glows safely. Too far and it pops.', part: 'led', color: '#F500A5', colors: { a: '#F0EDE4' } },
  { to: '/experiment', time: '40 sec', title: 'Build a real circuit', desc: 'Drop a battery, bulb and wires on the grid. It’s solved with real circuit math.', part: 'bulb', color: '#C6FF3D' },
  { to: '/experiment?bench=computer', time: '40 sec', title: 'Build a PC', desc: 'Install the parts in the right order, then hit the power button.', part: 'tower', color: '#344AC4' },
  { to: '/labs/sound', time: '15 sec', title: 'Play the synth', desc: 'See the voltage that becomes sound on a live oscilloscope.', part: 'speaker', color: '#E74132' },
];

export function useSiteQR(path = '/') {
  const [qr, setQr] = useState(null);
  const url = `${window.location.origin}${path}`;
  useEffect(() => {
    QRCode.toDataURL(url, { margin: 1, width: 480, color: { dark: '#111111', light: '#ffffff' } }).then(setQr).catch(() => setQr(null));
  }, [url]);
  return { qr, url };
}

export function TakeHomeCard({ qr, url }) {
  return (
    <div className="takehome" id="takehome">
      <div className="th-left">
        <p className="mono small">FOR YOUR FUTURE ENGINEER</p>
        <h3>Take tech apart, for free, at home.</h3>
        <ul>
          <li>20 hands-on lessons on electricity, circuits, logic and computers</li>
          <li>A real circuit simulator and a build-your-own-PC bench</li>
          <li>Careers guide: where these skills can lead</li>
        </ul>
        <p className="small">Ages 12–18 · no account needed · works on phones, tablets and laptops</p>
        <p className="mono th-url">{url.replace(/^https?:\/\//, '')}</p>
      </div>
      <div className="th-right">
        {qr ? <img src={qr} alt={`QR code linking to ${url}`} width="180" height="180" /> : <div className="qr-fallback mono small">{url}</div>}
        <span className="mono small">SCAN TO START</span>
      </div>
    </div>
  );
}

export function PrintSheet({ qr, url }) {
  return (
    <div className="print-sheet" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <TakeHomeCard key={i} qr={qr} url={url} />
      ))}
    </div>
  );
}

export default function Try() {
  const { user } = useAuth();
  const { progress, loadDemo, resetAll } = useProgress();
  const toast = useToast();
  const navigate = useNavigate();
  const { qr, url } = useSiteQR('/');
  const canShare = typeof navigator !== 'undefined' && navigator.share;

  function demo() {
    loadDemo(buildDemoStudent());
    toast({ kicker: 'DEMO STUDENT LOADED', title: 'You’re now seeing 9 days of progress', body: 'Reset anytime from the banner at the bottom.' });
    navigate('/');
  }

  return (
    <div className="page container try">
      <header className="try-head">
        <div>
          <p className="kicker mono">JUDGES, GUESTS & PARENTS: START HERE</p>
          <h1 className="display-1">Try CircuitCraft in 60 seconds.</h1>
          <p className="lead">Pick any card. Each one drops you straight into the most hands-on moment, with no sign-up needed.</p>
        </div>
        <Character id="volt" size={150} />
      </header>

      <div className="quick-grid">
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className="quick" style={{ '--qc': q.color }}>
            <span className="quick-time mono">⏱ {q.time}</span>
            <span className="quick-art"><PartArt part={q.part} size={84} colors={q.colors} /></span>
            <strong>{q.title}</strong>
            <span className="small">{q.desc}</span>
          </Link>
        ))}
      </div>

      <section className="demo-box">
        <div>
          <p className="mono small">SEE IT AFTER TWO WEEKS OF USE</p>
          <h2 className="display-3">Load a demo student</h2>
          <p>Fill the site with a realistic student’s progress (6-day streak, 6 lessons done, stickers, quiz improvement, a saved PC build) to see the dashboard, notebook and skill radar instantly. It stays on this device only and resets with one tap.</p>
        </div>
        <div className="demo-actions">
          {user ? (
            <p className="small">Log out first. The demo student never touches a real account.</p>
          ) : progress.demo ? (
            <>
              <Link className="btn btn-ink" to="/">See the dashboard →</Link>
              <button className="btn btn-outline" onClick={resetAll}>↺ Reset to a fresh visitor</button>
            </>
          ) : (
            <button className="btn btn-lime btn-lg" onClick={demo}>▶ Load demo student</button>
          )}
        </div>
      </section>

      <section className="section share">
        <div>
          <p className="kicker mono">TAKE IT HOME</p>
          <h2 className="display-2">Show it to the young engineers in your life.</h2>
          <p className="lead">Scan the code with your phone or print the card below. CircuitCraft is free, needs no account, and is made for ages 12–18. There’s a <Link to="/families">guide for families</Link> and a <Link to="/careers">careers page</Link> that shows where these skills lead.</p>
          <div className="q-actions">
            <button className="btn btn-ink" onClick={() => window.print()}>🖨 Print take-home card</button>
            {canShare && <button className="btn btn-outline" onClick={() => navigator.share({ title: 'CircuitCraft', text: 'A free, hands-on way to learn electronics and computer hardware.', url }).catch(() => {})}>📤 Share link</button>}
            <button className="btn btn-outline" onClick={() => navigator.clipboard?.writeText(url).then(() => toast({ title: 'Link copied!' }))}>🔗 Copy link</button>
          </div>
        </div>
        <TakeHomeCard qr={qr} url={url} />
      </section>
      <PrintSheet qr={qr} url={url} />
    </div>
  );
}
