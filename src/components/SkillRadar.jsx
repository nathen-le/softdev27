import { units } from '../data/curriculum.js';

export function unitMastery(progress, unit) {
  if (!unit.lessons.length) return 0;
  const per = unit.lessons.map((id) => {
    const l = progress.lessons?.[id];
    if (!l) return 0;
    return (l.completedAt ? 0.5 : l.experiment ? 0.25 : 0) + ((l.quizBest?.pct || 0) / 100) * 0.5;
  });
  return per.reduce((a, b) => a + b, 0) / per.length;
}

const SHORT = { 1: 'Electricity', 2: 'Components', 3: 'Circuit design', 4: 'Digital logic', 5: 'Hardware', 6: 'Engineering' };

export default function SkillRadar({ progress, size = 320 }) {
  const list = units.filter((u) => !u.special);
  const n = list.length;
  const c = 160;
  const R = 110;
  const pt = (i, r) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + r * Math.cos(a), c + r * Math.sin(a)];
  };
  const values = list.map((u) => unitMastery(progress, u));
  const poly = values.map((v, i) => pt(i, R * Math.max(0.04, v)).join(',')).join(' ');
  return (
    <figure className="radar">
      <svg viewBox="0 0 320 320" width={size} height={size} role="img" aria-label={`Skill mastery: ${list.map((u, i) => `${SHORT[u.id]} ${Math.round(values[i] * 100)}%`).join(', ')}`}>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon key={f} points={list.map((_, i) => pt(i, R * f).join(',')).join(' ')} fill={f === 1 ? '#fff' : 'none'} stroke="#d9d4c6" strokeWidth={f === 1 ? 2 : 1} />
        ))}
        {list.map((_, i) => {
          const [x, y] = pt(i, R);
          return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#d9d4c6" />;
        })}
        <polygon points={poly} fill="rgba(245,0,165,.25)" stroke="#F500A5" strokeWidth="3" strokeLinejoin="round" />
        {values.map((v, i) => {
          const [x, y] = pt(i, R * Math.max(0.04, v));
          return <circle key={i} cx={x} cy={y} r="5" fill={list[i].cover.bg === '#F0EDE4' ? '#111' : list[i].cover.bg} stroke="#111" strokeWidth="2" />;
        })}
        {list.map((u, i) => {
          const [x, y] = pt(i, R + 30);
          return (
            <g key={u.id}>
              <text x={x} y={y - 4} textAnchor="middle" className="radar-label">{SHORT[u.id]}</text>
              <text x={x} y={y + 11} textAnchor="middle" className="radar-val">{Math.round(values[i] * 100)}%</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
