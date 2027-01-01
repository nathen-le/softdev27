import { useRememberLab } from '../../lib/useRememberLab.js';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PCAssembly from './PCAssembly.jsx';
import { levelFor, lessonsCompleted, useProgress } from '../../context/ProgressContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../components/Toasts.jsx';

const CASES = ['#111111', '#F0EDE4', '#344AC4', '#E74132', '#F500A5', '#1E6B52'];
const RGBS = ['#F500A5', '#C6FF3D', '#344AC4', '#E74132', '#7FD8FF', '#FFD23F'];
const THEMES = {
  midnight: { name: 'Midnight', bg: '#111111', ink: '#C6FF3D' },
  cream: { name: 'Cream', bg: '#F0EDE4', ink: '#111111' },
  vapor: { name: 'Vapor', bg: '#F500A5', ink: '#111111' },
  ocean: { name: 'Ocean', bg: '#344AC4', ink: '#F0EDE4' },
};

function drawCard(canvas, { name, caseColor, rgb, theme, username, level, lessons, stickers }) {
  const g = canvas.getContext('2d');
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const t = THEMES[theme];
  g.fillStyle = t.bg;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = t.ink;
  g.globalAlpha = 0.12;
  for (let x = 0; x < W; x += 54) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, H);
    g.stroke();
  }
  for (let y = 0; y < H; y += 54) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  g.globalAlpha = 1;
  g.fillStyle = t.ink;
  g.font = '600 30px "JetBrains Mono", monospace';
  g.fillText('CIRCUITCRAFT · BUILD CARD', 70, 100);
  g.fillText(new Date().toLocaleDateString(), W - 330, 100);
  g.font = '800 110px "Bricolage Grotesque", sans-serif';
  const title = (name || 'My First Build').toUpperCase();
  const words = title.split(' ');
  let line = '';
  let y = 230;
  words.forEach((w) => {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > W - 140) {
      g.fillText(line, 70, y);
      line = w;
      y += 110;
    } else line = test;
  });
  g.fillText(line, 70, y);

  const cx = W / 2;
  const top = y + 80;
  g.shadowColor = rgb;
  g.shadowBlur = 60;
  g.fillStyle = caseColor;
  g.strokeStyle = '#111';
  g.lineWidth = 10;
  const bx = cx - 220;
  const bw = 440;
  const bh = 600;
  g.beginPath();
  g.roundRect(bx, top, bw, bh, 30);
  g.fill();
  g.shadowBlur = 0;
  g.stroke();
  g.fillStyle = '#1c1c1c';
  g.beginPath();
  g.roundRect(bx + 40, top + 40, bw - 80, bh - 160, 18);
  g.fill();
  g.strokeStyle = rgb;
  g.lineWidth = 8;
  [[cx, top + 170, 80], [cx, top + 360, 70]].forEach(([x, yy, r]) => {
    g.beginPath();
    g.arc(x, yy, r, 0, Math.PI * 2);
    g.stroke();
  });
  g.fillStyle = rgb;
  g.beginPath();
  g.arc(cx, top + bh - 60, 18, 0, Math.PI * 2);
  g.fill();

  const sy = top + bh + 90;
  const stats = [
    ['LEVEL', String(level)],
    ['LESSONS', `${lessons}/20`],
    ['STICKERS', String(stickers)],
  ];
  stats.forEach(([label, val], i) => {
    const x = 70 + i * 330;
    g.fillStyle = t.ink;
    g.font = '600 26px "JetBrains Mono", monospace';
    g.fillText(label, x, sy);
    g.font = '800 72px "Bricolage Grotesque", sans-serif';
    g.fillText(val, x, sy + 76);
  });
  g.font = '600 28px "JetBrains Mono", monospace';
  g.fillText(`ENGINEER: ${username || 'guest'}`, 70, H - 70);
  g.fillText('TAKE TECH APART ✦', W - 380, H - 70);
}

