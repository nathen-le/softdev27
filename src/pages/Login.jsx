import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Character from '../components/Character.jsx';
import Sticker from '../components/Sticker.jsx';
import { characters } from '../data/characters.js';
import { badges } from '../data/badges.js';
import { friendlyAuthError, useAuth } from '../context/AuthContext.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

const COLORS = ['#C6FF3D', '#F500A5', '#344AC4', '#E74132', '#FFD23F', '#7FD8FF', '#F0EDE4'];

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function SetupNotice() {
  return (
    <div className="auth-card">
      <p className="kicker mono">SETUP NEEDED</p>
      <h2>Firebase isn’t connected yet.</h2>
      <p>
        Accounts, friends and cloud saves need a free Firebase project. Until it’s connected, CircuitCraft runs in
        <strong> guest mode</strong> — everything works and progress saves in this browser.
      </p>
      <ol className="small">
        <li>Create a Firebase project and a Web app.</li>
        <li>Copy <code>.env.example</code> to <code>.env</code> and paste your config values.</li>
        <li>On Netlify, add the same values under Site configuration → Environment variables.</li>
      </ol>
      <p className="small muted">Full step-by-step instructions are in the README.</p>
      <Link to="/chapters" className="btn btn-ink">Keep learning as a guest →</Link>
    </div>
  );
}

function Onboarding() {
  const { user, createProfile, signOut } = useAuth();
  const { progress } = useProgress();
  const [username, setUsername] = useState((user.displayName || '').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 16));
  const [displayName, setDisplayName] = useState((user.displayName || '').split(' ')[0] || '');
  const [avatar, setAvatar] = useState('volt');
  const [color, setColor] = useState('#C6FF3D');
  const [bio, setBio] = useState('');
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!agree) return setErr('Please agree to the community rules.');
    setBusy(true);
    setErr('');
    try {
      await createProfile({ username, displayName, avatar, color, bio, progress });
    } catch (e2) {
      setErr(friendlyAuthError(e2));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="auth-card onboarding" onSubmit={submit}>
      <p className="kicker mono">STEP 2 OF 2 · MAKE YOUR ENGINEER</p>
      <h2>Pick your look.</h2>
      <div className="avatar-preview" style={{ background: color }}>
        <Character id={avatar} size={120} />
      </div>
      <div className="avatar-grid" role="radiogroup" aria-label="Choose a character">
        {characters.map((c) => (
          <button type="button" key={c.id} role="radio" aria-checked={avatar === c.id} className={avatar === c.id ? 'on' : ''} onClick={() => setAvatar(c.id)} title={c.name}>
            <Character id={c.id} size={48} />
          </button>
        ))}
      </div>
      <div className="swatches">
        {COLORS.map((c) => (
          <button type="button" key={c} className={`sw ${color === c ? 'on' : ''}`} style={{ background: c }} onClick={() => setColor(c)} aria-label={`Background ${c}`} />
        ))}
      </div>
      <label className="field">
        <span>Username <em className="muted small">(public · 3–20 letters, numbers, _)</em></span>
        <input value={username} onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))} maxLength={20} required />
      </label>
      <label className="field">
        <span>Display name <em className="muted small">(first name or nickname only)</em></span>
        <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={30} />
      </label>
      <label className="field">
        <span>Bio <em className="muted small">(optional)</em></span>
        <input value={bio} onChange={(e) => setBio(e.target.value)} maxLength={120} placeholder="I want to build a robot arm." />
      </label>
      <label className="check">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span className="small">I’ll be kind, I won’t share personal info (like my full name, school or address) in my profile, and I know friends can only send preset encouragement “sparks”.</span>
      </label>
      {err && <p className="bad-text small" role="alert">{err}</p>}
      <button className="btn btn-ink btn-lg" disabled={busy}>{busy ? 'Saving…' : 'Create my profile →'}</button>
      <button type="button" className="link-btn small" onClick={signOut}>Use a different account</button>
    </form>
  );
}

function AuthForm() {
  const { signInGoogle, signInEmail, signUpEmail, resetPassword } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(fn) {
    setBusy(true);
    setErr('');
    setInfo('');
    try {
      await fn();
    } catch (e) {
      setErr(friendlyAuthError(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-card">
      <div className="seg auth-tabs">
        <button className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Log in</button>
        <button className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>Sign up</button>
      </div>
      <h2>{mode === 'login' ? 'Welcome back, engineer.' : 'Join the circuit.'}</h2>
      <button className="btn btn-google" disabled={busy} onClick={() => run(signInGoogle)}>
        <GoogleIcon /> Continue with Google
      </button>
      <div className="or mono small">OR</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(() => (mode === 'login' ? signInEmail(email, password) : signUpEmail(email, password)));
        }}
      >
        <label className="field">
          <span>Email</span>
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        </label>
        {err && <p className="bad-text small" role="alert">{err}</p>}
        {info && <p className="ok-text small" role="status">{info}</p>}
        <button className="btn btn-ink btn-lg" disabled={busy}>{busy ? 'One sec…' : mode === 'login' ? 'Log in' : 'Create account'}</button>
      </form>
      {mode === 'login' && (
        <button
          className="link-btn small"
          onClick={() => {
            if (!email) return setErr('Type your email above first, then click “Forgot password”.');
            run(async () => {
              await resetPassword(email);
              setInfo('Password reset email sent. Check your inbox.');
            });
          }}
        >
          Forgot password?
        </button>
      )}
      <p className="small muted">Your email is private and never shown to other learners. Guest progress on this device is merged into your account.</p>
    </div>
  );
}

export default function Login() {
  const { firebaseReady, user, profile, needsOnboarding, loading } = useAuth();
  if (user && profile) return <Navigate to="/profile" replace />;

  return (
    <div className="page container login">
      <div className="login-pitch">
        <div className="community-banner mono">LOGIN TO SAVE PROGRESS AND BE A PART OF THE CIRCUIT COMMUNITY</div>
        <h1 className="display-1">Your notebook, everywhere.</h1>
        <ul className="perks">
          <li><span>☁</span> Save lessons, quiz scores and builds to the cloud</li>
          <li><span>★</span> Collect {badges.length} stickers and show them off on your profile</li>
          <li><span>⚡</span> Add friends with a username or friend code</li>
          <li><span>🏁</span> Race friends on the leaderboard and send sparks</li>
        </ul>
        <div className="login-collage" aria-hidden="true">
          {['chip', 'lumi', 'volt', 'rammy'].map((c, i) => (
            <div key={c} className="collage-card" style={{ '--tilt': `${[-8, 5, -3, 9][i]}deg` }}>
              <Character id={c} size={90} />
            </div>
          ))}
          {badges.slice(0, 5).map((b, i) => (
            <div key={b.id} className="collage-sticker" style={{ left: `${10 + i * 18}%`, top: `${[62, 8, 70, 14, 58][i]}%` }}>
              <Sticker badge={b} size={64} tilt={[-12, 8, 14, -6, 10][i]} />
            </div>
          ))}
        </div>
      </div>
      <div className="login-form">
        {!firebaseReady ? <SetupNotice /> : loading ? <div className="auth-card"><span className="spinner" /> Loading…</div> : needsOnboarding ? <Onboarding /> : <AuthForm />}
      </div>
    </div>
  );
}
