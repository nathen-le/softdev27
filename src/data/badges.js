import { units } from './curriculum.js';

const done = (p, id) => Boolean(p.lessons?.[id]?.completedAt);
const unitDone = (p, unitId) => {
  const u = units.find((x) => x.id === unitId);
  return u && u.lessons.length > 0 && u.lessons.every((l) => done(p, l));
};
const completedCount = (p) => Object.values(p.lessons || {}).filter((l) => l.completedAt).length;
const perfectCount = (p) => Object.values(p.lessons || {}).filter((l) => l.quizBest && l.quizBest.pct === 100).length;
const mysteriesSolved = (p) => Object.values(p.mysteries || {}).filter((m) => m.solved).length;

export const badges = [
  { id: 'first-spark', name: 'First Spark', desc: 'Complete your first lesson.', color: '#C6FF3D', shape: 'burst', icon: 'bolt', check: (p) => completedCount(p) >= 1 },
  { id: 'unit-1', name: 'Spark Certified', desc: 'Finish Issue 01: Electricity Fundamentals.', color: '#344AC4', shape: 'circle', icon: 'atom', check: (p) => unitDone(p, 1) },
  { id: 'unit-2', name: 'Parts Pro', desc: 'Finish Issue 02: Circuit Components.', color: '#E74132', shape: 'hex', icon: 'led', check: (p) => unitDone(p, 2) },
  { id: 'unit-3', name: 'Loop Master', desc: 'Finish Issue 03: Circuit Design.', color: '#F500A5', shape: 'circle', icon: 'loop', check: (p) => unitDone(p, 3) },
  { id: 'unit-4', name: 'Bit Wrangler', desc: 'Finish Issue 04: Digital Electronics.', color: '#111111', shape: 'square', icon: 'binary', check: (p) => unitDone(p, 4) },
  { id: 'unit-5', name: 'Hardware Insider', desc: 'Finish Issue 05: Computer Hardware.', color: '#344AC4', shape: 'hex', icon: 'chip', check: (p) => unitDone(p, 5) },
  { id: 'unit-6', name: 'Chief Engineer', desc: 'Finish Issue 06: Engineering Challenges.', color: '#E74132', shape: 'star', icon: 'rocket', check: (p) => unitDone(p, 6) },
  { id: 'ohm-sweet-ohm', name: 'Ohm Sweet Ohm', desc: "Hit two target currents with Ohm's law.", color: '#F500A5', shape: 'circle', icon: 'omega', check: (p) => Boolean(p.lessons?.['1.3']?.experiment) },
  { id: 'dont-fry', name: "Didn't Fry It", desc: 'Keep an LED in the safe zone.', color: '#C6FF3D', shape: 'hex', icon: 'led', check: (p) => Boolean(p.lessons?.['2.2']?.experiment) },
  { id: 'bit-flipper', name: 'Bit Flipper', desc: 'Win the binary conversion game.', color: '#C6FF3D', shape: 'square', icon: 'binary', check: (p) => Boolean(p.lessons?.['4.1']?.experiment) },
  { id: 'first-boot', name: 'First Boot', desc: 'Assemble and power on a virtual PC.', color: '#344AC4', shape: 'star', icon: 'tower', check: (p) => (p.builds || []).length > 0 || Boolean(p.lessons?.['6.1']?.experiment) },
  { id: 'perfect-score', name: 'Perfect Score', desc: 'Score 100% on any Brain.exe quiz.', color: '#F500A5', shape: 'star', icon: 'brain', check: (p) => perfectCount(p) >= 1 },
  { id: 'overclocked', name: 'Overclocked', desc: 'Score 100% on five quizzes.', color: '#E74132', shape: 'burst', icon: 'brain', check: (p) => perfectCount(p) >= 5 },
  { id: 'halfway', name: 'Halfway There', desc: 'Complete 10 lessons.', color: '#F0EDE4', shape: 'circle', icon: 'flag', check: (p) => completedCount(p) >= 10 },
  { id: 'detective', name: 'Detective', desc: 'Solve a daily Case File.', color: '#111111', shape: 'circle', icon: 'magnifier', check: (p) => mysteriesSolved(p) >= 1 },
  { id: 'case-closer', name: 'Case Closer', desc: 'Solve five Case Files.', color: '#E74132', shape: 'hex', icon: 'magnifier', check: (p) => mysteriesSolved(p) >= 5 },
  { id: 'streak-3', name: 'On a Roll', desc: 'Learn 3 days in a row.', color: '#E74132', shape: 'burst', icon: 'flame', check: (p) => (p.streak?.best || 0) >= 3 },
  { id: 'tinkerer', name: 'Tinkerer', desc: 'Light a bulb in the Circuit Playground.', color: '#C6FF3D', shape: 'circle', icon: 'bulb', check: (p) => Boolean(p.flags?.playground) },
  { id: 'logic-lord', name: 'Gate Crasher', desc: 'Solve a Logic Lab puzzle.', color: '#344AC4', shape: 'square', icon: 'gate', check: (p) => Boolean(p.flags?.logicLab) },
  { id: 'maestro', name: 'Maestro', desc: 'Play a tune in the Sound Lab.', color: '#F500A5', shape: 'burst', icon: 'wave', check: (p) => Boolean(p.flags?.soundLab) },
  { id: 'curator', name: 'Curator', desc: 'Visit every exhibit in the Component Museum.', color: '#F0EDE4', shape: 'hex', icon: 'museum', check: (p, ctx) => (p.museumVisited || []).length >= (ctx?.museumCount || 16) },
  { id: 'practice-25', name: 'Practice Makes Perfect', desc: 'Complete 25 practice reviews.', color: '#C6FF3D', shape: 'star', icon: 'brain', check: (p) => Object.values(p.practice || {}).reduce((a, b) => a + b, 0) >= 25 },
  { id: 'class-act', name: 'Class Act', desc: 'Join a teacher’s class.', color: '#FFD23F', shape: 'square', icon: 'people', check: (p) => Boolean(p.flags?.classJoined) },
  { id: 'social-circuit', name: 'Social Circuit', desc: 'Add your first friend.', color: '#344AC4', shape: 'burst', icon: 'people', check: (p) => Boolean(p.flags?.friend) },
];

export function getBadge(id) {
  return badges.find((b) => b.id === id);
}
