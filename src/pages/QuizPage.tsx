import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { AwarenessQuizWidget } from '../components/interactive/AwarenessQuizWidget';
import { StudyFlashcards } from '../components/interactive/StudyFlashcards';

export function QuizPage() {
  return (
    <PageShell
      pageTitle="Awareness Quiz"
      metaDescription="Test your knowledge with our 15-question multiple-choice Nipah Virus Awareness Quiz featuring instant scoring and scientific explanations."
      breadcrumbLabel="Awareness Quiz"
      kicker="Interactive Learning Assessment · 15 Questions"
      heading="Nipah Virus Public-Health Awareness Quiz"
      subtitle="Answer 15 multiple-choice questions covering virology, transmission pathways, symptoms, prevention habits, and official Indian and global history."
    >
      <StudyFlashcards />
      <AwarenessQuizWidget />

      <div className="mt-8 flex items-center justify-between">
        <Link
          to="/faq"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Review Answers in FAQ</span>
        </Link>
        <Link
          to="/resources"
          className="pt-accent-text text-xs font-semibold hover:underline"
        >
          Explore Official Resources
        </Link>
      </div>
    </PageShell>
  );
}
