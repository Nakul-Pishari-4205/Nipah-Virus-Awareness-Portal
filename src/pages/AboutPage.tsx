import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[10];

  return (
    <PageShell
      pageTitle="About the Project"
      metaDescription="Learn about the Nipah Virus Awareness Portal educational initiative created by Pishari Nakul, its public-health mission, target audience, and scientific responsibility."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 11 · Project Mission & Authorship"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Creator & Mission Statement */}
      <section className="shade-stage">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
            Project Introduction
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Nipah Virus Awareness Portal — Learn. Understand. Stay Informed.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
            The <strong className="text-slate-900 dark:text-white">Nipah Virus Awareness Portal</strong> is an independent public-health educational project created to make reliable, verified scientific knowledge about Nipah virus (NiV) accessible to students, teachers, families, and everyday readers across English, Hindi, and Telugu.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
            <strong className="pt-accent-text">Created by Pishari Nakul</strong>, this initiative organizes virology, transmission pathways, symptom awareness, practical hygiene checklists, Indian and global historical context, and official health-agency references into a calm, transparent digital resource.
          </p>
        </div>
      </section>

      {/* Non-affiliation & Medical Disclaimer */}
      <section className="shade-stage shade-stage-amber mt-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-6 dark:border-amber-500/30 dark:bg-[#19130a]/85 dark:backdrop-blur-md">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-amber-950 dark:text-amber-200">
                Independent Educational Initiative — Non-Affiliation Notice
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-900 dark:text-amber-100/85">
                This website is an independent educational project created by Pishari Nakul. It is <strong>not</strong> officially affiliated with, endorsed by, or operated by any government agency, ministry, hospital, or healthcare institution. It does not offer medical diagnoses, clinical consultations, laboratory instructions, or treatment recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles Grid */}
      <section className="shade-stage mt-8 grid gap-6 md:grid-cols-3">
        <div className="portal-card rounded-2xl p-6">
          <GraduationCap className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            Target Audience & Educational Value
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Built for school and college students, science educators, families, and community volunteers seeking clear explanations without sensational headlines or medical jargon barriers.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6">
          <ShieldCheck className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            Importance of Verified Information
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Public-health awareness depends on verified sources. Every module cites primary institutions—WHO, CDC, NCDC India, MoHFW India, and WOAH—and separates historical records from ongoing clinical research.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6">
          <BookOpen className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            Scientific & Ethical Responsibility
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            We present facts respectfully—protecting the dignity of patients and communities, avoiding fear-inducing imagery, and emphasizing wildlife conservation alongside practical hygiene.
          </p>
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Created by Pishari Nakul
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/quiz"
            className="pt-btn-outline inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
          >
            <span>Take 15-Question Quiz</span>
          </Link>
          <Link
            to="/"
            className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
          >
            <span>Return to Home</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
