import { useRememberLab } from '../../lib/useRememberLab.js';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext.jsx';

const KEYS = [
  ['C', 'a', 0], ['C#', 'w', 1], ['D', 's', 2], ['D#', 'e', 3], ['E', 'd', 4], ['F', 'f', 5], ['F#', 't', 6], ['G', 'g', 7], ['G#', 'y', 8], ['A', 'h', 9], ['A#', 'u', 10], ['B', 'j', 11], ['C', 'k', 12],
];

function Knob({ label, value, min, max, onChange, format = (v) => v }) {
  const drag = useRef(null);
  const angle = -135 + ((value - min) / (max - min)) * 270;
  function onDown(e) {
    drag.current = { y: e.clientY, v: value };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e) {
    if (!drag.current) return;
    const dv = ((drag.current.y - e.clientY) / 150) * (max - min);
    onChange(Math.min(max, Math.max(min, drag.current.v + dv)));
  }
  return (
    <div className="knob-wrap">
      <div
        className="knob"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Math.round(value)}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (drag.current = null)}
        onKeyDown={(e) => {
          const step = (max - min) / 40;
          if (e.key === 'ArrowUp' || e.key === 'ArrowRight') onChange(Math.min(max, value + step));
          if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') onChange(Math.max(min, value - step));
        }}
      >
        <div className="knob-cap" style={{ transform: `rotate(${angle}deg)` }}>
          <span />
        </div>
      </div>
      <span className="mono small">{label}</span>
      <strong className="mono small">{format(value)}</strong>
    </div>
  );
}

