import PartArt from './PartArt.jsx';

function CoverArt({ art, ink, accent }) {
  switch (art) {
    case 'electron':
      return (
        <svg viewBox="0 0 200 140" className="cover-art">
          <rect x="10" y="30" width="180" height="70" fill="none" stroke={ink} strokeWidth="4" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx={30 + i * 36} cy="52" r="11" fill={ink} stroke="#111" strokeWidth="2.5" />
              <text x={30 + i * 36} y="57" textAnchor="middle" fontSize="14" fontWeight="800" fill="#111">+</text>
              <circle cx={48 + i * 36} cy="80" r="6" fill={accent} stroke="#111" strokeWidth="2" className="drift" style={{ animationDelay: `${i * 0.2}s` }} />
            </g>
          ))}
          <path d="M150 120H50m0 0 10-7m-10 7 10 7" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bulbs':
      return (
        <div className="cover-art row-art">
          <PartArt part="bulb" size={84} colors={{ a: '#FFE066' }} />
          <PartArt part="bulb" size={84} colors={{ a: '#F500A5' }} />
          <PartArt part="bulb" size={84} colors={{ a: '#fff' }} />
        </div>
      );
    case 'binary':
      return (
        <div className="cover-art binary-art" style={{ color: ink }}>
          {'0110100001101001'.split('').map((b, i) => (
            <span key={i} style={{ color: b === '1' ? ink : accent }}>{b}</span>
          ))}
        </div>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 200 120" className="cover-art">
          <path d="M0 60 Q25 0 50 60 T100 60 T150 60 T200 60" fill="none" stroke={ink} strokeWidth="6" />
          <path d="M0 60 L25 20 L50 100 L75 20 L100 100 L125 20 L150 100 L175 20 L200 60" fill="none" stroke={accent} strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'led':
      return <div className="cover-art center-art"><PartArt part="led" size={170} colors={{ a: '#F500A5' }} /></div>;
    case 'motherboard':
      return <div className="cover-art center-art"><PartArt part="motherboard" size={170} colors={{ a: '#1E6B52', b: '#C6FF3D' }} /></div>;
    case 'tower':
      return <div className="cover-art center-art"><PartArt part="tower" size={170} colors={{ a: '#111', b: '#E74132' }} /></div>;
    default:
      return null;
  }
}

export default function MagazineCover({ unit, progress = 0, compact = false }) {
  const { bg, ink, accent, art } = unit.cover;
  const layout = ['a', 'b'][(unit.id - 1) % 2];
  const issue = String(unit.id).padStart(2, '0');
  return (
    <article className={`cover cover-${layout} ${compact ? 'cover-compact' : ''}`} style={{ '--cbg': bg, '--cink': ink, '--cacc': accent }}>
      <header className="cover-mast">
        <span className="cover-brand">CIRCUITCRAFT</span>
        <span className="cover-issue">ISSUE {issue} · VOL. 1</span>
      </header>
      <h3 className="cover-word">{unit.coverWord}</h3>
      <div className="cover-title">{unit.title}</div>
      <CoverArt art={art} ink={ink} accent={accent} />
      {!compact && (
        <ul className="cover-lines">
          {unit.coverLines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
      <footer className="cover-foot">
        <span className="cover-price">FREE</span>
        <span className="barcode" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <i key={i} style={{ width: (i * 7) % 3 + 1 }} />
          ))}
        </span>
      </footer>
      {progress > 0 && (
        <div className="cover-progress" aria-label={`${Math.round(progress * 100)}% complete`}>
          <span style={{ width: `${progress * 100}%` }} />
        </div>
      )}
      {progress >= 1 && <div className="cover-stamp">READ</div>}
    </article>
  );
}
