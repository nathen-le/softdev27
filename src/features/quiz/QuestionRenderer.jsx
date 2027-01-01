import MultipleChoice from './MultipleChoice.jsx';
import MultipleSelect from './MultipleSelect.jsx';
import TrueFalse from './TrueFalse.jsx';
import NumericalQuestion from './NumericalQuestion.jsx';

const renderers = {
  'multiple-choice': MultipleChoice,
  'multiple-select': MultipleSelect,
  'true-false': TrueFalse,
  numerical: NumericalQuestion,
};

const typeLabels = {
  'multiple-choice': 'Multiple choice',
  'multiple-select': 'Multiple select',
  'true-false': 'True or false',
  numerical: 'Numerical response',
};

export default function QuestionRenderer({ question, ...rest }) {
  const R = renderers[question.type];
  return (
    <div className="q">
      <p className="mono small q-type">{typeLabels[question.type]}</p>
      <h3 className="q-text">{question.question}</h3>
      {R ? <R question={question} {...rest} /> : <p>Unsupported question type.</p>}
    </div>
  );
}
