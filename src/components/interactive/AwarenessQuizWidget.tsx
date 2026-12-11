import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/faqAndQuizData';

export function AwarenessQuizWidget() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnsweredCurrent = selectedOption !== null;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setCompleted(false);
  };

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  if (completed) {
    const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="shade-stage">
        <div className="portal-card rounded-2xl p-6 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Assessment Complete
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Your Score: <span className="pt-accent-text font-mono-tabular">{score} / {QUIZ_QUESTIONS.length}</span> ({percentage}%)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {score >= 12
                ? 'Excellent public-health understanding. You have a strong grasp of Nipah virus biology, transmission pathways, prevention habits, and official guidance.'
                : score >= 8
                  ? 'Good foundation. Review the explanations below or revisit the Prevention and Diagnosis sections to strengthen any missed concepts.'
                  : 'Thank you for participating! Exploring the Introduction, Transmission, and Prevention pages will help reinforce these essential public-health concepts.'}
            </p>

            <button
              type="button"
              onClick={handleRestart}
              className="pt-btn-primary mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restart 15-Question Quiz</span>
            </button>
          </div>

          <div className="mt-10 space-y-4 border-t border-slate-200 pt-8 dark:border-slate-800">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Question-by-Question Review
            </h3>
            {QUIZ_QUESTIONS.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    isCorrect
                      ? 'border-teal-200 bg-teal-50/50 dark:border-teal-500/30 dark:bg-teal-950/30'
                      : 'border-red-200 bg-red-50/50 dark:border-red-500/30 dark:bg-red-950/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <div className="text-sm">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {q.id}. {q.question}
                      </p>
                      <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">
                        Correct Answer: <span className="font-semibold">{q.options[q.correctIndex]}</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {q.explanation} ({q.source})
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
            Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restart Quiz</span>
          </button>
        </div>

        {/* Progress bar */}
        <div
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--pt-subcard-bg)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
              backgroundColor: 'var(--pt-accent-strong)',
            }}
          />
        </div>

        <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
          {currentQuestion.question}
        </h3>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;

            let cardClass = 'text-slate-800 hover:opacity-90 dark:text-slate-100';
            let cardStyle: { backgroundColor?: string; borderColor?: string } | undefined = {
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            };
            if (hasAnsweredCurrent) {
              cardStyle = undefined;
              if (isCorrect) {
                cardClass =
                  'border-teal-600 bg-teal-50 text-teal-950 font-semibold dark:border-teal-400/60 dark:bg-teal-950/50 dark:text-teal-200';
              } else if (isSelected && !isCorrect) {
                cardClass =
                  'border-red-500 bg-red-50 text-red-950 dark:border-red-400/60 dark:bg-red-950/45 dark:text-red-200';
              } else {
                cardClass =
                  'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                style={cardStyle}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${cardClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-semibold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>
                {hasAnsweredCurrent && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                )}
                {hasAnsweredCurrent && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnsweredCurrent && (
          <div className="portal-subcard mt-6 rounded-xl p-5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {selectedOption === currentQuestion.correctIndex ? 'Correct!' : 'Not quite right.'}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {currentQuestion.explanation}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Reference: {currentQuestion.source}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>
                  {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'View Final Score'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
