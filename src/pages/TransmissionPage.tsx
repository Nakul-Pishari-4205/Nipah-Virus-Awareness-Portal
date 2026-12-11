import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { TransmissionFlowchart } from '../components/interactive/TransmissionFlowchart';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function TransmissionPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[2];

  const factors = [
    {
      index: '01',
      title: 'The Virus as the Infectious Agent',
      body: 'Nipah virus (NiV) is the biological pathogen responsible for infection. Its surface G and F glycoproteins allow it to attach to and enter host cells lining blood vessels and respiratory tissues.',
    },
    {
      index: '02',
      title: 'Role of Pteropus Fruit Bats',
      body: 'Fruit bats serve as the natural wildlife reservoir. Bats shed small amounts of virus intermittently in saliva, urine, and birthing fluids—often when ecologically stressed or foraging near orchards.',
    },
    {
      index: '03',
      title: 'Food Contamination Pathways',
      body: 'Drinking raw date palm sap collected in open overnight pots or eating orchard fruit partially chewed or soiled by foraging bats is one of the best-documented routes of animal-to-human spillover in South Asia.',
    },
    {
      index: '04',
      title: 'Historical Role of Pigs & Domestic Animals',
      body: 'During the 1998–1999 Malaysia and Singapore outbreak, domestic pigs consumed fruit dropped from bat roosts, amplified the virus, and transmitted it to pig farmers and abattoir workers. In 2014 in the Philippines, horses were implicated as an intermediate animal host.',
    },
    {
      index: '05',
      title: 'Close-Contact Human-to-Human Spread',
      body: 'Once a person is infected, NiV can pass to family members or caregivers through close, unprotected contact with respiratory secretions, saliva, urine, or blood—especially during prolonged bedside care.',
    },
    {
      index: '06',
      title: 'Healthcare-Associated Transmission & Precautions',
      body: 'Historical outbreaks in Siliguri (2001), Bangladesh, and Kerala (2018) showed that unprotected clinical care can lead to hospital clusters. Consistent triage, masks, gloves, eye protection, and isolation protocols effectively stop healthcare spread.',
    },
  ];

  return (
    <PageShell
      pageTitle="Causes and Transmission"
      metaDescription="Understand how Nipah virus spreads from Pteropus fruit bats, contaminated food and date palm sap, intermediate animals like pigs, and close human contact."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 03 · Epidemiology & Spillover Science"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Interactive Transmission Cycle Flowchart */}
      <TransmissionFlowchart />

      {/* Detailed Transmission Factors */}
      <section className="shade-stage mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {factors.map((factor) => (
          <div key={factor.index} className="portal-card rounded-2xl p-6">
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
              Factor {factor.index}
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              {factor.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {factor.body}
            </p>
          </div>
        ))}
      </section>

      {/* Food Hygiene, Animal Safety & Public Health Precautions */}
      <section className="shade-stage mt-10">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="pt-accent-text mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Why Food Hygiene, Animal Safety, and Public-Health Precautions Work
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                Because Nipah virus is an enveloped virus sensitive to heat, soap, and common disinfectants—and does not spread casually across long distances like airborne measles—practical daily barriers are highly effective:
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                <li className="portal-subcard rounded-xl p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="block font-display text-sm text-slate-900 dark:text-white">Food Hygiene</strong>
                  Washing and peeling intact fruit, discarding animal-bitten produce, and boiling raw sap eliminate surface viral contamination.
                </li>
                <li className="portal-subcard rounded-xl p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="block font-display text-sm text-slate-900 dark:text-white">Animal Safety</strong>
                  Separating fruit orchards from pig pens and wearing protective gear when caring for sick livestock prevent intermediate amplification.
                </li>
                <li className="portal-subcard rounded-xl p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="block font-display text-sm text-slate-900 dark:text-white">Public-Health Precautions</strong>
                  Rapid hospital isolation, contact tracing, and transparent community communication interrupt human-to-human chains quickly.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: WHO Nipah Virus Fact Sheet; CDC Transmission Pathways; NCDC India Guidelines.
        </p>
        <Link
          to="/signs-symptoms"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Signs & Symptoms</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
