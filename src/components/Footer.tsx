import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/translations';

interface FooterProps {
  onOpenNotice?: () => void;
}

export function Footer({ onOpenNotice }: FooterProps) {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  return (
    <footer
      className="relative overflow-hidden bg-slate-950 text-slate-300"
      style={{
        borderTop: '2px solid var(--pt-accent-strong)',
        backgroundImage:
          'radial-gradient(960px 300px at 18% 0%, var(--pt-glow-a), transparent 72%), radial-gradient(840px 280px at 85% 0%, var(--pt-glow-b), transparent 72%)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-bold text-white">
              {t(UI_STRINGS.portalName)}
            </p>
            <p className="mt-1.5 text-sm font-medium" style={{ color: 'var(--pt-accent)' }}>
              {t(UI_STRINGS.tagline)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {t(UI_STRINGS.educationalDisclaimer)}
            </p>
            <p className="mt-4 text-xs font-medium text-slate-400">
              {t(UI_STRINGS.lastReviewed)}
            </p>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-xs font-semibold tracking-wider text-slate-400">
              Portal Directory (11 Educational Pages)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {PORTAL_PAGES.map((page) => (
                <Link
                  key={page.id}
                  to={page.path}
                  className="text-xs text-slate-300 transition-colors hover:text-white"
                >
                  <span className="font-mono-tabular mr-1.5 text-slate-500">{page.number}.</span>
                  {t(page.shortTitle)}
                </Link>
              ))}
              <Link
                to="/quiz"
                className="text-xs font-semibold transition-colors hover:underline"
                style={{ color: 'var(--pt-accent)' }}
              >
                <span className="font-mono-tabular mr-1.5 opacity-75">12.</span>
                {t(UI_STRINGS.actions.takeQuiz)}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wider text-slate-400">
              Appearance & Language
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                style={
                  theme === 'dark'
                    ? { borderColor: 'var(--pt-tint-border)', backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                    : undefined
                }
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  theme === 'dark'
                    ? 'font-semibold'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark Mode</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                style={
                  theme === 'light'
                    ? { borderColor: 'var(--pt-tint-border)', backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                    : undefined
                }
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  theme === 'light'
                    ? 'font-semibold'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Mode</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  style={
                    lang === opt.code
                      ? { borderColor: 'var(--pt-tint-border)', backgroundColor: 'var(--pt-tint-bg)', color: 'var(--pt-accent)' }
                      : undefined
                  }
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    lang === opt.code
                      ? 'font-semibold'
                      : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Primary references: WHO, CDC, NCDC India, MoHFW India, and WOAH.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-semibold text-white">
            Created by Pishari Nakul
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span>Educational Public-Health Initiative · Non-Commercial & Non-Diagnostic</span>
            {onOpenNotice && (
              <button
                type="button"
                onClick={onOpenNotice}
                className="font-semibold underline hover:text-white"
                style={{ color: 'var(--pt-accent)' }}
              >
                Public Health Notice
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
