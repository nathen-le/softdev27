export default function NumericalQuestion({ question, value = '', onChange, locked, onSubmit }) {
  return (
    <div className="q-num">
      <label className="sr-only" htmlFor={`num-${question.id}`}>Your answer</label>
      <input
        id={`num-${question.id}`}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder="Type a number"
        value={value}
        disabled={locked}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9.\-,]/g, ''))}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
      />
      {question.unit && <span className="q-unit mono">{question.unit}</span>}
    </div>
  );
}
