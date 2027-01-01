import Matcher from '../../components/Matcher.jsx';
import PartArt from '../../components/PartArt.jsx';

const pairs = [
  ['CPU', 'Executes program instructions'],
  ['RAM', 'Holds data for programs that are running right now'],
  ['SSD', 'Stores files long-term, even with the power off'],
  ['GPU', 'Draws images and frames for the screen'],
  ['PSU', 'Converts wall power into DC for every part'],
  ['Motherboard', 'Connects every component together'],
  ['Cooler', 'Moves heat away from the CPU'],
];

export default function HardwareMatch({ done, onComplete }) {
  return (
    <div>
      <div className="desk-analogy">
        {[
          ['cpu', 'CPU = the brain doing the work'],
          ['ram', 'RAM = the desk you work on'],
          ['ssd', 'Storage = the filing cabinet'],
        ].map(([p, t]) => (
          <div key={p} className="desk-card">
            <PartArt part={p} size={64} />
            <span className="small">{t}</span>
          </div>
        ))}
      </div>
      <Matcher pairs={pairs} termLabel="Components" defLabel="Jobs" done={done} onComplete={onComplete} />
    </div>
  );
}
