import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_INDEX } from '../data/portalData';
import { FAQ_ITEMS } from '../data/faqAndQuizData';
import { useLanguage } from '../context/LanguageContext';
import { UI_STRINGS } from '../data/translations';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.slice(0, 8);
    }

    const pageHits = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q))
    );

    const faqHits = FAQ_ITEMS.filter(
      (faq) =>
        t(faq.question).toLowerCase().includes(q) ||
        t(faq.answer).toLowerCase().includes(q) ||
        faq.question.en.toLowerCase().includes(q) ||
        faq.answer.en.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((faq) => ({
        id: `faq-${faq.id}`,
        title: t(faq.question),
        excerpt: t(faq.answer),
        path: `/faq#q-${faq.id}`,
        sectionLabel: `FAQ #${faq.id} · ${faq.category}`,
        keywords: [],
      }));

    return [...pageHits, ...faqHits].slice(0, 10);
  }, [query, t]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 px-3 pt-8 backdrop-blur-sm sm:px-4 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global portal search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--pt-card-bg)',
          borderColor: 'var(--pt-tint-border)',
        }}
      >
        <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="pt-accent-text h-5 w-5 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_STRINGS.searchModal.placeholder)}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t(UI_STRINGS.searchModal.noResults)}
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none dark:hover:bg-slate-800/60 dark:focus-visible:bg-slate-800/60"
              >
                <div className="min-w-0">
                  <p className="pt-accent-text text-xs font-medium">{item.sectionLabel}</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.excerpt}
                  </p>
                </div>
                <ArrowRight className="pt-accent-text mt-2 h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
