import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Character, { Avatar } from '../components/Character.jsx';
import Sticker from '../components/Sticker.jsx';
import { badges } from '../data/badges.js';
import { characters } from '../data/characters.js';
import { useAuth } from '../context/AuthContext.jsx';
import { computeXP, levelFor, lessonsCompleted, useProgress } from '../context/ProgressContext.jsx';
import { SPARKS, getUserProfile, isFriend, sendFriendRequest, sendSpark } from '../lib/social.js';
import { useToast } from '../components/Toasts.jsx';

const COLORS = ['#C6FF3D', '#F500A5', '#344AC4', '#E74132', '#FFD23F', '#7FD8FF', '#F0EDE4'];

function EditProfile({ profile, onDone }) {
  const { updateProfileFields } = useAuth();
  const [displayName, setDisplayName] = useState(profile.displayName || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [avatar, setAvatar] = useState(profile.avatar || 'volt');
  const [color, setColor] = useState(profile.color || '#C6FF3D');
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="edit-profile"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await updateProfileFields({ displayName: displayName.slice(0, 30), bio: bio.slice(0, 120), avatar, color });
        setBusy(false);
        onDone();
      }}
    >
      <div className="avatar-grid">
        {characters.map((c) => (
          <button type="button" key={c.id} className={avatar === c.id ? 'on' : ''} onClick={() => setAvatar(c.id)} aria-label={c.name}>
            <Character id={c.id} size={44} />
          </button>
        ))}
      </div>
      <div className="swatches">
        {COLORS.map((c) => <button type="button" key={c} className={`sw ${color === c ? 'on' : ''}`} style={{ background: c }} onClick={() => setColor(c)} aria-label={c} />)}
      </div>
      <label className="field"><span>Display name</span><input value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={30} /></label>
      <label className="field"><span>Bio</span><input value={bio} onChange={(e) => setBio(e.target.value)} maxLength={120} /></label>
      <div className="q-actions">
        <button className="btn btn-ink" disabled={busy}>Save</button>
        <button type="button" className="btn btn-outline" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}

export default function Profile() {
  const { uid } = useParams();
  const { user, profile, signOut, firebaseReady } = useAuth();
  const { progress } = useProgress();
  const toast = useToast();
  const [other, setOther] = useState(null);
  const [friend, setFriend] = useState(false);
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState('');
  const own = !uid || uid === user?.uid;

  useEffect(() => {
    if (own || !firebaseReady || !user) return;
    getUserProfile(uid).then(setOther);
    isFriend(user.uid, uid).then(setFriend).catch(() => setFriend(false));
  }, [uid, own, user, firebaseReady]);

  if (!firebaseReady || !user) {
    if (own) return <Navigate to="/login" replace />;
  }
  if (own && !profile) return <div className="page container"><span className="spinner" /> Loading…</div>;
  const p = own ? profile : other;
  if (!p) return <div className="page container"><p>{user ? 'Loading…' : 'Log in to view profiles.'}</p></div>;

  const prog = own ? progress : p.progress || {};
  const xp = computeXP(prog);
  const lvl = levelFor(xp);
  const earned = new Set(Object.keys(prog.badges || {}));

  return (
    <div className="page container profile">
      <section className="profile-card" style={{ '--pc': p.color || '#C6FF3D' }}>
        <div className="profile-avatar">
          <Avatar profile={p} size={150} />
        </div>
        <div className="profile-main">
          <p className="mono small">@{p.username} {own && <span className="muted">· friend code {p.friendCode}</span>}</p>
          <h1 className="display-2">{p.displayName || p.username}</h1>
          {p.bio && <p className="lead">{p.bio}</p>}
          <div className="stat-row">
            <div><span className="mono small">LEVEL</span><strong>{lvl.level}</strong><em className="small">{lvl.title}</em></div>
            <div><span className="mono small">XP</span><strong>{xp}</strong></div>
            <div><span className="mono small">LESSONS</span><strong>{lessonsCompleted(prog)}/20</strong></div>
            <div><span className="mono small">STICKERS</span><strong>{earned.size}/{badges.length}</strong></div>
            <div><span className="mono small">STREAK</span><strong>{prog.streak?.count || 0}🔥</strong></div>
          </div>
          <div className="q-actions">
            {own ? (
              <>
                <button className="btn btn-ink" onClick={() => setEditing((e) => !e)}>Edit profile</button>
                <Link className="btn btn-outline" to="/friends">Friends & community</Link>
                <button className="btn btn-outline" onClick={signOut}>Log out</button>
              </>
            ) : friend ? (
              <div className="spark-row">
                <span className="mono small">SEND A SPARK:</span>
                {Object.entries(SPARKS).map(([k, s]) => (
                  <button key={k} className="chip" onClick={async () => { await sendSpark(profile, p.id, k); toast({ title: `Spark sent to ${p.username}`, body: `${s.icon} ${s.label}` }); }}>
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>
            ) : (
              profile && (
                <button className="btn btn-lime" onClick={async () => { const r = await sendFriendRequest(profile, p); setStatus(r === 'accepted' ? 'You’re now friends!' : 'Friend request sent!'); if (r === 'accepted') setFriend(true); }}>
                  + Add friend
                </button>
              )
            )}
            {status && <span className="ok-text small">{status}</span>}
          </div>
          {editing && own && <EditProfile profile={p} onDone={() => setEditing(false)} />}
        </div>
      </section>

      <section className="section">
        <p className="kicker mono">STICKER COLLECTION</p>
        <h2 className="display-3">{earned.size} of {badges.length} stickers peeled</h2>
        <div className="sticker-board">
          {badges.map((b, i) => (
            <div key={b.id} className="sticker-slot">
              <Sticker badge={b} size={92} locked={!earned.has(b.id)} tilt={earned.has(b.id) ? ((i * 37) % 17) - 8 : 0} />
              <strong className="small">{b.name}</strong>
              <span className="small muted">{b.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
