import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { OFFICIAL_RESOURCES, PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function ResourcesPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[9];

  return (
    <PageShell
      pageTitle="Educational Resources"
      metaDescription="Verified reference library linking directly to World Health Organization (WHO), NCDC India, MoHFW India, CDC, and WOAH Nipah virus publications."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 10 · Official Reference Library"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      <div className="portal-card mb-8 rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <FileText className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Verified Public-Health Organizations & Primary Sources
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every scientific explanation and historical summary in this portal is grounded in documentation from the official agencies listed below. Click any link to visit the organization’s official website in a new tab.
            </p>
          </div>
        </div>
      </div>

      <div className="shade-stage grid gap-5 md:grid-cols-2">
        {OFFICIAL_RESOURCES.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="portal-card group flex flex-col justify-between rounded-2xl p-6 transition-transform hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="pt-accent-text font-semibold">{res.organization}</span>
                <span>{res.focus}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                {res.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {res.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
              <span className="truncate font-mono-tabular text-slate-400 dark:text-slate-500">{res.url}</span>
              <span className="pt-accent-text inline-flex shrink-0 items-center gap-1 font-semibold">
                <span>Visit Official Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Information last reviewed against official portals: December 2026.
        </p>
        <Link
          to="/about"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: About the Project</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
