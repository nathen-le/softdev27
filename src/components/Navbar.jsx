import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Avatar } from './Character.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { currentStreak, levelFor, useProgress } from '../context/ProgressContext.jsx';

const links = [
  ['/chapters', 'Chapters'],
  ['/experiment', 'Experiment'],
  ['/labs', 'Labs'],
  ['/museum', 'Museum'],
  ['/case-files', 'Case Files'],
  ['/notebook', 'Notebook'],
  ['/friends', 'Community'],
];

export default function Navbar() {
  const { user, profile } = useAuth();
  const { xp, progress } = useProgress();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const lvl = levelFor(xp);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav-logo" aria-label="CircuitCraft home">
          <Logo />
        </Link>
        <button className="nav-burger" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
          <span className="sr-only">Menu</span>
        </button>
        <ul id="nav-links" className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to}>{label}</NavLink>
            </li>
          ))}
          <li className="nav-mobile-only">
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>
        <div className="nav-right">
          {xp > 0 && (
          <Link to="/notebook" className="xp-pill" title={`Level ${lvl.level} · ${lvl.title}`}>
            <span className="xp-level">LV {lvl.level}</span>
            <span className="xp-bar">
              <span style={{ width: `${(lvl.into / lvl.need) * 100}%` }} />
            </span>
            <span className="xp-num">{xp} XP</span>
            {currentStreak(progress) > 0 && <span className="xp-streak" title={`${currentStreak(progress)}-day streak`}>🔥{currentStreak(progress)}</span>}
          </Link>
          )}
          {user && profile ? (
            <Link to="/profile" className="nav-avatar" aria-label="Your profile">
              <Avatar profile={profile} size={38} />
            </Link>
          ) : (
            <Link to="/login" className="btn btn-sm btn-ink">Log in</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
