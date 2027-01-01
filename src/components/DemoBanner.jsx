import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext.jsx';

export default function DemoBanner() {
  const { progress, resetAll } = useProgress();
  if (!progress.demo) return null;
  return (
    <div className="demo-banner" role="status">
      <span className="mono small">DEMO STUDENT</span>
      <Link to="/try" className="small">What’s this?</Link>
      <button className="btn btn-sm btn-lime" onClick={resetAll}>↺ Reset</button>
    </div>
  );
}
