import { useEffect, useRef } from 'react';

export function Slider({ label, value, min, max, step = 1, unit = '', onChange, format }) {
  const pct = ((value - min) / (max - min)) * 100;
  const id = `s-${label.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <div className="slider">
      <div className="slider-head">
        <label htmlFor={id}>{label}</label>
        <strong className="mono">
          {format ? format(value) : value} {unit}
        </strong>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--pct': `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Goals({ items }) {
  return (
    <ul className="goals" aria-label="Experiment goals">
      {items.map(([ok, text]) => (
        <li key={text} className={ok ? 'ok' : ''}>
          <span className="goal-box">{ok ? '✓' : ''}</span>
          {text}
        </li>
      ))}
    </ul>
  );
}

export function Readout({ label, value, tone = 'blue', children }) {
  return (
    <div className={`readout tone-${tone}`}>
      <span className="mono small">{label}</span>
      <strong>{value}</strong>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Toggle({ on, onChange, label, onText = 'ON', offText = 'OFF' }) {
  return (
    <button type="button" className={`toggle ${on ? 'on' : ''}`} onClick={() => onChange(!on)} aria-pressed={on}>
      <span className="toggle-track">
        <span className="toggle-knob" />
      </span>
      <span>
        {label} <strong className="mono">{on ? onText : offText}</strong>
      </span>
    </button>
  );
}

export function useCompletion(condition, done, onComplete) {
  const fired = useRef(done);
  useEffect(() => {
    if (condition && !fired.current) {
      fired.current = true;
      onComplete?.();
    }
  }, [condition, onComplete]);
}

export function FlowDots({ pathD, speed = 0, count = 14, color = '#C6FF3D', r = 5, reverse = false }) {
  const pathRef = useRef(null);
  const dotsRef = useRef([]);
  const offset = useRef(0);
  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    let raf;
    let last = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const p = pathRef.current;
      if (p) {
        const len = p.getTotalLength();
        if (!reduce) offset.current = (offset.current + speedRef.current * dt * (reverse ? -1 : 1) + len) % len;
        dotsRef.current.forEach((d, i) => {
          if (!d) return;
          const pt = p.getPointAtLength((offset.current + (i * len) / count) % len);
          d.setAttribute('cx', pt.x);
          d.setAttribute('cy', pt.y);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count, reverse]);

  return (
    <g>
      <path ref={pathRef} d={pathD} fill="none" stroke="none" />
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          ref={(el) => (dotsRef.current[i] = el)}
          r={r}
          fill={color}
          stroke="#111"
          strokeWidth="1.5"
          opacity={speed > 0 ? 1 : 0.35}
        />
      ))}
    </g>
  );
}
