import { load, save } from './storage.js';

const KEY = 'circuitcraft-a11y';
export const defaults = { size: 100, contrast: false, readable: false, calm: false };

export function getA11y() {
  return { ...defaults, ...load(KEY, {}) };
}

export function applyA11y(s) {
  const root = document.documentElement;
  root.style.fontSize = `${s.size}%`;
  root.classList.toggle('a11y-contrast', s.contrast);
  root.classList.toggle('a11y-readable', s.readable);
  root.classList.toggle('a11y-calm', s.calm);
}

export function setA11y(s) {
  save(KEY, s);
  applyA11y(s);
}
