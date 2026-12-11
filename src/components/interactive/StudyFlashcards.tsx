import { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';

interface FlashcardItem {
  id: string;
  topic: string;
  prompt: string;
  answer: string;
  keyTakeaway: string;
}

const STUDY_CARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    topic: 'Virology & Family',
    prompt: 'Which virus family and genus does Nipah virus (NiV) belong to?',
    answer: 'Paramyxoviridae family · Henipavirus genus (negative-sense single-stranded RNA virus).',
    keyTakeaway: 'Shares this genus with Hendra virus and uses G and F surface glycoproteins to enter host cells.',
  },
  {
    id: 'fc-2',
    topic: 'Natural Reservoir',
    prompt: 'What animal serves as the primary natural reservoir host for Nipah virus?',
    answer: 'Fruit bats (flying foxes) of the Pteropus genus across South and Southeast Asia.',
    keyTakeaway: 'Protecting bat roost habitats keeps bats away from human orchards and reduces spillover.',
  },
  {
    id: 'fc-3',
    topic: 'Food-Borne Spillover',
    prompt: 'How did seasonal outbreaks in Bangladesh commonly start?',
    answer: 'Drinking raw date palm sap contaminated at night by foraging Pteropus bats.',
    keyTakeaway: 'Bamboo sap-pot covers ("bana") and boiling sap before consumption prevent contamination.',
  },
  {
    id: 'fc-4',
    topic: '1998–1999 Discovery',
    prompt: 'Which animal acted as the intermediate amplifying host during the 1998 Malaysian outbreak?',
    answer: 'Domestic pigs farmed near bat-foraging orchards in Sungai Nipah, Perak.',
    keyTakeaway: 'Led to One Health livestock biosecurity rules separating pigpens from orchard canopies.',
  },
  {
    id: 'fc-5',
    topic: 'Incubation Window',
    prompt: 'What is the typical incubation period of Nipah virus according to WHO?',
    answer: 'Usually 4 to 14 days from exposure to symptom onset (occasionally reported longer).',
    keyTakeaway: 'Contact monitoring teams track close contacts across this full incubation window.',
  },
  {
    id: 'fc-6',
    topic: 'Clinical Severity',
    prompt: 'Why is severe Nipah virus infection closely monitored in hospitals?',
    answer: 'Early fever and respiratory illness can progress rapidly to acute encephalitis (brain inflammation).',
    keyTakeaway: 'Early clinical assessment, supportive ICU care, and barrier precautions are critical.',
  },
  {
    id: 'fc-7',
    topic: 'Laboratory Confirmation',
    prompt: 'Which two main laboratory methods confirm Nipah virus infection?',
    answer: 'RT-PCR (detects viral RNA early) and ELISA (detects antibodies later in recovery).',
    keyTakeaway: 'Live viral culture requires highest-level BSL-4 containment laboratories.',
  },
  {
    id: 'fc-8',
    topic: 'India Containment',
    prompt: 'How did Kerala health teams contain localized NiV clusters between 2018 and 2024?',
    answer: 'Rapid mobile ICMR-NIV diagnostics, strict contact tracing, and hospital infection control.',
    keyTakeaway: 'Calm community cooperation and non-stigmatizing contact tracing stop chains fast.',
  },
];

export function StudyFlashcards() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const card = STUDY_CARDS[index];
  const isMastered = masteredIds.includes(card.id);

  const goTo = (nextIdx: number) => {
    setIndex((nextIdx + STUDY_CARDS.length) % STUDY_CARDS.length);
    setFlipped(false);
  };

  const toggleMastered = () => {
    setMasteredIds((prev) =>
      prev.includes(card.id) ? prev.filter((id) => id !== card.id) : [...prev, card.id]
    );
  };

  return (
    <section className="shade-stage mb-10" aria-labelledby="flashcards-heading">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end dark:border-slate-800">
          <div>
            <p className="pt-accent-text inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold tracking-wide">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pre-Quiz Warmup Deck</span>
            </p>
            <h2 id="flashcards-heading" className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Interactive Revision Flashcards
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="pt-accent-text font-mono-tabular font-semibold">
              Mastered: {masteredIds.length} / {STUDY_CARDS.length}
            </span>
            {masteredIds.length > 0 && (
              <button
                type="button"
                onClick={() => setMasteredIds([])}
                className="inline-flex items-center gap-1 text-slate-500 hover:underline dark:text-slate-400"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Flip Card Surface */}
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          style={{
            backgroundColor: flipped ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
            borderColor: flipped ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
          }}
          className="mt-5 flex min-h-[180px] w-full flex-col justify-between rounded-2xl border p-6 text-left transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="pt-accent-text font-mono-tabular text-xs font-semibold">
              Card {index + 1} of {STUDY_CARDS.length} · {card.topic}
            </span>
            <span className="font-mono-tabular text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {flipped ? 'Answer Shown (Tap to Flip Back)' : 'Tap Card to Reveal Answer'}
            </span>
          </div>

          <div className="my-4">
            {!flipped ? (
              <p className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                {card.prompt}
              </p>
            ) : (
              <div>
                <p className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  {card.answer}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  <strong className="pt-accent-text">Key Takeaway: </strong>
                  {card.keyTakeaway}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>WHO / CDC / NCDC Verified Concept</span>
            {isMastered && (
              <span className="pt-accent-text inline-flex items-center gap-1 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Marked Mastered</span>
              </span>
            )}
          </div>
        </button>

        {/* Card Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold text-slate-800 hover:opacity-85 dark:text-slate-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold text-slate-800 hover:opacity-85 dark:text-slate-100"
            >
              <span>Next Card</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleMastered}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isMastered ? 'pt-btn-primary' : 'pt-btn-outline'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isMastered ? 'Mastered' : 'Mark as Mastered'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
