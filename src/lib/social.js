import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  addDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase.js';

export const SPARKS = {
  nice: { label: 'Nice build!', icon: '⚡' },
  keep: { label: 'Keep going!', icon: '🔋' },
  genius: { label: 'Big brain move', icon: '🧠' },
  race: { label: 'Race you to the next lesson', icon: '🏁' },
  help: { label: 'Want to study together?', icon: '🤝' },
};

const publicBits = (p) => ({ name: p.username, avatar: p.avatar || 'volt', color: p.color || '#C6FF3D' });

export async function searchUsers(term, myUid) {
  const t = term.trim();
  if (!t) return [];
  if (/^CC-[A-Z0-9]{6}$/i.test(t)) {
    const snap = await getDocs(query(collection(db, 'users'), where('friendCode', '==', t.toUpperCase()), limit(1)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((u) => u.id !== myUid);
  }
  const lower = t.toLowerCase();
  const snap = await getDocs(
    query(collection(db, 'users'), where('usernameLower', '>=', lower), where('usernameLower', '<=', `${lower}`), limit(10))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((u) => u.id !== myUid);
}

export async function sendFriendRequest(me, them) {
  try {
    const reverse = await getDoc(doc(db, 'friendRequests', `${them.id}_${me.uid}`));
    if (reverse.exists()) {
      await acceptFriendRequest(me, { id: reverse.id, ...reverse.data() });
      return 'accepted';
    }
  } catch {
  }
  await setDoc(doc(db, 'friendRequests', `${me.uid}_${them.id}`), {
    fromUid: me.uid,
    toUid: them.id,
    from: publicBits(me),
    to: publicBits(them),
    createdAt: serverTimestamp(),
  });
  return 'sent';
}

export async function acceptFriendRequest(me, req) {
  const batch = writeBatch(db);
  batch.set(doc(db, 'users', me.uid, 'friends', req.fromUid), { since: serverTimestamp() });
  batch.set(doc(db, 'users', req.fromUid, 'friends', me.uid), { since: serverTimestamp() });
  batch.delete(doc(db, 'friendRequests', req.id));
  await batch.commit();
}

export async function cancelRequest(req) {
  await deleteDoc(doc(db, 'friendRequests', req.id));
}

export async function removeFriend(myUid, friendUid) {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'users', myUid, 'friends', friendUid));
  batch.delete(doc(db, 'users', friendUid, 'friends', myUid));
  await batch.commit();
}

export function listenRequests(uid, cb) {
  const inc = onSnapshot(query(collection(db, 'friendRequests'), where('toUid', '==', uid)), (s) =>
    cb((prev) => ({ ...prev, incoming: s.docs.map((d) => ({ id: d.id, ...d.data() })) }))
  );
  const out = onSnapshot(query(collection(db, 'friendRequests'), where('fromUid', '==', uid)), (s) =>
    cb((prev) => ({ ...prev, outgoing: s.docs.map((d) => ({ id: d.id, ...d.data() })) }))
  );
  return () => {
    inc();
    out();
  };
}

export function listenFriends(uid, cb) {
  return onSnapshot(collection(db, 'users', uid, 'friends'), async (snap) => {
    const ids = snap.docs.map((d) => d.id);
    const profiles = await Promise.all(
      ids.map(async (id) => {
        const p = await getDoc(doc(db, 'users', id));
        return p.exists() ? { id, ...p.data() } : null;
      })
    );
    cb(profiles.filter(Boolean));
  });
}

export async function sendSpark(me, friendUid, type) {
  await addDoc(collection(db, 'users', friendUid, 'sparks'), {
    fromUid: me.uid,
    from: publicBits(me),
    type,
    createdAt: serverTimestamp(),
  });
}

export function listenSparks(uid, cb) {
  return onSnapshot(query(collection(db, 'users', uid, 'sparks'), orderBy('createdAt', 'desc'), limit(20)), (s) =>
    cb(s.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
}

export async function clearSpark(uid, id) {
  await deleteDoc(doc(db, 'users', uid, 'sparks', id));
}

export async function getUserProfile(uid) {
  const d = await getDoc(doc(db, 'users', uid));
  return d.exists() ? { id: d.id, ...d.data() } : null;
}

export async function isFriend(myUid, otherUid) {
  const d = await getDoc(doc(db, 'users', myUid, 'friends', otherUid));
  return d.exists();
}
