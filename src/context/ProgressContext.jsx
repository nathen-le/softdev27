import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db, firebaseReady } from '../lib/firebase.js';
import { load, save, todayKey } from '../lib/storage.js';
import { badges } from '../data/badges.js';
import { exhibits } from '../data/museum.js';
import { lessonOrder } from '../data/curriculum.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from '../components/Toasts.jsx';

const KEY = 'circuitcraft-progress-v1';
const ProgressContext = createContext(null);

export const emptyProgress = () => ({
  lessons: {},
  badges: {},
  museumVisited: [],
  mysteries: {},
  builds: [],
  flags: {},
  streak: { last: null, count: 0, best: 0 },
});

export function computeXP(p) {
  let xp = 0;
  for (const l of Object.values(p.lessons || {})) {
    if (l.experiment) xp += 50;
    if (l.vocab) xp += 20;
    if (l.quizBest) xp += Math.round(l.quizBest.pct);
    if (l.completedAt) xp += 100;
  }
  xp += Object.keys(p.badges || {}).length * 25;
  xp += Object.values(p.mysteries || {}).filter((m) => m.solved).length * 40;
  xp += (p.museumVisited || []).length * 5;
  return xp;
}

export function levelFor(xp) {
  let level = 1;
  let need = 150;
  let floor = 0;
  while (xp >= floor + need) {
    floor += need;
    level += 1;
    need += 50;
  }
  const titles = ['Curious Tinkerer', 'Spark Apprentice', 'Circuit Builder', 'Logic Wrangler', 'Hardware Hacker', 'Systems Engineer', 'Chief Engineer', 'Legendary Maker'];
  return { level, title: titles[Math.min(level - 1, titles.length - 1)], into: xp - floor, need };
}

export function lessonsCompleted(p) {
  return lessonOrder.filter((id) => p.lessons?.[id]?.completedAt).length;
}

export function mergeProgress(a = {}, b = {}) {
  const out = emptyProgress();
  const ids = new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})]);
  for (const id of ids) {
    const x = a.lessons?.[id] || {};
    const y = b.lessons?.[id] || {};
    const best = [x.quizBest, y.quizBest].filter(Boolean).sort((m, n) => n.pct - m.pct)[0];
    const latest = [x.quizLatest, y.quizLatest].filter(Boolean).sort((m, n) => (n.at || 0) - (m.at || 0))[0];
    const completed = [x.completedAt, y.completedAt].filter(Boolean).sort((m, n) => m - n)[0];
    out.lessons[id] = {
      experiment: Boolean(x.experiment || y.experiment),
      vocab: Boolean(x.vocab || y.vocab),
      ...(best ? { quizBest: best } : {}),
      ...(latest ? { quizLatest: latest } : {}),
      ...(completed ? { completedAt: completed } : {}),
    };
  }
  out.badges = { ...(b.badges || {}), ...(a.badges || {}) };
  out.museumVisited = [...new Set([...(a.museumVisited || []), ...(b.museumVisited || [])])];
  out.mysteries = { ...(b.mysteries || {}) };
  for (const [k, v] of Object.entries(a.mysteries || {})) {
    const o = out.mysteries[k];
    out.mysteries[k] = o ? { ...o, solved: o.solved || v.solved, attempts: Math.max(o.attempts || 0, v.attempts || 0) } : v;
  }
  const builds = new Map();
  [...(b.builds || []), ...(a.builds || [])].forEach((bl) => builds.set(bl.id, bl));
  out.builds = [...builds.values()].sort((m, n) => (n.at || 0) - (m.at || 0)).slice(0, 24);
  out.flags = { ...(b.flags || {}), ...(a.flags || {}) };
  const sa = a.streak || {};
  const sb = b.streak || {};
  const newer = (sa.last || '') >= (sb.last || '') ? sa : sb;
  out.streak = { last: newer.last || null, count: newer.count || 0, best: Math.max(sa.best || 0, sb.best || 0) };
  return out;
}

function bumpStreak(streak) {
  const today = todayKey();
  if (streak.last === today) return streak;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const count = streak.last === todayKey(y) ? (streak.count || 0) + 1 : 1;
  return { last: today, count, best: Math.max(streak.best || 0, count) };
}

