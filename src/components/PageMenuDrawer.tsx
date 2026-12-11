import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Compass, Moon, Search, Sun, X } from 'lucide-react';
import { PORTAL_PAGES } from '../data/portalData';
import { getPageThemeByPath } from '../data/pageThemes';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useLearningProgress } from '../context/LearningProgressContext';
import { UI_STRINGS } from '../data/translations';

interface PageMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ALL_MENU_PAGES = [
  ...PORTAL_PAGES.map((p) => ({
    id: p.id,
    path: p.path,
    number: p.number,
    category: p.category,
    title: p.title,
    description: p.description,
    keywords: p.keywords,
  })),
  {
    id: 'quiz',
    path: '/quiz',
    number: '12',
    category: 'Interactive Assessment',
    title: {
      en: 'Awareness Quiz (15 Questions)',
      hi: 'जागरूकता क्विज़ (15 प्रश्न)',
      te: 'అవగాహన క్విజ్ (15 ప్రశ్నలు)',
      ml: 'അവബോധന ക്വിസ് (15 ചോദ്യങ്ങൾ)',
    },
    description: {
      en: 'Test your knowledge of Nipah virus biology, spillover prevention habits, and public-health history.',
      hi: 'निपाह वायरस विज्ञान, रोकथाम और इतिहास पर अपनी समझ जांचें।',
      te: 'నిపా వైరస్ శాస్త్రం, నివారణ అలవాట్లు మరియు చరిత్రపై మీ అవగాహనను పరీక్షించండి.',
      ml: 'നിപ വൈറസ് ശാസ്ത്രം, പ്രതിരോധം, ചരിത്രം എന്നിവയിലുള്ള നിങ്ങളുടെ അറിവ് പരിശോധിക്കുക.',
    },
    keywords: ['quiz', 'test', 'questions', 'assessment', 'mcq', 'score'],
  },
];

export function PageMenuDrawer({ open, onClose }: PageMenuDrawerProps) {
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { visitedPaths, resetProgress, bookmarkedPaths } = useLearningProgress();
  const location = useLocation();
  const [filter, setFilter] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const exploredCount = ALL_MENU_PAGES.filter((p) => visitedPaths.includes(p.path)).length;
  const savedCount = ALL_MENU_PAGES.filter((p) => bookmarkedPaths.includes(p.path)).length;
  const progressPct = Math.round((exploredCount / ALL_MENU_PAGES.length) * 100);

  useEffect(() => {
    onClose();
    setFilter('');
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const visiblePages = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return ALL_MENU_PAGES.filter((p) => {
      if (savedOnly && !bookmarkedPaths.includes(p.path)) return false;
      if (!q) return true;
      return (
        t(p.title).toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        t(p.description).toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.number.includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [filter, savedOnly, bookmarkedPaths, t]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Portal pages navigation menu"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="flex h-full w-88 max-w-[90vw] flex-col border-r shadow-2xl"
        style={{
          backgroundColor: 'var(--pt-card-bg)',
          borderColor: 'var(--pt-card-border)',
        }}
      >
        {/* Top Header */}
        <div
          className="flex items-center justify-between border-b px-4 py-4"
          style={{
            backgroundColor: 'var(--pt-header-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <Compass className="pt-accent-text h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Page Navigator
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Select any of the 12 portal pages
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close page menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-slate-600 transition-opacity hover:opacity-80 dark:text-slate-300"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter box inside left menu */}
        <div
          className="border-b px-4 py-3"
          style={{ borderColor: 'var(--pt-card-border)' }}
        >
          <div className="relative">
            <Search
              className="pt-accent-text pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Find a page or topic (e.g. symptoms, Kerala)..."
              aria-label="Filter portal pages"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="w-full rounded-lg border py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSavedOnly(false)}
              style={
                !savedOnly
                  ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                  : { backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }
              }
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                !savedOnly ? '' : 'border text-slate-700 dark:text-slate-300'
              }`}
            >
              All Modules ({ALL_MENU_PAGES.length})
            </button>
            <button
              type="button"
              onClick={() => setSavedOnly(true)}
              style={
                savedOnly
                  ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                  : { backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }
              }
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                savedOnly ? '' : 'border text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="h-3 w-3" fill={savedOnly ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>Saved ({savedCount})</span>
            </button>
          </div>
        </div>

        {/* Learning progress indicator */}
        <div
          className="border-b px-4 py-2.5"
          style={{ borderColor: 'var(--pt-card-border)' }}
        >
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Modules Explored
            </span>
            <div className="flex items-center gap-2">
              <span className="pt-accent-text font-mono-tabular font-semibold">
                {exploredCount} / {ALL_MENU_PAGES.length} ({progressPct}%)
              </span>
              {exploredCount > 1 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="text-slate-500 underline hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
          <div
            className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--pt-subcard-bg)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: 'var(--pt-accent-strong)' }}
            />
          </div>
        </div>

        {/* Scrollable 12-page directory */}
        <nav aria-label="All portal pages" className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
          {visiblePages.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {savedOnly && savedCount === 0
                ? 'No saved pages yet. Click "Save Page" in the top bar on any module to bookmark it here.'
                : 'No matching pages found. Try another keyword.'}
            </p>
          ) : (
            visiblePages.map((page) => {
              const itemTheme = getPageThemeByPath(page.path);
              const isActive = location.pathname === page.path;
              const isVisited = visitedPaths.includes(page.path);
              const isSaved = bookmarkedPaths.includes(page.path);
              return (
                <Link
                  key={page.id}
                  to={page.path}
                  onClick={onClose}
                  data-page-theme={itemTheme.key}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    backgroundColor: isActive ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                    borderColor: isActive ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                  }}
                  className="group flex items-start justify-between gap-3 rounded-xl border p-3 transition-transform hover:translate-x-0.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: 'var(--pt-accent-strong)' }}
                        aria-hidden="true"
                      />
                      <span className="pt-accent-text font-mono-tabular text-[11px] font-bold">
                        {page.number}
                      </span>
                      <span className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {itemTheme.themeName}
                      </span>
                      {isVisited && (
                        <CheckCircle2
                          className="pt-accent-text h-3.5 w-3.5 shrink-0"
                          aria-label="Visited"
                        />
                      )}
                      {isSaved && (
                        <Bookmark
                          className="pt-accent-text h-3.5 w-3.5 shrink-0"
                          fill="currentColor"
                          aria-label="Saved"
                        />
                      )}
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t(page.title)}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(page.description)}
                    </p>
                  </div>
                  <ArrowRight
                    className="pt-accent-text mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })
          )}
        </nav>

        {/* Bottom quick theme switch & credit */}
        <div
          className="border-t px-4 py-3"
          style={{
            backgroundColor: 'var(--pt-header-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
              {t(UI_STRINGS.shortBrand)}
            </span>
            <div
              className="flex items-center gap-1 rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              <button
                type="button"
                onClick={() => setTheme('dark')}
                style={
                  theme === 'dark'
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : undefined
                }
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <Moon className="h-3 w-3" aria-hidden="true" />
                <span>Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                style={
                  theme === 'light'
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : undefined
                }
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <Sun className="h-3 w-3" aria-hidden="true" />
                <span>Light</span>
              </button>
            </div>
          </div>
          <p className="mt-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            Created by Pishari Nakul
          </p>
        </div>
      </aside>
    </div>
  );
}
