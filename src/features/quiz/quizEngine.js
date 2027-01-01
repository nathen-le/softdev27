export function isAnswered(question, response) {
  if (response === undefined || response === null) return false;
  if (question.type === 'multiple-select') return Array.isArray(response) && response.length > 0;
  if (question.type === 'numerical') return String(response).trim() !== '' && !Number.isNaN(Number(response));
  return true;
}

export function isCorrect(question, response) {
  switch (question.type) {
    case 'multiple-choice':
      return question.correctAnswers.includes(response);
    case 'multiple-select': {
      const want = [...question.correctAnswers].sort().join(',');
      const got = [...(response || [])].sort().join(',');
      return want === got;
    }
    case 'true-false':
      return response === question.answer;
    case 'numerical': {
      const n = Number(String(response).replace(/,/g, ''));
      return !Number.isNaN(n) && Math.abs(n - question.answer) <= (question.tolerance ?? 0);
    }
    default:
      return false;
  }
}

export function correctAnswerText(question) {
  switch (question.type) {
    case 'multiple-choice':
    case 'multiple-select':
      return question.options.filter((o) => question.correctAnswers.includes(o.id)).map((o) => o.text).join(', ');
    case 'true-false':
      return question.answer ? 'True' : 'False';
    case 'numerical':
      return `${question.answer}${question.unit ? ` ${question.unit}` : ''}`;
    default:
      return '';
  }
}

export function responseText(question, response) {
  if (!isAnswered(question, response)) return '—';
  switch (question.type) {
    case 'multiple-choice':
      return question.options.find((o) => o.id === response)?.text ?? '—';
    case 'multiple-select':
      return question.options.filter((o) => response.includes(o.id)).map((o) => o.text).join(', ');
    case 'true-false':
      return response ? 'True' : 'False';
    case 'numerical':
      return `${response}${question.unit ? ` ${question.unit}` : ''}`;
    default:
      return String(response);
  }
}

export function scoreQuiz(questions, responses) {
  const wrong = [];
  let score = 0;
  questions.forEach((q) => {
    if (isCorrect(q, responses[q.id])) score += 1;
    else wrong.push(q);
  });
  const total = questions.length;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const topics = [...new Set(wrong.map((q) => q.topic).filter(Boolean))];
  return { score, total, pct, wrongIds: wrong.map((q) => q.id), topics };
}

export function resultLabel(pct) {
  if (pct === 100) return { label: 'Perfect understanding', tone: 'perfect' };
  if (pct >= 80) return { label: 'Lesson mastered', tone: 'great' };
  if (pct >= 60) return { label: 'More practice recommended', tone: 'ok' };
  return { label: 'Review the lesson and retry', tone: 'retry' };
}

export function shuffleOptions(question) {
  if (!question.options) return question;
  const opts = [...question.options];
  for (let i = opts.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return { ...question, options: opts };
}
