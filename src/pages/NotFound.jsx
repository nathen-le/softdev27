import { Link } from 'react-router-dom';
import Character from '../components/Character.jsx';

export default function NotFound() {
  return (
    <div className="page container notfound">
      <Character id="whirl" size={160} />
      <p className="mono">ERROR 404 · OPEN CIRCUIT</p>
      <h1 className="display-1">This page has a broken wire.</h1>
      <p className="lead">No current is reaching this address. Let’s get you back on a closed loop.</p>
      <Link to="/" className="btn btn-ink">Back to the workbench →</Link>
    </div>
  );
}
