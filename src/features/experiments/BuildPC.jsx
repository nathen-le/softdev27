import { Link } from 'react-router-dom';
import PCAssembly from '../labs/PCAssembly.jsx';
import { Goals } from '../../components/ui.jsx';

export default function BuildPC({ done, onComplete }) {
  return (
    <div>
      <PCAssembly onBoot={() => !done && onComplete?.()} />
      <Goals items={[[done, 'Install every part in a valid order and power on']]} />
      {done && (
        <p className="small">
          Nice build! Head to the <Link to="/labs/build">Motherboard Playground</Link> to customize colors and RGB, then download a shareable build card.
        </p>
      )}
    </div>
  );
}
