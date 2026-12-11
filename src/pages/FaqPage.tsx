import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown, Search } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { PORTAL_PAGES } from '../data/portalData';
import { FAQ_ITEMS } from '../data/faqAndQuizData';
import { useLanguage } from '../context/LanguageContext';
import { UI_STRINGS } from '../data/translations';

const CATEGORIES = [
  'All',
  'Basics',
  'Transmission',
  'Symptoms & Testing',
  'Prevention',
  'India & Global',
] as const;

export function FaqPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[8];
  const location = useLocation();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [filterText, setFilterText] = useState('');
  const [openIds, setOpenIds] = useState<number[]>([1, 2]);

  useEffect(() => {
    if (location.hash.startsWith('#q-')) {
      const id = Number(location.hash.replace('#q-', ''));
      if (!Number.isNaN(id)) {
        setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      }
    }
  }, [location.hash]);

  const filteredFaqs = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        t(item.question).toLowerCase().includes(q) ||
        t(item.answer).toLowerCase().includes(q) ||
        item.question.en.toLowerCase().includes(q)
      );
    });
  }, [category, filterText, t]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setOpenIds(filteredFaqs.map((f) => f.id));
  const collapseAll = () => setOpenIds([]);

  return (
    <PageShell
      pageTitle="Frequently Asked Questions"
      metaDescription="25 concise, scientifically verified answers on Nipah virus (NiV), Pteropus bats, food hygiene, symptoms, RT-PCR testing, vaccines, Kerala history, and official sources."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 09 · 25+ Verified Public-Health Q&As"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Controls Bar */}
      <div className="portal-card rounded-2xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pt-accent-text pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter questions (e.g. RT-PCR, Kerala, encephalitis)..."
              aria-label="Filter frequently asked questions"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              style={
                category !== cat
                  ? {
                      backgroundColor: 'var(--pt-subcard-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }
                  : undefined
              }
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? 'pt-btn-primary border-transparent'
                  : 'text-slate-700 hover:opacity-90 dark:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expandable FAQ List */}
      <div className="shade-stage mt-6 space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="portal-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No matching questions found. Try clearing your filter.
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                id={`q-${item.id}`}
                className="portal-card overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="pt-accent-text font-mono-tabular text-xs font-semibold">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {t(item.question)}
                    </span>
                  </div>
                  <ChevronDown
                    className={`pt-accent-text h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    className="border-t px-5 py-4"
                    style={{
                      backgroundColor: 'var(--pt-subcard-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }}
                  >
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{t(item.answer)}</p>
                    <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.category} · Reference: {item.source}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Quiz CTA Card */}
      <section className="shade-stage mt-10">
        <div className="pt-tint-box flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
              Interactive Knowledge Check
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              Ready to test what you’ve learned?
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              Try our 15-question multiple-choice Nipah Virus Awareness Quiz with instant scientific explanations.
            </p>
          </div>
          <Link
            to="/quiz"
            className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_STRINGS.actions.takeQuiz)}</span>
          </Link>
        </div>
      </section>

      <div className="mt-8 flex justify-end">
        <Link
          to="/resources"
          className="portal-card inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-800 transition-opacity hover:opacity-90 dark:text-slate-200"
        >
          <span>Next: Educational Resources</span>
          <ArrowRight className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
