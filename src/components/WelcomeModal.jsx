import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Character from './Character.jsx';
import { load, save } from '../lib/storage.js';

const KEY = 'circuitcraft-welcomed';

const paths = [
  { to: '/lesson/1.1', title: 'I’m brand new', desc: 'Start with Lesson 1.1. About 10 minutes, no experience needed.', color: '#C6FF3D', badge: 'Recommended' },
  { to: '/chapters', title: 'I know a little', desc: 'Browse the chapters and jump to any topic.', color: '#F0A3D0' },
  { to: '/experiment', title: 'I just want to tinker', desc: 'Go straight to the experiment bench and build a circuit.', color: '#BFE3FF' },
];

export default function WelcomeModal({ show }) {
  const [open, setOpen] = useState(() => show && !load(KEY, false));
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function close() {
    save(KEY, true);
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="modal welcome-modal">
        <div className="welcome-hi">
          <Character id="volt" size={110} />
          <div>
            <p className="kicker mono">WELCOME TO CIRCUITCRAFT</p>
            <h2 id="welcome-title">Hi, I’m Volt! 👋</h2>
            <p>Here you learn how electricity and computers work by <strong>building them</strong>, right in your browser. Nothing can break, and mistakes are part of the fun.</p>
          </div>
        </div>
        <p className="welcome-q">Where would you like to start?</p>
        <div className="welcome-paths">
          {paths.map((p) => (
            <button key={p.to} className="welcome-path" style={{ '--wp': p.color }} onClick={() => { close(); navigate(p.to); }}>
              {p.badge && <span className="wp-badge mono">{p.badge}</span>}
              <strong>{p.title}</strong>
              <span className="small">{p.desc}</span>
            </button>
          ))}
        </div>
        <button className="link-btn small welcome-skip" onClick={close}>I’ll just look around first</button>
      </div>
    </div>
  );
}
