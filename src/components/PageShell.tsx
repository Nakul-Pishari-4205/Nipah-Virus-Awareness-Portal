import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronRight, Globe, Moon, Share2, Sun, Type } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useLearningProgress } from '../context/LearningProgressContext';
import { getPageThemeByPath } from '../data/pageThemes';
import { PORTAL_PAGES } from '../data/portalData';
import { LANGUAGE_OPTIONS, PAGE_TITLES_PREFIX, UI_STRINGS } from '../data/translations';

interface PageShellProps {
  pageTitle: string;
  metaDescription?: string;
  breadcrumbLabel: string;
  kicker?: string;
  heading: string;
  subtitle?: string;
  children: React.ReactNode;
  hideHeroHeader?: boolean;
}

export function PageShell({
  pageTitle,
  metaDescription,
  breadcrumbLabel,
  kicker,
  heading,
  subtitle,
  children,
  hideHeroHeader = false,
}: PageShellProps) {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { fontScale, toggleFontScale, bookmarkedPaths, toggleBookmark } = useLearningProgress();
  const location = useLocation();
  const pageTheme = getPageThemeByPath(location.pathname);
  const [copied, setCopied] = useState(false);
  const isBookmarked = bookmarkedPaths.includes(location.pathname);

  const orderedChapters = [
    ...PORTAL_PAGES.map((p) => ({ path: p.path, number: p.number, label: t(p.shortTitle) })),
    { path: '/quiz', number: '12', label: t(UI_STRINGS.actions.takeQuiz) },
  ];
  const currentIdx = orderedChapters.findIndex((c) => c.path === location.pathname);
  const prevChapter = currentIdx > 0 ? orderedChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < orderedChapters.length - 1
      ? orderedChapters[currentIdx + 1]
      : null;

  useEffect(() => {
    const fullTitle = `${pageTitle} – ${t(PAGE_TITLES_PREFIX)}`;
    document.title = fullTitle;

    const canonicalUrl = `${window.location.origin}${location.pathname}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute(
        'content',
        `${window.location.origin}/src/assets/images/hero_nipah_education_1796832923977.jpg`
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', fullTitle);
    }

    if (metaDescription) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', metaDescription);
      }
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', metaDescription);
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pageTitle, metaDescription, location.pathname, t]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          text: `${pageTitle} – ${t(UI_STRINGS.portalName)}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="min-h-[75vh]">
      {/* Utility Strip: Breadcrumb, Dark/Light Switch, Language Selection, Text Size, Bookmark & Share */}
      <div
        className="no-print border-b backdrop-blur-sm"
        style={{
          backgroundColor: 'var(--pt-tint-bg)',
          borderBottomColor: 'var(--pt-card-border)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-3 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <nav aria-label="Breadcrumb" className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <Link to="/" className="font-medium text-slate-700 hover:underline dark:text-slate-300">
              {t(UI_STRINGS.nav.overview)}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <span className="pt-accent-text font-semibold">{breadcrumbLabel}</span>
            <span className="hidden text-slate-300 xl:inline dark:text-slate-600" aria-hidden="true">·</span>
            <span className="hidden items-center gap-1.5 font-mono-tabular text-[11px] text-slate-600 xl:inline-flex dark:text-slate-300">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--pt-accent-strong)' }}
                aria-hidden="true"
              />
              Theme: {pageTheme.themeName}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-1.5 py-0.5 xl:flex-nowrap">
            {/* Dark / Light Mode Segmented Switch */}
            <div
              className="flex shrink-0 items-center gap-0.5 rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              role="group"
              aria-label="Theme selection"
            >
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                style={
                  theme === 'dark'
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : undefined
                }
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  theme === 'dark'
                    ? 'font-semibold shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                style={
                  theme === 'light'
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : undefined
                }
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  theme === 'light'
                    ? 'font-semibold shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light</span>
              </button>
            </div>

            {/* Language Switcher */}
            <div
              className="flex shrink-0 items-center gap-0.5 rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              role="group"
              aria-label="Language selection"
            >
              <Globe className="pt-accent-text ml-1 mr-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  style={
                    lang === opt.code
                      ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                      : undefined
                  }
                  className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    lang === opt.code
                      ? 'font-semibold shadow-xs'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleFontScale}
              aria-pressed={fontScale === 'large'}
              style={{
                backgroundColor: fontScale === 'large' ? 'var(--pt-tint-bg)' : 'var(--pt-card-bg)',
                borderColor: fontScale === 'large' ? 'var(--pt-tint-border)' : 'var(--pt-card-border)',
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium text-slate-800 whitespace-nowrap transition-opacity hover:opacity-90 dark:text-slate-100"
            >
              <Type className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
              <span>{fontScale === 'large' ? 'Text: Large' : 'Text: Normal'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(location.pathname)}
              aria-pressed={isBookmarked}
              style={{
                backgroundColor: isBookmarked ? 'var(--pt-tint-bg)' : 'var(--pt-card-bg)',
                borderColor: isBookmarked ? 'var(--pt-tint-border)' : 'var(--pt-card-border)',
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium text-slate-800 whitespace-nowrap transition-opacity hover:opacity-90 dark:text-slate-100"
            >
              <Bookmark
                className="pt-accent-text h-3.5 w-3.5"
                fill={isBookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>
                {isBookmarked ? t(UI_STRINGS.actions.bookmarked) : t(UI_STRINGS.actions.bookmarkPage)}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              style={{
                backgroundColor: 'var(--pt-card-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium text-slate-800 whitespace-nowrap transition-opacity hover:opacity-90 dark:text-slate-100"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-700 dark:text-emerald-300">{t(UI_STRINGS.actions.copiedLink)}</span>
                </>
              ) : (
                <>
                  <Share2 className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_STRINGS.actions.sharePage)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {!hideHeroHeader && (
        <section className="pt-hero-surface relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(760px 320px at 14% 18%, var(--pt-glow-a), transparent 70%), radial-gradient(620px 300px at 86% 82%, var(--pt-glow-b), transparent 70%)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            {kicker && (
              <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
                {kicker}
              </p>
            )}
            <h1 className="mt-2 max-w-4xl font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-white">
              {heading}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {subtitle}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {children}

        {currentIdx >= 0 && (
          <nav
            aria-label="Sequential chapter navigation"
            className="no-print mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
            style={{ borderColor: 'var(--pt-card-border)' }}
          >
            {prevChapter ? (
              <Link
                to={prevChapter.path}
                style={{
                  backgroundColor: 'var(--pt-subcard-bg)',
                  borderColor: 'var(--pt-card-border)',
                }}
                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold text-slate-800 transition-opacity hover:opacity-85 dark:text-slate-100"
              >
                <ArrowLeft className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {prevChapter.number}. {prevChapter.label}
                </span>
              </Link>
            ) : (
              <span />
            )}

            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              Page {orderedChapters[currentIdx].number} of {orderedChapters.length}
            </span>

            {nextChapter ? (
              <Link
                to={nextChapter.path}
                className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
              >
                <span>
                  {nextChapter.number}. {nextChapter.label}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/"
                className="pt-btn-outline inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-85"
              >
                <span>Back to Overview</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
