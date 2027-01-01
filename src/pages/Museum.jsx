import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PartArt from '../components/PartArt.jsx';
import { exhibits } from '../data/museum.js';
import { useProgress } from '../context/ProgressContext.jsx';

const wingColors = { Power: '#E74132', Passive: '#F0EDE4', Semiconductors: '#F500A5', Switches: '#C6FF3D', Chips: '#344AC4', Memory: '#FFD23F', Systems: '#1E6B52' };

export default function Museum() {
  const { progress, visitExhibit } = useProgress();
  const { hash } = useLocation();
  const [open, setOpen] = useState(null);
  const [wing, setWing] = useState('All');
  const visited = new Set(progress.museumVisited || []);

  useEffect(() => {
    const id = hash.replace('#', '');
    if (id && exhibits.some((e) => e.id === id)) {
      setOpen(id);
      visitExhibit(id);
    }
  }, [hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const wings = ['All', ...new Set(exhibits.map((e) => e.wing))];
  const shown = wing === 'All' ? exhibits : exhibits.filter((e) => e.wing === wing);
  const ex = exhibits.find((e) => e.id === open);

  return (
    <div className="page container museum">
      <header className="page-head">
        <p className="kicker mono">THE COMPONENT MUSEUM · FREE ENTRY</p>
        <h1 className="display-1">Every gadget is a museum of tiny inventions.</h1>
        <p className="lead">Walk the halls. Click an exhibit to learn what it does, who invented it, and where it’s hiding in your life right now. Visited <strong>{visited.size}/{exhibits.length}</strong>.</p>
        <div className="museum-bar"><span style={{ width: `${(visited.size / exhibits.length) * 100}%` }} /></div>
      </header>
      <div className="seg wing-tabs">
        {wings.map((w) => <button key={w} className={wing === w ? 'on' : ''} onClick={() => setWing(w)}>{w === 'All' ? 'All wings' : `${w} wing`}</button>)}
      </div>
      <div className="exhibits">
        {shown.map((e) => (
          <button key={e.id} className={`exhibit ${visited.has(e.id) ? 'seen' : ''}`} onClick={() => { setOpen(e.id); visitExhibit(e.id); }}>
            <div className="exhibit-case" style={{ '--wing': wingColors[e.wing] }}>
              <PartArt part={e.part} size={110} />
            </div>
            <div className="pedestal" />
            <div className="plaque">
              <strong>{e.name}</strong>
              <span className="mono small">{e.year} · {e.wing}</span>
            </div>
            {visited.has(e.id) && <span className="seen-tag mono small">VISITED</span>}
          </button>
        ))}
      </div>
      {ex && (
        <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="ex-title" onClick={() => setOpen(null)}>
          <div className="modal exhibit-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            <div className="exhibit-modal-art" style={{ background: wingColors[ex.wing] }}>
              <PartArt part={ex.part} size={220} />
              <span className="mono small">{ex.wing.toUpperCase()} WING</span>
            </div>
            <div className="exhibit-modal-body">
              <p className="mono small">EST. {ex.year} · {ex.inventor}</p>
              <h2 id="ex-title" className="display-3">{ex.name}</h2>
              <h4>What it does</h4>
              <p>{ex.what}</p>
              <h4>The story</h4>
              <p>{ex.history}</p>
              <div className="surprise">
                <span className="mono small">SURPRISING REAL-WORLD USE</span>
                <p>{ex.surprise}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
