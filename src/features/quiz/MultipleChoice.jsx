export default function MultipleChoice({ question, value, onChange, locked }) {
  return (
    <div className="q-options" role="radiogroup" aria-label="Answer choices">
      {question.options.map((o, i) => {
        const correct = locked && question.correctAnswers.includes(o.id);
        const chosenWrong = locked && value === o.id && !correct;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            disabled={locked}
            className={`q-option ${value === o.id ? 'chosen' : ''} ${correct ? 'correct' : ''} ${chosenWrong ? 'wrong' : ''}`}
            onClick={() => onChange(o.id)}
          >
            <span className="q-key mono">{'ABCDEFG'[i]}</span>
            <span>{o.text}</span>
          </button>
        );
      })}
    </div>
  );
}
