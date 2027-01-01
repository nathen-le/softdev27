import { useEffect, useRef, useState } from 'react';
import { defaults, getA11y, setA11y } from '../lib/a11y.js';

export default function A11yMenu() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState(getA11y);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    window.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const update = (patch) => {
    const next = { ...s, ...patch };
    setS(next);
    setA11y(next);
  };

  return (
    <div className="a11y" ref={ref}>
      <button className="a11y-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Accessibility and reading settings" title="Reading settings">
        Aa
      </button>
      {open && (
        <div className="a11y-pop" role="dialog" aria-label="Reading settings">
          <p className="mono small">READING SETTINGS</p>
          <div className="a11y-row">
            <span>Text size</span>
            <div className="seg">
              {[[100, 'A'], [115, 'A+'], [130, 'A++']].map(([v, l]) => (
                <button key={v} className={s.size === v ? 'on' : ''} onClick={() => update({ size: v })} aria-label={`Text size ${v}%`}>{l}</button>
              ))}
            </div>
          </div>
          {[
            ['contrast', 'High contrast', 'Darker text and stronger outlines'],
            ['readable', 'Easy-read font', 'Atkinson Hyperlegible, designed for low vision and dyslexia'],
            ['calm', 'Reduce motion', 'Stops floating and flashing animations'],
          ].map(([k, label, hint]) => (
            <label key={k} className="a11y-toggle">
              <input type="checkbox" checked={s[k]} onChange={(e) => update({ [k]: e.target.checked })} />
              <span>
                <strong>{label}</strong>
                <em className="small">{hint}</em>
              </span>
            </label>
          ))}
          <button className="link-btn small" onClick={() => update(defaults)}>Reset to default</button>
        </div>
      )}
    </div>
  );
}
