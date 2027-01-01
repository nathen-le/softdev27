export default function TrueFalse({ question, value, onChange, locked }) {
  return (
    <div className="q-tf" role="radiogroup" aria-label="True or false">
      {[true, false].map((v) => {
        const correct = locked && question.answer === v;
        const chosenWrong = locked && value === v && !correct;
        return (
          <button
            key={String(v)}
            type="button"
            role="radio"
            aria-checked={value === v}
            disabled={locked}
            className={`q-tf-btn ${value === v ? 'chosen' : ''} ${correct ? 'correct' : ''} ${chosenWrong ? 'wrong' : ''}`}
            onClick={() => onChange(v)}
          >
            {v ? 'TRUE' : 'FALSE'}
          </button>
        );
      })}
    </div>
  );
}