export function ProgressProvider({ children }) {
  const { user, profile } = useAuth();
  const toast = useToast();
  const [progress, setProgress] = useState(() => ({ ...emptyProgress(), ...load(KEY, {}) }));
  const mergedFor = useRef(null);
  const saveTimer = useRef(null);
  const lastUid = useRef(null);
  const toasted = useRef(new Set());

  useEffect(() => save(KEY, progress), [progress]);

  useEffect(() => {
    if (!user || !profile) return;
    if (mergedFor.current === user.uid) return;
    mergedFor.current = user.uid;
    lastUid.current = user.uid;
    setProgress((local) => mergeProgress(local, profile.progress || {}));
  }, [user, profile]);

  useEffect(() => {
    if (!user && lastUid.current) {
      lastUid.current = null;
      mergedFor.current = null;
      setProgress(emptyProgress());
    }
  }, [user]);

  useEffect(() => {
    if (!firebaseReady || !user || !profile || mergedFor.current !== user.uid) return undefined;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      updateDoc(doc(db, 'users', user.uid), {
        progress,
        xp: computeXP(progress),
        badges: Object.keys(progress.badges || {}),
        lessonsCompleted: lessonsCompleted(progress),
        streak: progress.streak?.count || 0,
        updatedAt: serverTimestamp(),
      }).catch((e) => console.warn('Cloud save failed', e));
    }, 1200);
    return () => clearTimeout(saveTimer.current);
  }, [progress, user, profile]);

  const update = useCallback(
    (fn, { activity = true } = {}) => {
      setProgress((prev) => {
        let next = fn(structuredClone(prev));
        if (activity) next.streak = bumpStreak(next.streak || {});
        for (const [id, l] of Object.entries(next.lessons)) {
          if (!l.completedAt && l.experiment && l.quizBest && l.quizBest.pct >= 60) {
            next.lessons[id] = { ...l, completedAt: Date.now() };
          }
        }
        const fresh = [];
        for (const b of badges) {
          if (!next.badges[b.id] && b.check(next, { museumCount: exhibits.length })) {
            next.badges[b.id] = Date.now();
            fresh.push(b);
          }
        }
        if (fresh.length) {
          setTimeout(() => {
            fresh.forEach((b) => {
              if (toasted.current.has(b.id)) return;
              toasted.current.add(b.id);
              toast({ badge: b, kicker: 'NEW STICKER UNLOCKED', title: b.name, body: b.desc, duration: 5500 });
            });
          }, 0);
        }
        return next;
      });
    },
    [toast]
  );

  const api = useMemo(() => {
    const lesson = (p, id) => (p.lessons[id] = p.lessons[id] || {});
    return {
      progress,
      xp: computeXP(progress),
      markExperiment: (id) =>
        update((p) => {
          lesson(p, id).experiment = true;
          return p;
        }),
      markVocab: (id) =>
        update((p) => {
          lesson(p, id).vocab = true;
          return p;
        }),
      recordQuiz: (id, result) =>
        update((p) => {
          const l = lesson(p, id);
          const entry = { ...result, at: Date.now() };
          l.quizLatest = entry;
          if (!l.quizBest || entry.pct >= l.quizBest.pct) l.quizBest = entry;
          return p;
        }),
      visitExhibit: (exId) =>
        update(
          (p) => {
            if (!p.museumVisited.includes(exId)) p.museumVisited.push(exId);
            return p;
          },
          { activity: false }
        ),
      recordMystery: (dateKey, caseId, solved) =>
        update((p) => {
          const m = p.mysteries[dateKey] || { caseId, attempts: 0, solved: false };
          p.mysteries[dateKey] = { ...m, caseId, attempts: (m.attempts || 0) + 1, solved: m.solved || solved };
          return p;
        }),
      addBuild: (build) =>
        update((p) => {
          p.builds = [{ ...build, id: build.id || Math.random().toString(36).slice(2), at: Date.now() }, ...(p.builds || [])].slice(0, 24);
          return p;
        }),
      setFlag: (name) =>
        update((p) => {
          p.flags = { ...(p.flags || {}), [name]: true };
          return p;
        }),
      resetAll: () => setProgress(emptyProgress()),
    };
  }, [progress, update]);

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  return useContext(ProgressContext);
}
