import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../components/Character.jsx';
import Character from '../components/Character.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { levelFor, useProgress } from '../context/ProgressContext.jsx';
import { useToast } from '../components/Toasts.jsx';
import {
  SPARKS,
  acceptFriendRequest,
  cancelRequest,
  clearSpark,
  listenFriends,
  listenRequests,
  listenSparks,
  removeFriend,
  searchUsers,
  sendFriendRequest,
  sendSpark,
} from '../lib/social.js';
import { friendlyAuthError } from '../context/AuthContext.jsx';

function Guest() {
  return (
    <div className="page container">
      <div className="community-pill big">
        <Character id="bitsy" size={110} />
        <div>
          <p className="mono small">LOGIN TO SAVE PROGRESS AND BE A PART OF THE CIRCUIT COMMUNITY</p>
          <h2>Add friends, compare sticker collections and race each other up the leaderboard.</h2>
        </div>
        <Link to="/login" className="btn btn-ink">Log in / Sign up →</Link>
      </div>
    </div>
  );
}

export default function Friends() {
  const { user, profile, firebaseReady } = useAuth();
  const { xp, setFlag, progress } = useProgress();
  const toast = useToast();
  const [friends, setFriends] = useState([]);
  const [reqs, setReqs] = useState({ incoming: [], outgoing: [] });
  const [sparks, setSparks] = useState([]);
  const [term, setTerm] = useState('');
  const [results, setResults] = useState(null);
  const [err, setErr] = useState('');
  const [sparkFor, setSparkFor] = useState(null);

  useEffect(() => {
    if (!firebaseReady || !user || !profile) return undefined;
    const a = listenFriends(user.uid, setFriends);
    const b = listenRequests(user.uid, setReqs);
    const c = listenSparks(user.uid, setSparks);
    return () => { a(); b(); c(); };
  }, [user, profile, firebaseReady]);

  useEffect(() => {
    if (friends.length && !progress.flags?.friend) setFlag('friend');
  }, [friends.length, progress.flags?.friend, setFlag]);

  if (!firebaseReady || !user || !profile) return <Guest />;

  const friendIds = new Set(friends.map((f) => f.id));
  const outIds = new Set(reqs.outgoing.map((r) => r.toUid));
  const board = [...friends, { ...profile, id: user.uid, xp, me: true }].sort((x, y) => (y.xp || 0) - (x.xp || 0));

  async function doSearch(e) {
    e.preventDefault();
    setErr('');
    try {
      setResults(await searchUsers(term, user.uid));
    } catch (e2) {
      setErr(friendlyAuthError(e2));
    }
  }

  async function add(u) {
    try {
      const r = await sendFriendRequest(profile, u);
      toast({ title: r === 'accepted' ? `You and ${u.username} are now friends!` : `Request sent to ${u.username}` });
    } catch (e2) {
      setErr(friendlyAuthError(e2));
    }
  }

  return (
    <div className="page container community">
      <header className="page-head">
        <p className="kicker mono">THE CIRCUIT COMMUNITY</p>
        <h1 className="display-1">Learn louder, together.</h1>
        <p className="lead">Your friend code is <strong className="mono code-pill">{profile.friendCode}</strong> — share it with classmates so they can find you.</p>
      </header>

      <div className="community-grid">
        <section className="panel">
          <h3>Find friends</h3>
          <form onSubmit={doSearch} className="search-row">
            <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Username or friend code (CC-XXXXXX)" aria-label="Search for a user" />
            <button className="btn btn-ink">Search</button>
          </form>
          {err && <p className="bad-text small">{err}</p>}
          {results && (
            <ul className="people">
              {results.length === 0 && <li className="muted small">No engineers found. Check the spelling?</li>}
              {results.map((u) => (
                <li key={u.id}>
                  <Avatar profile={u} size={44} />
                  <Link to={`/profile/${u.id}`} className="people-name"><strong>{u.username}</strong><span className="small muted">Level {levelFor(u.xp || 0).level} · {u.badges?.length || 0} stickers</span></Link>
                  {friendIds.has(u.id) ? <span className="mono small">FRIENDS ✓</span> : outIds.has(u.id) ? <span className="mono small muted">REQUESTED</span> : <button className="btn btn-sm btn-lime" onClick={() => add(u)}>+ Add</button>}
                </li>
              ))}
            </ul>
          )}

          {reqs.incoming.length > 0 && (
            <>
              <h3>Friend requests</h3>
              <ul className="people">
                {reqs.incoming.map((r) => (
                  <li key={r.id}>
                    <Avatar profile={{ avatar: r.from?.avatar, color: r.from?.color }} size={44} />
                    <span className="people-name"><strong>{r.from?.name}</strong><span className="small muted">wants to be friends</span></span>
                    <button className="btn btn-sm btn-ink" onClick={() => acceptFriendRequest(profile, r).catch((e2) => setErr(friendlyAuthError(e2)))}>Accept</button>
                    <button className="btn btn-sm btn-outline" onClick={() => cancelRequest(r)}>Decline</button>
                  </li>
                ))}
              </ul>
            </>
          )}
          {reqs.outgoing.length > 0 && (
            <>
              <h3 className="small-h">Waiting for a reply</h3>
              <ul className="people">
                {reqs.outgoing.map((r) => (
                  <li key={r.id}>
                    <Avatar profile={{ avatar: r.to?.avatar, color: r.to?.color }} size={36} />
                    <span className="people-name"><strong>{r.to?.name}</strong></span>
                    <button className="btn btn-sm btn-outline" onClick={() => cancelRequest(r)}>Cancel</button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="panel">
          <h3>Leaderboard</h3>
          <ol className="leaderboard">
            {board.map((f, i) => (
              <li key={f.id} className={f.me ? 'me' : ''}>
                <span className="rank mono">{i + 1}</span>
                <Avatar profile={f} size={40} />
                <Link to={f.me ? '/profile' : `/profile/${f.id}`} className="people-name">
                  <strong>{f.username}{f.me ? ' (you)' : ''}</strong>
                  <span className="small muted">Lv {levelFor(f.xp || 0).level} · {f.lessonsCompleted || 0} lessons · {f.badges?.length || 0} stickers</span>
                </Link>
                <span className="mono">{f.xp || 0} XP</span>
              </li>
            ))}
          </ol>
          {friends.length === 0 && <p className="small muted">Add a friend to start a race!</p>}
        </section>

        <section className="panel">
          <h3>Your friends</h3>
          <ul className="people">
            {friends.length === 0 && <li className="muted small">No friends yet — search above or share your code.</li>}
            {friends.map((f) => (
              <li key={f.id} className="friend-item">
                <Avatar profile={f} size={44} />
                <Link to={`/profile/${f.id}`} className="people-name"><strong>{f.username}</strong><span className="small muted">{f.bio || `Level ${levelFor(f.xp || 0).level}`}</span></Link>
                <button className="btn btn-sm btn-lime" onClick={() => setSparkFor(sparkFor === f.id ? null : f.id)}>⚡ Spark</button>
                <button className="btn btn-sm btn-outline" onClick={() => window.confirm(`Remove ${f.username} as a friend?`) && removeFriend(user.uid, f.id)} aria-label={`Remove ${f.username}`}>✕</button>
                {sparkFor === f.id && (
                  <div className="spark-pick">
                    {Object.entries(SPARKS).map(([k, s]) => (
                      <button key={k} className="chip" onClick={async () => { await sendSpark(profile, f.id, k); setSparkFor(null); toast({ title: `Spark sent to ${f.username}`, body: `${s.icon} ${s.label}` }); }}>
                        {s.icon} {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <h3>Sparks inbox</h3>
          <p className="small muted">Friends can send quick, preset encouragement. No free-text chat — kept simple and safe.</p>
          <ul className="sparks">
            {sparks.length === 0 && <li className="muted small">No sparks yet.</li>}
            {sparks.map((s) => (
              <li key={s.id}>
                <Avatar profile={{ avatar: s.from?.avatar, color: s.from?.color }} size={36} />
                <span><strong>{s.from?.name}</strong> sent {SPARKS[s.type]?.icon} “{SPARKS[s.type]?.label}”</span>
                <button className="link-btn small" onClick={() => clearSpark(user.uid, s.id)}>dismiss</button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
