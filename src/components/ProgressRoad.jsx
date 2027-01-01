import { useNavigate } from 'react-router-dom';
import { lessonOrder, lessons, units } from '../data/curriculum.js';

const PER_ROW = 5;
const W = 1000;
const ROW_H = 140;
const X0 = 140;
const X1 = 860;

export default function ProgressRoad({ progress }) {
  const navigate = useNavigate();
  const rows = Math.ceil(lessonOrder.length / PER_ROW);
  const H = 90 + (rows - 1) * ROW_H + 90;
  const r = ROW_H / 2;
  const current = lessonOrder.find((id) => !progress.lessons?.[id]?.completedAt);

  let d = `M 40 90 H ${X1}`;
  for (let i = 1; i < rows; i += 1) {
    const y = 90 + i * ROW_H;
    d += i % 2 ? ` A ${r} ${r} 0 0 1 ${X1} ${y} H ${X0}` : ` A ${r} ${r} 0 0 0 ${X0} ${y} H ${X1}`;
  }
  d += rows % 2 ? ` H ${W - 40}` : ` H 40`;

  const pos = (i) => {
    const row = Math.floor(i / PER_ROW);
    const col = i % PER_ROW;
    const step = (X1 - X0) / (PER_ROW - 1);
    const x = row % 2 === 0 ? X0 + col * step : X1 - col * step;
    return { x, y: 90 + row * ROW_H };
  };

  return (
    <div className="road">
      <svg viewBox={`0 0 ${W} ${H}`} role="list" aria-label="Lesson progress road">
        <path d={d} fill="none" stroke="#F0EDE4" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#111" strokeWidth="2" strokeDasharray="10 12" />
        {lessonOrder.map((id, i) => {
          const { x, y } = pos(i);
          const l = lessons[id];
          const u = units.find((un) => un.id === l.unit);
          const done = progress.lessons?.[id]?.completedAt;
          const isCurrent = id === current;
          const started = progress.lessons?.[id] && !done;
          return (
            <g
              key={id}
              role="listitem"
              tabIndex={0}
              className={`road-stop ${isCurrent ? 'current' : ''}`}
              onClick={() => navigate(`/lesson/${id}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/lesson/${id}`)}
              aria-label={`Lesson ${id}: ${l.title}${done ? ' (complete)' : ''}`}
            >
              {isCurrent && <circle cx={x} cy={y} r="34" fill="none" stroke="#F500A5" strokeWidth="4" className="pulse-ring" />}
              <circle cx={x} cy={y} r="27" fill={done ? '#C6FF3D' : started ? '#FFD23F' : u.cover.bg === '#F0EDE4' ? '#fff' : u.cover.bg} stroke="#111" strokeWidth="3" />
              <text x={x} y={y + 5} textAnchor="middle" className="road-num" fill={done || started || ['#C6FF3D', '#F0EDE4', '#F500A5'].includes(u.cover.bg) ? '#111' : '#fff'}>
                {done ? '✓' : id}
              </text>
              <text x={x} y={y + 48} textAnchor="middle" className="road-label">
                {l.title.length > 19 ? `${l.title.slice(0, 18)}…` : l.title}
              </text>
            </g>
          );
        })}
        <g>
          <rect x="14" y="56" width="70" height="24" rx="4" fill="#C6FF3D" stroke="#111" strokeWidth="2" />
          <text x="49" y="73" textAnchor="middle" className="road-flag">START</text>
        </g>
      </svg>
    </div>
  );
}
