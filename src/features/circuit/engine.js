export const N = 0;
export const E = 1;
export const S = 2;
export const W = 3;

export const PARTS = {
  wire: { name: 'Wire', sides: [N, S], kind: 'wire' },
  corner: { name: 'Corner', sides: [N, E], kind: 'wire' },
  tee: { name: 'T-junction', sides: [N, E, S], kind: 'wire' },
  cross: { name: 'Cross', sides: [N, E, S, W], kind: 'wire' },
  battery: { name: 'Battery', kind: 'source', volts: 9, rInt: 0.5 },
  bulb: { name: 'Bulb', kind: 'load', ohms: 30 },
  resistor: { name: 'Resistor', kind: 'load', ohms: 330 },
  led: { name: 'LED', kind: 'led', vf: 2, rs: 10 },
  motor: { name: 'Motor', kind: 'load', ohms: 20 },
  switch: { name: 'Switch', kind: 'switch' },
};

const rotSide = (side, rot) => (side + rot) % 4;

export function pointId(r, c, side) {
  switch (side) {
    case N:
      return `h${r}_${c}`;
    case S:
      return `h${r + 1}_${c}`;
    case W:
      return `v${r}_${c}`;
    default:
      return `v${r}_${c + 1}`;
  }
}

export function cellSides(cell) {
  const p = PARTS[cell.type];
  if (!p) return [];
  const base = p.kind === 'wire' ? p.sides : [N, S];
  return base.map((s) => rotSide(s, cell.rot || 0));
}

class DSU {
  constructor() {
    this.p = new Map();
  }
  find(x) {
    if (!this.p.has(x)) this.p.set(x, x);
    let r = x;
    while (this.p.get(r) !== r) r = this.p.get(r);
    let y = x;
    while (this.p.get(y) !== r) {
      const n = this.p.get(y);
      this.p.set(y, r);
      y = n;
    }
    return r;
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.p.set(ra, rb);
  }
}

function solveLinear(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col += 1) {
    let piv = col;
    for (let r = col + 1; r < n; r += 1) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    if (Math.abs(M[piv][col]) < 1e-14) return null;
    [M[col], M[piv]] = [M[piv], M[col]];
    for (let r = 0; r < n; r += 1) {
      if (r === col) continue;
      const f = M[r][col] / M[col][col];
      if (f === 0) continue;
      for (let k = col; k <= n; k += 1) M[r][k] -= f * M[col][k];
    }
  }
  return M.map((row, i) => row[n] / row[i]);
}

