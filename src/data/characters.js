export const characters = [
  { id: 'volt', name: 'Volt', role: 'Chief Spark Officer', color: '#C6FF3D', quote: 'I bring the push. Every circuit starts with me.', fact: 'Favorite snack: 9 V batteries (do not try this).' },
  { id: 'ohmie', name: 'Ohmie', role: 'Head of Slowing Things Down', color: '#E74132', quote: 'Too much current? Not on my watch.', fact: 'Has four colored stripes and is very proud of them.' },
  { id: 'lumi', name: 'Lumi', role: 'Director of Glowing', color: '#F500A5', quote: 'Connect me the right way round and I’ll light up your life.', fact: 'Only works one direction. Calls it “having standards”.' },
  { id: 'chip', name: 'Chip', role: 'Lead Thinker', color: '#344AC4', quote: 'Billions of instructions a second. Ask me anything.', fact: 'Secretly made of tens of billions of tiny switches.' },
  { id: 'bitsy', name: 'Bitsy', role: 'Counting Intern', color: '#111111', quote: '1, 10, 11, 100… I’m getting there!', fact: 'Can only count to 1. Then starts a new column.' },
  { id: 'whirl', name: 'Whirl', role: 'Head of Cool', color: '#7FD8FF', quote: 'Keep calm and keep the airflow moving.', fact: 'Spins up to 2,000 times a minute when gaming gets intense.' },
  { id: 'cappy', name: 'Cappy', role: 'Energy Stasher', color: '#FFB020', quote: 'I save a little charge for later. Just in case.', fact: 'Can release all of its energy in a flash.' },
  { id: 'rammy', name: 'Rammy', role: 'Keeper of Short-Term Memory', color: '#2BB673', quote: 'Wait, what were we doing? …Oh right, the power went off.', fact: 'Forgets everything when unplugged. Every. Single. Time.' },
];

export function getCharacter(id) {
  return characters.find((c) => c.id === id) || characters[0];
}
