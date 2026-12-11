import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <PageShell
      pageTitle="Page Not Found (404)"
      breadcrumbLabel="404"
      kicker="Error 404"
      heading="Page Not Found"
      subtitle="The educational page you requested could not be found. Select one of the portal sections below to continue learning."
    >
      <div className="shade-stage">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <Link
              to="/faq"
              className="pt-btn-outline inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Browse FAQs</span>
            </Link>
          </div>

          <h2 className="mt-8 font-display text-base font-bold text-slate-900 dark:text-white">
            All Portal Pages
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PORTAL_PAGES.map((page) => (
              <Link
                key={page.id}
                to={page.path}
                className="portal-subcard rounded-lg px-4 py-3 text-sm font-medium text-slate-800 transition-opacity hover:opacity-85 dark:text-slate-200"
              >
                <span className="pt-accent-text font-mono-tabular mr-2 text-xs">{page.number}</span>
                {t(page.title)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