export function simulate(cells) {
  const dsu = new DSU();
  const elements = [];
  const switchesClosed = [];

  for (const [key, cell] of Object.entries(cells)) {
    const [r, c] = key.split(',').map(Number);
    const part = PARTS[cell.type];
    if (!part) continue;
    const sides = cellSides(cell);
    const pts = sides.map((s) => pointId(r, c, s));
    pts.forEach((p) => dsu.find(p));
    if (part.kind === 'wire') {
      for (let i = 1; i < pts.length; i += 1) dsu.union(pts[0], pts[i]);
    } else if (part.kind === 'switch') {
      if (cell.on) switchesClosed.push([pts[0], pts[1]]);
    } else {
      elements.push({ key, type: cell.type, part, a: pts[0], b: pts[1], ohms: cell.ohms ?? part.ohms, volts: cell.volts ?? part.volts, vf: cell.vf ?? part.vf });
    }
  }
  switchesClosed.forEach(([a, b]) => dsu.union(a, b));

  const nodeIndex = new Map();
  const idx = (pt) => {
    const root = dsu.find(pt);
    if (!nodeIndex.has(root)) nodeIndex.set(root, nodeIndex.size);
    return nodeIndex.get(root);
  };
  elements.forEach((el) => {
    el.na = idx(el.a);
    el.nb = idx(el.b);
  });

  const sources = elements.filter((e) => e.part.kind === 'source');
  const result = { elements: {}, live: new Set(), shorts: false, anyLit: false, litCount: 0, nodeOf: (pt) => dsu.find(pt) };
  if (!sources.length || !elements.length) {
    elements.forEach((e) => (result.elements[e.key] = { current: 0, power: 0, brightness: 0 }));
    return result;
  }

  let nNodes = nodeIndex.size;
  sources.forEach((s) => {
    s.internal = nNodes;
    nNodes += 1;
  });
  const ground = sources[0].nb;
  const leds = elements.filter((e) => e.part.kind === 'led');
  leds.forEach((l) => (l.on = true));

  let x = null;
  for (let iter = 0; iter < 12; iter += 1) {
    const size = nNodes + sources.length;
    const G = Array.from({ length: size }, () => new Array(size).fill(0));
    const B = new Array(size).fill(0);
    const stampG = (i, j, g) => {
      G[i][i] += g;
      G[j][j] += g;
      G[i][j] -= g;
      G[j][i] -= g;
    };
    for (let i = 0; i < nNodes; i += 1) G[i][i] += 1e-9;

    elements.forEach((e) => {
      if (e.part.kind === 'load') stampG(e.na, e.nb, 1 / e.ohms);
      if (e.part.kind === 'led') {
        if (e.on) {
          const g = 1 / e.part.rs;
          stampG(e.na, e.nb, g);
          B[e.na] += g * e.vf;
          B[e.nb] -= g * e.vf;
        } else stampG(e.na, e.nb, 1e-9);
      }
    });
    sources.forEach((s, k) => {
      stampG(s.internal, s.na, 1 / s.part.rInt);
      const row = nNodes + k;
      G[row][s.internal] += 1;
      G[row][s.nb] -= 1;
      G[s.internal][row] += 1;
      G[s.nb][row] -= 1;
      B[row] = s.volts;
    });
    G[ground] = new Array(size).fill(0);
    G[ground][ground] = 1;
    B[ground] = 0;

    x = solveLinear(G, B);
    if (!x) break;
    let changed = false;
    leds.forEach((l) => {
      const vd = x[l.na] - x[l.nb];
      if (l.on && (vd - l.vf) / l.part.rs < 0) {
        l.on = false;
        changed = true;
      } else if (!l.on && vd > l.vf) {
        l.on = true;
        changed = true;
      }
    });
    if (!changed) break;
  }

  const nodeFlow = new Map();
  const addFlow = (n, i) => nodeFlow.set(n, (nodeFlow.get(n) || 0) + Math.abs(i));
  elements.forEach((e) => {
    let i = 0;
    let vd = 0;
    if (x) {
      vd = x[e.na] - x[e.nb];
      if (e.part.kind === 'load') i = vd / e.ohms;
      else if (e.part.kind === 'led') i = e.on ? (vd - e.vf) / e.part.rs : 0;
      else if (e.part.kind === 'source') i = (x[e.internal] - x[e.na]) / e.part.rInt;
    }
    const info = { current: i, volts: e.part.kind === 'source' ? e.volts - Math.abs(i) * e.part.rInt : Math.abs(vd), power: 0, brightness: 0 };
    if (e.part.kind === 'load') {
      info.power = i * i * e.ohms;
      if (e.type === 'bulb') info.brightness = Math.min(1.2, info.power / ((9 * 9) / 30));
      if (e.type === 'motor') info.brightness = Math.min(1.2, Math.abs(i) / 0.45);
    }
    if (e.part.kind === 'led') {
      info.power = Math.max(0, i) * Math.abs(vd);
      info.brightness = Math.min(1.2, Math.max(0, i) / 0.02);
      info.fried = i > 0.04;
    }
    if (e.part.kind === 'source') {
      info.power = Math.abs(i) * info.volts;
      info.short = Math.abs(i) > 4;
      if (info.short) result.shorts = true;
    }
    if (info.brightness > 0.05 && e.type !== 'motor') {
      result.anyLit = true;
      result.litCount += 1;
    }
    result.elements[e.key] = info;
    if (Math.abs(i) > 0.001) {
      addFlow(dsu.find(e.a), i);
      addFlow(dsu.find(e.b), i);
    }
  });

  for (const [key, cell] of Object.entries(cells)) {
    const part = PARTS[cell.type];
    if (!part || (part.kind !== 'wire' && part.kind !== 'switch')) continue;
    const [r, c] = key.split(',').map(Number);
    const pts = cellSides(cell).map((s) => pointId(r, c, s));
    if (part.kind === 'switch' && !cell.on) continue;
    if (pts.some((p) => (nodeFlow.get(dsu.find(p)) || 0) > 0.001)) result.live.add(key);
  }
  return result;
}