export default function BuildLab() {
  useRememberLab('/labs/build', 'Motherboard Playground');
  const { progress, xp, addBuild } = useProgress();
  const { profile } = useAuth();
  const toast = useToast();
  const [booted, setBooted] = useState(false);
  const [caseColor, setCaseColor] = useState('#111111');
  const [rgb, setRgb] = useState('#F500A5');
  const [theme, setTheme] = useState('midnight');
  const [name, setName] = useState('My First Build');
  const [preview, setPreview] = useState(null);
  const canvas = useRef(null);

  function makeCard() {
    const data = {
      name,
      caseColor,
      rgb,
      theme,
      username: profile?.username,
      level: levelFor(xp).level,
      lessons: lessonsCompleted(progress),
      stickers: Object.keys(progress.badges || {}).length,
    };
    drawCard(canvas.current, data);
    setPreview(canvas.current.toDataURL('image/png'));
    return data;
  }

  function download() {
    makeCard();
    const a = document.createElement('a');
    a.href = canvas.current.toDataURL('image/png');
    a.download = `${name.replace(/\W+/g, '-').toLowerCase() || 'build'}-circuitcraft.png`;
    a.click();
  }

  function save() {
    addBuild({ name, caseColor, rgb, theme });
    toast({ kicker: 'NOTEBOOK', title: 'Build saved to your notebook', body: name });
  }

  const t = THEMES[theme];
  return (
    <div className="page container lab-page">
      <header className="lab-head">
        <div>
          <p className="kicker mono">LAB 04 · MOTHERBOARD PLAYGROUND</p>
          <h1 className="display-2">Build it. Boot it. Make it yours.</h1>
          <p className="muted">Assemble a PC in the right order. Once it boots, unlock customization and print a shareable build card.</p>
        </div>
        <Link to="/labs" className="btn btn-outline btn-sm">← All labs</Link>
      </header>

      <PCAssembly caseColor={caseColor} rgb={rgb} onBoot={() => setBooted(true)} />

      <section className={`customize ${booted ? '' : 'locked'}`} aria-disabled={!booted}>
        {!booted && <div className="lock-overlay mono">🔒 Boot your PC to unlock customization</div>}
        <div className="customize-grid">
          <div>
            <h3>Customize your computer</h3>
            <p className="mono small muted">CASE COLOR</p>
            <div className="swatches">
              {CASES.map((c) => <button key={c} className={`sw ${caseColor === c ? 'on' : ''}`} style={{ background: c }} onClick={() => setCaseColor(c)} aria-label={`Case color ${c}`} />)}
            </div>
            <p className="mono small muted">RGB LIGHTING</p>
            <div className="swatches">
              {RGBS.map((c) => <button key={c} className={`sw ${rgb === c ? 'on' : ''}`} style={{ background: c, boxShadow: `0 0 14px ${c}` }} onClick={() => setRgb(c)} aria-label={`RGB ${c}`} />)}
            </div>
            <p className="mono small muted">DESKTOP THEME</p>
            <div className="seg">
              {Object.entries(THEMES).map(([k, v]) => <button key={k} className={theme === k ? 'on' : ''} onClick={() => setTheme(k)}>{v.name}</button>)}
            </div>
            <label className="field">
              <span className="mono small muted">BUILD NAME</span>
              <input value={name} maxLength={28} onChange={(e) => setName(e.target.value)} />
            </label>
            <div className="desktop" style={{ background: t.bg, color: t.ink, borderColor: rgb }}>
              <span className="mono small">CircuitOS · {name}</span>
              <div className="desktop-icons">
                {['Notebook', 'Labs', 'Museum'].map((x) => <span key={x}><i style={{ background: rgb }} />{x}</span>)}
              </div>
            </div>
          </div>
          <div>
            <h3>Shareable build card</h3>
            <div className="card-preview">
              {preview ? <img src={preview} alt="Your build card" /> : <p className="muted small">Generate a poster of your build with your engineering stats.</p>}
            </div>
            <canvas ref={canvas} hidden />
            <div className="q-actions">
              <button className="btn btn-outline" onClick={makeCard} disabled={!booted}>Preview card</button>
              <button className="btn btn-ink" onClick={download} disabled={!booted}>⬇ Download PNG</button>
              <button className="btn btn-lime" onClick={save} disabled={!booted}>Save to notebook</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
