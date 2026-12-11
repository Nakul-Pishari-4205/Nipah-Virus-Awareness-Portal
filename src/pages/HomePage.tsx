import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { SafeImage } from '../components/SafeImage';
import { FoodSafetyInfographic } from '../components/interactive/FoodSafetyInfographic';
import { RegionalRiskCalculator } from '../components/interactive/RegionalRiskCalculator';
import { OFFICIAL_RESOURCES, PORTAL_PAGES } from '../data/portalData';
import { getPageThemeByPath } from '../data/pageThemes';
import { FAQ_ITEMS } from '../data/faqAndQuizData';
import { useLanguage } from '../context/LanguageContext';
import { useLearningProgress } from '../context/LearningProgressContext';
import { UI_STRINGS } from '../data/translations';

export function HomePage() {
  const { t } = useLanguage();
  const { visitedPaths } = useLearningProgress();
  const subPages = PORTAL_PAGES.filter((p) => p.id !== 'home');
  const previewFaqs = FAQ_ITEMS.slice(0, 4);

  return (
    <PageShell
      pageTitle="Home"
      metaDescription="Nipah Virus Awareness Portal: Learn. Understand. Stay Informed. Verified scientific education, prevention guidance, and official WHO, CDC, NCDC, and MoHFW resources."
      breadcrumbLabel={t(PORTAL_PAGES[0].shortTitle)}
      heading={t(UI_STRINGS.homeHero.headline)}
      hideHeroHeader
    >
      {/* Hero Section with rich multi-tone Dark Mode shades behind the box */}
      <section className="shade-stage">
        <div className="portal-card overflow-hidden rounded-2xl">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
                {t(UI_STRINGS.portalName)} · {t(UI_STRINGS.tagline)}
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.13] dark:text-white">
                {t(UI_STRINGS.homeHero.headline)}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t(UI_STRINGS.homeHero.subtitle)}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                <Link
                  to="/introduction"
                  className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 sm:py-3 sm:whitespace-nowrap"
                >
                  <span>{t(UI_STRINGS.actions.exploreTopics)}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/prevention"
                  className="pt-btn-outline inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 sm:py-3 sm:whitespace-nowrap"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(UI_STRINGS.actions.learnPrevention)}</span>
                </Link>
              </div>
            </div>

            <div
              className="border-t lg:col-span-5 lg:border-l lg:border-t-0"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              <img
                src="/src/assets/images/hero_nipah_education_1796832923977.jpg"
                alt="Scientific educational illustration of a paramyxovirus particle and public health research"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover sm:h-72 lg:h-full lg:min-h-[300px] dark:brightness-95"
              />
            </div>
          </div>

          {/* Verified Fact Strip below hero */}
          <div
            className="grid border-t sm:grid-cols-2 lg:grid-cols-4"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
          >
            <div className="border-b p-4 sm:border-r sm:p-5 lg:border-b-0" style={{ borderColor: 'var(--pt-card-border)' }}>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Pathogen Classification</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                Paramyxoviridae · Henipavirus
              </p>
            </div>
            <div className="border-b p-4 sm:p-5 lg:border-r lg:border-b-0" style={{ borderColor: 'var(--pt-card-border)' }}>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Natural Reservoir</p>
              <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                Pteropus Fruit Bats
              </p>
            </div>
            <div className="border-b p-4 sm:border-r sm:border-b-0 sm:p-5" style={{ borderColor: 'var(--pt-card-border)' }}>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Typical Incubation</p>
              <p className="pt-accent-text mt-1 font-mono-tabular text-sm font-bold">
                4 to 14 Days (WHO)
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Primary Public Shield</p>
              <p className="pt-accent-text mt-1 font-display text-sm font-bold">
                Food Hygiene & Early Care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Public Health Awareness Notice */}
      <section className="shade-stage shade-stage-amber mt-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-5 dark:border-amber-500/30 dark:bg-[#19130a]/85 dark:backdrop-blur-md">
          <div className="flex items-start gap-3.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-bold text-amber-950 dark:text-amber-200">
                Public Health Education Notice
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-amber-900 dark:text-amber-100/85">
                {t(UI_STRINGS.educationalDisclaimer)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Visitors Will Learn + Scientific Overview */}
      <section className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
            Educational Overview
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            What You Will Learn in This Portal
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Designed for students, educators, families, and community members, this 11-page portal transforms peer-reviewed virology and official public-health guidance into clear, calm, and practical knowledge.
          </p>

          <div className="shade-stage mt-6 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Virology & Reservoir Ecology',
                text: 'Understand what NiV is, why Pteropus fruit bats carry it naturally, and why wildlife protection reduces spillover.',
              },
              {
                title: 'Spillover & Transmission Cycles',
                text: 'Trace how contaminated sap or fruit, livestock bridges, and close unprotected contact contribute to spread.',
              },
              {
                title: 'Symptoms & Medical Research',
                text: 'Recognize early fever through neurological signs, plus how RT-PCR confirmation and supportive care work.',
              },
              {
                title: 'India & Global History',
                text: 'Explore verified historical records from Malaysia (1998), Bangladesh, Siliguri, and Kerala (2018–2024).',
              },
            ].map((item) => (
              <div key={item.title} className="portal-card rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="pt-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SafeImage
            src="/src/assets/images/community_health_prevention_1796832926777.jpg"
            alt="Community health educator discussing handwashing and fruit hygiene with neighborhood families"
            caption="Fig. 1 — Community health literacy, safe fruit washing, and handwashing form the foundation of practical Nipah prevention."
          />
        </div>
      </section>

      {/* Prevention Infographic Previews */}
      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Prevention Highlights
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Food Hygiene & Community Safety Previews
            </h2>
          </div>
          <Link
            to="/prevention"
            className="pt-accent-text inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          >
            <span>Open Interactive Checklist & Myths Guide</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <FoodSafetyInfographic />
      </section>

      {/* Interactive Nipah Virus Regional Risk Assessment Calculator */}
      <RegionalRiskCalculator />

      {/* Navigation Cards for All Other Pages */}
      <section className="mt-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Complete Curriculum
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Explore All Portal Pages
            </h2>
          </div>
          <Link
            to="/quiz"
            className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_STRINGS.actions.takeQuiz)}</span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subPages.map((page) => {
            const cardTheme = getPageThemeByPath(page.path);
            const isVisited = visitedPaths.includes(page.path);
            return (
              <div key={page.id} data-page-theme={cardTheme.key} className="shade-stage flex">
                <Link
                  to={page.path}
                  className="portal-card group flex w-full flex-col justify-between rounded-xl p-5 transition-transform hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="pt-accent-text font-mono-tabular text-xs font-medium">
                        {page.number} · {page.category}
                      </p>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: 'var(--pt-accent-strong)' }}
                          aria-hidden="true"
                        />
                        {cardTheme.themeName}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {t(page.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(page.description)}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="pt-accent-text inline-flex items-center gap-1.5 text-xs font-semibold">
                      <span>{t(UI_STRINGS.actions.readMore)}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    {isVisited && (
                      <span className="pt-accent-text inline-flex items-center gap-1 text-[11px] font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Visited</span>
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            );
          })}

          <div data-page-theme="quiz" className="shade-stage flex">
            <Link
              to="/quiz"
              className="portal-card group flex w-full flex-col justify-between rounded-xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="pt-accent-text font-mono-tabular text-xs font-medium">
                    12 · Interactive Assessment
                  </p>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--pt-accent-strong)' }}
                      aria-hidden="true"
                    />
                    Chartreuse Lime
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                  15-Question Awareness Quiz
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Test your understanding of Nipah virus biology, spillover pathways, prevention habits, and public-health history.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="pt-accent-text inline-flex items-center gap-1.5 text-xs font-semibold">
                  <span>{t(UI_STRINGS.actions.takeQuiz)}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                {visitedPaths.includes('/quiz') && (
                  <span className="pt-accent-text inline-flex items-center gap-1 text-[11px] font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Visited</span>
                  </span>
                )}
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Preview & Official Information Resources */}
      <section className="shade-stage mt-14 grid gap-8 lg:grid-cols-12">
        <div className="portal-card rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <HelpCircle className="pt-accent-text h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions Preview
              </h2>
            </div>
            <Link to="/faq" className="pt-accent-text text-xs font-semibold hover:underline">
              View All 25+ FAQs
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
            {previewFaqs.map((item) => (
              <div key={item.id} className="py-3.5">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {t(item.question)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(item.answer)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="portal-card rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Official Health Authorities
            </h2>
            <Link to="/resources" className="pt-accent-text text-xs font-semibold hover:underline">
              Full Library
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {OFFICIAL_RESOURCES.slice(0, 5).map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-subcard flex items-start justify-between gap-3 rounded-xl p-3.5 transition-colors hover:opacity-90"
              >
                <div>
                  <p className="pt-accent-text text-xs font-semibold">{res.organization}</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">{res.title}</p>
                </div>
                <ExternalLink className="pt-accent-text mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
