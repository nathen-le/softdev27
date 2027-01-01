import { correctAnswerText } from './quizEngine.js';

export default function QuizFeedback({ question, correct }) {
  return (
    <div className={`q-feedback ${correct ? 'good' : 'bad'}`} role="status">
      <strong>{correct ? '✓ Correct!' : '✗ Not quite.'}</strong>
      {!correct && (
        <p className="small">
          Answer: <strong>{correctAnswerText(question)}</strong>
        </p>
      )}
      <p>{question.explanation}</p>
    </div>
  );
}
