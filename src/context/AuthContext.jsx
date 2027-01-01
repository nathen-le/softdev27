import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as fbSignOut,
} from 'firebase/auth';
import { doc, onSnapshot, runTransaction, serverTimestamp, updateDoc } from 'firebase/firestore';
import { auth, db, firebaseReady, googleProvider } from '../lib/firebase.js';

const AuthContext = createContext(null);

export function friendlyAuthError(err) {
  const code = err?.code || '';
  const map = {
    'auth/invalid-email': 'That email address doesn’t look right.',
    'auth/missing-password': 'Please type a password.',
    'auth/weak-password': 'Passwords need at least 6 characters.',
    'auth/email-already-in-use': 'That email already has an account — try logging in instead.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/wrong-password': 'Email or password is incorrect.',
    'auth/user-not-found': 'No account with that email yet — sign up instead.',
    'auth/popup-closed-by-user': 'The Google window was closed before finishing.',
    'auth/cancelled-popup-request': 'The Google window was closed before finishing.',
    'auth/popup-blocked': 'Your browser blocked the Google pop-up. Allow pop-ups and try again.',
    'auth/unauthorized-domain': 'This website’s domain isn’t authorized in Firebase yet (see README section 7, step 7).',
    'auth/operation-not-allowed': 'This sign-in method isn’t enabled in Firebase yet (see README section 7, step 4).',
    'auth/too-many-requests': 'Too many attempts. Take a short break and try again.',
    'auth/network-request-failed': 'Network problem — check your internet connection.',
    'permission-denied': 'Firestore refused the request. Did you publish the security rules? (README section 7, step 6)',
  };
  return map[code] || err?.message || 'Something went wrong.';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(firebaseReady);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    if (!firebaseReady) return undefined;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
      if (!u) setProfile(null);
    });
  }, []);

  useEffect(() => {
    if (!firebaseReady || !user) return undefined;
    setProfileLoading(true);
    return onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        setProfile(snap.exists() ? { id: snap.id, ...snap.data() } : null);
        setProfileLoading(false);
      },
      () => setProfileLoading(false)
    );
  }, [user]);

  const value = useMemo(() => {
    async function signInGoogle() {
      return signInWithPopup(auth, googleProvider);
    }
    async function signInEmail(email, password) {
      return signInWithEmailAndPassword(auth, email, password);
    }
    async function signUpEmail(email, password) {
      return createUserWithEmailAndPassword(auth, email, password);
    }
    async function resetPassword(email) {
      return sendPasswordResetEmail(auth, email);
    }
    async function signOut() {
      return fbSignOut(auth);
    }

    async function createProfile({ username, displayName, avatar, color, bio, progress }) {
      const clean = username.trim();
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(clean)) {
        throw new Error('Usernames are 3–20 letters, numbers or underscores.');
      }
      const lower = clean.toLowerCase();
      const nameRef = doc(db, 'usernames', lower);
      const userRef = doc(db, 'users', user.uid);
      await runTransaction(db, async (tx) => {
        const taken = await tx.get(nameRef);
        if (taken.exists() && taken.data().uid !== user.uid) {
          throw new Error('That username is taken — try another one.');
        }
        tx.set(nameRef, { uid: user.uid });
        tx.set(userRef, {
          uid: user.uid,
          username: clean,
          usernameLower: lower,
          displayName: (displayName || clean).slice(0, 30),
          avatar: avatar || 'volt',
          color: color || '#C6FF3D',
          bio: (bio || '').slice(0, 120),
          friendCode: makeFriendCode(),
          xp: 0,
          badges: [],
          lessonsCompleted: 0,
          progress: progress || {},
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
    }

    async function updateProfileFields(fields) {
      if (!user) return;
      await updateDoc(doc(db, 'users', user.uid), { ...fields, updatedAt: serverTimestamp() });
    }

    return {
      firebaseReady,
      user,
      profile,
      loading: authLoading || (user && profileLoading),
      needsOnboarding: Boolean(user && !profileLoading && !profile),
      signInGoogle,
      signInEmail,
      signUpEmail,
      resetPassword,
      signOut,
      createProfile,
      updateProfileFields,
    };
  }, [user, profile, authLoading, profileLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function makeFriendCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i += 1) s += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `CC-${s}`;
}

export function useAuth() {
  return useContext(AuthContext);
}
