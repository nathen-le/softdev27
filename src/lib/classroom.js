import { collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';
import { db } from './firebase.js';

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeCode = () => Array.from({ length: 6 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join('');

export async function createClass(profile, name) {
  let code = makeCode();
  for (let i = 0; i < 5; i += 1) {
    const exists = await getDoc(doc(db, 'classes', code));
    if (!exists.exists()) break;
    code = makeCode();
  }
  await setDoc(doc(db, 'classes', code), {
    code,
    name: name.trim().slice(0, 40) || 'My class',
    teacherUid: profile.uid,
    teacherName: profile.displayName || profile.username,
    assigned: null,
    createdAt: serverTimestamp(),
  });
  return code;
}

export function listenMyClasses(uid, cb) {
  return onSnapshot(query(collection(db, 'classes'), where('teacherUid', '==', uid)), (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export function listenClass(code, cb) {
  return onSnapshot(doc(db, 'classes', code), (d) => cb(d.exists() ? { id: d.id, ...d.data() } : null));
}

export function listenStudents(code, cb) {
  return onSnapshot(collection(db, 'classes', code, 'members'), async (snap) => {
    const rows = await Promise.all(
      snap.docs.map(async (m) => {
        const u = await getDoc(doc(db, 'users', m.id));
        return u.exists() ? { id: m.id, ...u.data() } : null;
      })
    );
    cb(rows.filter(Boolean));
  });
}

export async function getClass(code) {
  const d = await getDoc(doc(db, 'classes', code.trim().toUpperCase()));
  return d.exists() ? { id: d.id, ...d.data() } : null;
}

export async function joinClass(profile, rawCode) {
  const code = rawCode.trim().toUpperCase();
  const cls = await getClass(code);
  if (!cls) throw new Error('No class found with that code. Check it with your teacher.');
  if (profile.classCode && profile.classCode !== code) {
    await deleteDoc(doc(db, 'classes', profile.classCode, 'members', profile.uid)).catch(() => {});
  }
  await setDoc(doc(db, 'classes', code, 'members', profile.uid), { uid: profile.uid, username: profile.username, joinedAt: serverTimestamp() });
  await updateDoc(doc(db, 'users', profile.uid), { classCode: code });
  return cls;
}

export async function leaveClass(profile) {
  if (!profile.classCode) return;
  await deleteDoc(doc(db, 'classes', profile.classCode, 'members', profile.uid)).catch(() => {});
  await updateDoc(doc(db, 'users', profile.uid), { classCode: null });
}

export async function removeStudent(code, uid) {
  await deleteDoc(doc(db, 'classes', code, 'members', uid));
}

export async function setAssignment(code, lessonId) {
  await updateDoc(doc(db, 'classes', code), { assigned: lessonId || null });
}

export async function deleteClass(code) {
  const members = await getDocs(collection(db, 'classes', code, 'members'));
  await Promise.all(members.docs.map((m) => deleteDoc(m.ref)));
  await deleteDoc(doc(db, 'classes', code));
}