export default function SoundLab() {
  useRememberLab('/labs/sound', 'Sound Lab');
  const { setFlag } = useProgress();
  const ctx = useRef(null);
  const nodes = useRef({});
  const voices = useRef({});
  const canvas = useRef(null);
  const [wave, setWave] = useState('sawtooth');
  const [octave, setOctave] = useState(4);
  const [cutoff, setCutoff] = useState(2400);
  const [reso, setReso] = useState(4);
  const [volume, setVolume] = useState(0.5);
  const [attack, setAttack] = useState(0.02);
  const [release, setRelease] = useState(0.4);
  const [active, setActive] = useState({});
  const [lastFreq, setLastFreq] = useState(null);
  const played = useRef(0);
  const settings = useRef({});
  settings.current = { wave, octave, cutoff, reso, volume, attack, release };

  function ensure() {
    if (ctx.current) return ctx.current;
    const AC = window.AudioContext || window.webkitAudioContext;
    const c = new AC();
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    const gain = c.createGain();
    const analyser = c.createAnalyser();
    analyser.fftSize = 2048;
    filter.connect(gain);
    gain.connect(analyser);
    analyser.connect(c.destination);
    nodes.current = { filter, gain, analyser };
    ctx.current = c;
    return c;
  }

  useEffect(() => {
    const n = nodes.current;
    if (!n.filter) return;
    n.filter.frequency.value = cutoff;
    n.filter.Q.value = reso;
    n.gain.gain.value = volume;
  }, [cutoff, reso, volume]);

  function noteOn(semi) {
    const c = ensure();
    if (c.state === 'suspended') c.resume();
    if (voices.current[semi]) return;
    const s = settings.current;
    nodes.current.filter.frequency.value = s.cutoff;
    nodes.current.filter.Q.value = s.reso;
    nodes.current.gain.gain.value = s.volume;
    const freq = 261.63 * 2 ** ((semi + (s.octave - 4) * 12) / 12);
    const osc = c.createOscillator();
    osc.type = s.wave;
    osc.frequency.value = freq;
    const env = c.createGain();
    env.gain.setValueAtTime(0, c.currentTime);
    env.gain.linearRampToValueAtTime(0.6, c.currentTime + s.attack);
    osc.connect(env);
    env.connect(nodes.current.filter);
    osc.start();
    voices.current[semi] = { osc, env };
    setActive((a) => ({ ...a, [semi]: true }));
    setLastFreq(freq);
    played.current += 1;
    if (played.current === 5) setFlag('soundLab');
  }

  function noteOff(semi) {
    const v = voices.current[semi];
    if (!v) return;
    const c = ctx.current;
    const r = settings.current.release;
    v.env.gain.cancelScheduledValues(c.currentTime);
    v.env.gain.setValueAtTime(v.env.gain.value, c.currentTime);
    v.env.gain.linearRampToValueAtTime(0, c.currentTime + r);
    v.osc.stop(c.currentTime + r + 0.05);
    delete voices.current[semi];
    setActive((a) => {
      const n = { ...a };
      delete n[semi];
      return n;
    });
  }

  useEffect(() => {
    const map = Object.fromEntries(KEYS.map(([, k, s]) => [k, s]));
    const down = (e) => {
      if (e.repeat || e.target.tagName === 'INPUT') return;
      const s = map[e.key.toLowerCase()];
      if (s !== undefined) noteOn(s);
      if (e.key === 'z') setOctave((o) => Math.max(2, o - 1));
      if (e.key === 'x') setOctave((o) => Math.min(6, o + 1));
    };
    const up = (e) => {
      const s = map[e.key.toLowerCase()];
      if (s !== undefined) noteOff(s);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      Object.keys(voices.current).forEach((k) => noteOff(Number(k)));
      ctx.current?.close();
    };
  }, []);

  useEffect(() => {
    let raf;
    const draw = () => {
      const cv = canvas.current;
      const an = nodes.current.analyser;
      if (cv) {
        const g = cv.getContext('2d');
        const W = cv.width;
        const H = cv.height;
        g.fillStyle = '#0c1a12';
        g.fillRect(0, 0, W, H);
        g.strokeStyle = 'rgba(198,255,61,.15)';
        g.lineWidth = 1;
        for (let x = 0; x < W; x += W / 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
        for (let y = 0; y < H; y += H / 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
        g.strokeStyle = '#C6FF3D';
        g.lineWidth = 3;
        g.beginPath();
        if (an) {
          const data = new Uint8Array(an.fftSize);
          an.getByteTimeDomainData(data);
          let start = 0;
          for (let i = 1; i < data.length / 2; i += 1) if (data[i - 1] < 128 && data[i] >= 128) { start = i; break; }
          for (let i = 0; i < W; i += 1) {
            const v = data[start + Math.floor(i * 0.8)] / 128 - 1;
            const y = H / 2 - v * (H / 2.4);
            if (i === 0) g.moveTo(i, y); else g.lineTo(i, y);
          }
        } else {
          g.moveTo(0, H / 2);
          g.lineTo(W, H / 2);
        }
        g.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="page container lab-page">
      <header className="lab-head">
        <div>
          <p className="kicker mono">LAB 03 · SOUND LAB</p>
          <h1 className="display-2">What does electricity sound like?</h1>
          <p className="muted">A speaker is a coil of wire next to a magnet. Send it a voltage that wiggles back and forth and the cone wiggles too, pushing air into sound waves. This synth lets you shape that voltage — and see it on the oscilloscope.</p>
        </div>
        <Link to="/labs" className="btn btn-outline btn-sm">← All labs</Link>
      </header>
      <div className="synth">
        <div className="synth-top">
          <div className="synth-brand">
            <span className="mono">CC-01</span>
            <strong>WAVEMAKER</strong>
          </div>
          <div className="scope">
            <canvas ref={canvas} width="640" height="180" aria-label="Oscilloscope showing the sound wave" />
            <span className="mono small scope-label">OSCILLOSCOPE {lastFreq ? `· ${lastFreq.toFixed(1)} Hz` : ''}</span>
          </div>
        </div>
        <div className="synth-panel">
          <div className="wave-pick">
            <span className="mono small">WAVEFORM</span>
            {['sine', 'square', 'sawtooth', 'triangle'].map((w) => (
              <button key={w} className={wave === w ? 'on' : ''} onClick={() => setWave(w)} aria-pressed={wave === w}>
                <svg viewBox="0 0 40 20" width="40" aria-hidden="true">
                  <path d={{ sine: 'M0 10Q5 0 10 10T20 10T30 10T40 10', square: 'M0 16V4H10V16H20V4H30V16H40', sawtooth: 'M0 16L10 4V16L20 4V16L30 4V16L40 4', triangle: 'M0 16L5 4L15 16L25 4L35 16L40 10' }[w]} fill="none" stroke="currentColor" strokeWidth="2.5" />
                </svg>
                <span className="mono small">{w}</span>
              </button>
            ))}
          </div>
          <Knob label="CUTOFF" value={cutoff} min={100} max={8000} onChange={setCutoff} format={(v) => `${Math.round(v)} Hz`} />
          <Knob label="RESONANCE" value={reso} min={0.5} max={20} onChange={setReso} format={(v) => v.toFixed(1)} />
          <Knob label="ATTACK" value={attack} min={0.005} max={1} onChange={setAttack} format={(v) => `${v.toFixed(2)} s`} />
          <Knob label="RELEASE" value={release} min={0.05} max={2} onChange={setRelease} format={(v) => `${v.toFixed(2)} s`} />
          <Knob label="VOLUME" value={volume} min={0} max={1} onChange={setVolume} format={(v) => `${Math.round(v * 100)}%`} />
          <div className="octave">
            <span className="mono small">OCTAVE</span>
            <div className="seg">
              <button onClick={() => setOctave((o) => Math.max(2, o - 1))} aria-label="Octave down">−</button>
              <button className="on" tabIndex={-1}>{octave}</button>
              <button onClick={() => setOctave((o) => Math.min(6, o + 1))} aria-label="Octave up">+</button>
            </div>
          </div>
        </div>
        <div className="keys" role="group" aria-label="Keyboard">
          {KEYS.map(([name, key, semi]) => (
            <button
              key={semi}
              className={`key ${name.includes('#') ? 'black' : 'white'} ${active[semi] ? 'down' : ''}`}
              onPointerDown={(e) => { e.preventDefault(); noteOn(semi); }}
              onPointerUp={() => noteOff(semi)}
              onPointerLeave={() => noteOff(semi)}
              aria-label={`${name}${octave}`}
            >
              <span className="mono small">{key.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="sound-facts">
        <div><strong>Frequency = pitch.</strong> How many times per second the wave repeats (hertz). Middle A is 440 Hz.</div>
        <div><strong>Amplitude = loudness.</strong> How far the wave swings up and down — how hard the speaker cone gets pushed.</div>
        <div><strong>Waveform = tone color.</strong> Square and sawtooth waves contain extra frequencies (harmonics), so they sound buzzier than a pure sine.</div>
        <div><strong>Filter = tone control.</strong> A low-pass filter is a circuit that lets low frequencies through and blocks high ones — turn the cutoff down to hear it get darker.</div>
      </div>
      <p className="mono small muted">Play with your keyboard: A W S E D F T G Y H U J K · Z/X change octave.</p>
    </div>
  );
}
