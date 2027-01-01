import { todayKey } from '../lib/storage.js';
import { quizzes } from './quizzes.js';

export function buildDemoStudent() {
  const day = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return todayKey(d);
  };
  const now = Date.now();
  const lessonsDone = { '1.1': [60, 100], '1.2': [80, 100], '1.3': [40, 80], '2.1': [80, 100], '2.2': [60, 100], '2.3': [80, 80] };
  const lessons = {};
  Object.entries(lessonsDone).forEach(([id, [first, best]], i) => {
    const at = now - (8 - i) * 86400000;
    lessons[id] = { experiment: true, vocab: true, quizFirst: { score: first / 20, total: 5, pct: first, at }, quizLatest: { score: best / 20, total: 5, pct: best, at: at + 3600000 }, quizBest: { score: best / 20, total: 5, pct: best, at: at + 3600000 }, completedAt: at + 3600000 };
  });
  lessons['3.1'] = { vocab: true };
  const days = [9, 8, 6, 5, 4, 3, 2, 1, 0].map(day).sort();
  const mistakes = {};
  [quizzes['1.3'][2], quizzes['2.3'][2]].forEach((q, i) => (mistakes[q.id] = { lessonId: ['1.3', '2.3'][i], at: now }));
  const cards = {};
  [['1.1:Electron', 4], ['1.1:Conductor', 3], ['1.2:Voltage', 2], ['1.3:Ohm\'s law', 1], ['2.2:LED', 3]].forEach(([k, box]) => (cards[k] = { box, due: day(-1), at: now }));
  return {
    lessons,
    days,
    streak: { last: day(0), count: 6, best: 6 },
    museumVisited: ['battery', 'resistor', 'led', 'transistor', 'cpu', 'ram'],
    mysteries: { [day(2)]: { caseId: 'stubborn-led', attempts: 1, solved: true }, [day(1)]: { caseId: 'hot-wire', attempts: 2, solved: true }, [day(0)]: { caseId: 'dark-desk-lamp', attempts: 1, solved: true } },
    builds: [{ id: 'demo-build', name: 'Neon Nightmare', caseColor: '#111111', rgb: '#F500A5', theme: 'vapor', at: now - 2 * 86400000 }],
    flags: { playground: true, soundLab: true },
    cards,
    mistakes,
    practice: { [day(1)]: 8, [day(0)]: 6 },
    last: { kind: 'lesson', id: '3.1', href: '/lesson/3.1', label: 'Lesson 3.1 · Open and closed circuits', at: now - 3600000 },
  };
}
