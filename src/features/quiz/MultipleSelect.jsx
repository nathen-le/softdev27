export default function MultipleSelect({ question, value = [], onChange, locked }) {
  const toggle = (id) => onChange((cur = []) => (cur.includes(id) ? cur.filter((v) => v !== id) : [...cur, id]));
  return (
    <div className="q-options" role="group" aria-label="Select all that apply">
      <p className="mono small muted">SELECT ALL THAT APPLY</p>
      {question.options.map((o) => {
        const on = value.includes(o.id);
        const correct = locked && question.correctAnswers.includes(o.id);
        const chosenWrong = locked && on && !correct;
        const missed = locked && !on && correct;
        return (
          <button
            key={o.id}
            type="button"
            role="checkbox"
            aria-checked={on}
            disabled={locked}
            className={`q-option ${on ? 'chosen' : ''} ${correct && on ? 'correct' : ''} ${chosenWrong ? 'wrong' : ''} ${missed ? 'missed' : ''}`}
            onClick={() => toggle(o.id)}
          >
            <span className="q-check">{on ? '✓' : ''}</span>
            <span>{o.text}</span>
            {missed && <span className="mono small q-missed">missed</span>}
          </button>
        );
      })}
    </div>
  );
}
