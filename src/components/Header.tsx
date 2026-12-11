import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookMarked, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/translations';
import type { LocalizedText } from '../types/portal';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  onOpenGlossary?: () => void;
}

interface NavGroup {
  id: string;
  label: LocalizedText;
  items: { path: string; label: LocalizedText }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'overview',
    label: UI_STRINGS.nav.overview,
    items: [
      { path: '/', label: PORTAL_PAGES[0].title },
      { path: '/introduction', label: PORTAL_PAGES[1].title },
      { path: '/about', label: PORTAL_PAGES[10].title },
    ],
  },
  {
    id: 'health',
    label: UI_STRINGS.nav.scienceHealth,
    items: [
      { path: '/causes-transmission', label: PORTAL_PAGES[2].title },
      { path: '/signs-symptoms', label: PORTAL_PAGES[3].title },
      { path: '/prevention', label: PORTAL_PAGES[4].title },
      { path: '/diagnosis-research', label: PORTAL_PAGES[5].title },
    ],
  },
  {
    id: 'history',
    label: UI_STRINGS.nav.indiaHistory,
    items: [
      { path: '/nipah-in-india', label: PORTAL_PAGES[6].title },
      { path: '/global-history', label: PORTAL_PAGES[7].title },
    ],
  },
  {
    id: 'faq-quiz',
    label: UI_STRINGS.nav.faqQuiz,
    items: [
      { path: '/faq', label: PORTAL_PAGES[8].title },
      {
        path: '/quiz',
        label: {
          en: 'Awareness Quiz (15 Questions)',
          hi: 'जागरूकता क्विज़ (15 प्रश्न)',
          te: 'అవగాహన క్విజ్ (15 ప్రశ్నలు)',
          ml: 'അവബോധന ക്വിസ് (15 ചോദ്യങ്ങൾ)',
        },
      },
    ],
  },
];

export function Header({ onOpenSearch, onOpenMenu, onOpenGlossary }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="pt-header-surface sticky top-0 z-40">
      <div
        ref={navRef}
        className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:gap-4 lg:px-8 xl:gap-8"
      >
        {/* Zone 1: Left-side Menu trigger + single-line brand wordmark */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open page navigation menu"
            className="pt-btn-outline inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-current"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <Link
            to="/"
            className="min-w-0 truncate font-display text-sm font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-current sm:text-lg dark:text-white"
          >
            {t(UI_STRINGS.shortBrand)}
          </Link>
        </div>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center lg:flex lg:gap-3.5 xl:gap-6">
          {NAV_GROUPS.map((group) => {
            const isActive = group.items.some((i) => i.path === location.pathname);
            const isOpen = openDropdown === group.id;
            return (
              <div key={group.id} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  style={isActive ? { color: 'var(--pt-accent)', textDecorationColor: 'var(--pt-accent)' } : undefined}
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-current ${
                    isActive
                      ? 'underline decoration-2 underline-offset-8'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
                  }`}
                >
                  <span>{t(group.label)}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    className="absolute left-0 top-full mt-2 w-72 rounded-xl border p-2 shadow-xl backdrop-blur-md dark:shadow-black/60"
                    style={{
                      backgroundColor: 'var(--pt-card-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }}
                  >
                    {group.items.map((item) => {
                      const activeItem = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          style={
                            activeItem
                              ? { backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                              : undefined
                          }
                          className={`block rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                            activeItem
                              ? 'font-semibold'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                          }`}
                        >
                          {t(item.label)}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/resources"
            style={
              location.pathname === '/resources'
                ? { color: 'var(--pt-accent)', textDecorationColor: 'var(--pt-accent)' }
                : undefined
            }
            className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-current ${
              location.pathname === '/resources'
                ? 'underline decoration-2 underline-offset-8'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t(UI_STRINGS.nav.resources)}
          </Link>
        </nav>

        {/* Zone 3: Glossary + Search + Mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {onOpenGlossary && (
            <button
              type="button"
              onClick={onOpenGlossary}
              aria-label="Open scientific glossary"
              className="pt-btn-outline inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-current sm:px-3"
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Glossary</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            className="pt-btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-current sm:gap-2 sm:px-4"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden min-[380px]:inline">{t(UI_STRINGS.nav.searchButton)}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 sm:h-10 sm:w-10 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full-directory drawer */}
      {mobileOpen && (
        <div
          className="border-t lg:hidden"
          style={{
            backgroundColor: 'var(--pt-card-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <div className="mx-auto max-h-[75vh] max-w-7xl overflow-y-auto px-4 py-4 sm:px-6">
            <div
              className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-4"
              style={{ borderColor: 'var(--pt-card-border)' }}
            >
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    style={
                      lang === opt.code
                        ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                        : { backgroundColor: 'var(--pt-subcard-bg)' }
                    }
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                      lang === opt.code
                        ? 'font-semibold'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {opt.nativeName}
                  </button>
                ))}
              </div>

              <div
                className="flex items-center gap-1 rounded-lg border p-1"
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
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${
                    theme === 'dark'
                      ? 'font-semibold'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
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
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${
                    theme === 'light'
                      ? 'font-semibold'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light</span>
                </button>
              </div>
            </div>

            <div className="grid gap-1">
              {PORTAL_PAGES.map((page) => {
                const active = location.pathname === page.path;
                return (
                  <Link
                    key={page.id}
                    to={page.path}
                    style={
                      active
                        ? { backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                        : undefined
                    }
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      active
                        ? 'font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                      {page.number}
                    </span>
                    <span>{t(page.title)}</span>
                  </Link>
                );
              })}
              <Link
                to="/quiz"
                style={
                  location.pathname === '/quiz'
                    ? { backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                    : undefined
                }
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  location.pathname === '/quiz'
                    ? 'font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`}
              >
                <span className="pt-accent-text font-mono-tabular text-xs font-bold">Q</span>
                <span>{t(UI_STRINGS.actions.takeQuiz)}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
