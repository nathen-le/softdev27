import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              TAKE TECH APART ✦ BUILD IT BACK ✦ MAKE MISTAKES FOR FREE ✦ V = I × R ✦ 0110 1000 0110 1001 ✦ DON&apos;T FRY THE LED ✦ TAKE TECH APART ✦ BUILD IT BACK ✦
            </span>
          ))}
        </div>
      </div>
      <div className="footer-inner container">
        <div>
          <Logo size={36} />
          <p className="muted small" style={{ maxWidth: 320, marginTop: 12 }}>
            A free, hands-on place for students to learn electricity, circuits, digital logic and computer hardware —
            no kit, no cost, no fear of breaking anything.
          </p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Learn</h4>
            <Link to="/chapters">Chapters</Link>
            <Link to="/labs">Labs</Link>
            <Link to="/museum">Component Museum</Link>
            <Link to="/case-files">Case Files</Link>
            <Link to="/practice">Practice Hub</Link>
            <Link to="/glossary">Glossary</Link>
          </div>
          <div>
            <h4>You</h4>
            <Link to="/notebook">Notebook</Link>
            <Link to="/friends">Community</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/login">Log in</Link>
          </div>
          <div>
            <h4>Share</h4>
            <Link to="/try">Try it in 60 seconds</Link>
            <Link to="/families">For families</Link>
            <Link to="/classroom">For teachers</Link>
            <Link to="/about">About CircuitCraft</Link>
          </div>
        </div>
      </div>
      <div className="container footer-base mono small">
        <span>© {new Date().getFullYear()} CircuitCraft · Built for curious people aged 12–18</span>
        <span>Simulations are simplified models for learning.</span>
      </div>
    </footer>
  );
}
