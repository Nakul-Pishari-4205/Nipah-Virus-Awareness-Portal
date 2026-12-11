import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Info, ShieldCheck, Users } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { IndiaHistoricalMap } from '../components/interactive/IndiaHistoricalMap';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function IndiaPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[6];

  return (
    <PageShell
      pageTitle="Nipah Virus in India"
      metaDescription="Verified historical records of Nipah virus in India (West Bengal 2001 & 2007; Kerala 2018–2024), NCDC & ICMR surveillance, interactive map, and Kerala community awareness."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 07 · National Public-Health Context"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Historical vs Current Announcements Distinction */}
      <div className="shade-stage mb-8">
        <div className="pt-tint-box rounded-xl p-5">
          <div className="flex items-start gap-3">
            <Info className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Historical Documentation vs. Current Public-Health Announcements
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                All locations and dates discussed on this page reflect <strong className="text-slate-900 dark:text-white">verified historical records</strong> published by MoHFW, NCDC, ICMR, and WHO. Historical outbreak locations do <strong className="text-slate-900 dark:text-white">not</strong> imply active outbreaks today. For real-time situational updates, always consult official MoHFW, NCDC, or State Health Department bulletins.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive India Map */}
      <IndiaHistoricalMap />

      {/* West Bengal & Kerala Histories */}
      <section className="shade-stage mt-10 grid gap-6 lg:grid-cols-2">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
            Eastern India · 2001 & 2007
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            West Bengal Historical Records
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            India’s first documented Nipah virus event occurred in <strong className="text-slate-900 dark:text-white">Siliguri, West Bengal, in January–February 2001</strong>. Subsequent retrospective virological analysis confirmed NiV as the cause of an acute febrile encephalitis cluster largely involving healthcare-associated transmission before the pathogen was recognized.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            In <strong className="text-slate-900 dark:text-white">April 2007</strong>, a smaller localized cluster of five cases occurred in <strong className="text-slate-900 dark:text-white">Nadia district</strong>, West Bengal. Rapid epidemiological investigation and containment halted further transmission.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
            Southern India · 2018 Onwards
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Kerala Outbreak History & Awareness
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            In <strong className="text-slate-900 dark:text-white">May 2018</strong>, Kerala documented its first Nipah outbreak in Kozhikode and Malappuram districts (18 laboratory-confirmed cases). Swift state and national intervention—including tracing over 2,600 contacts and enforcing hospital infection control—successfully contained the outbreak within weeks.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Subsequent isolated events in <strong className="text-slate-900 dark:text-white">Ernakulam (2019)</strong>, <strong className="text-slate-900 dark:text-white">Kozhikode (2021 & 2023)</strong>, and <strong className="text-slate-900 dark:text-white">Malappuram (2024)</strong> were rapidly detected through heightened encephalitis surveillance and mobile molecular diagnostic units, limiting secondary spread.
          </p>
        </div>
      </section>

      {/* NCDC, ICMR, Surveillance & Kerala Awareness */}
      <section className="shade-stage mt-10 grid gap-5 md:grid-cols-3">
        <div className="portal-card rounded-2xl p-6">
          <Building2 className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            NCDC & MoHFW Coordination
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            The <strong className="text-slate-900 dark:text-white">National Centre for Disease Control (NCDC)</strong>, under the Ministry of Health and Family Welfare (MoHFW), coordinates epidemiological investigation, Integrated Disease Surveillance Programme (IDSP) monitoring, and standard clinical/infection-prevention guidelines with state health authorities.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6">
          <ShieldCheck className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            ICMR & Mobile Diagnostics
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            The <strong className="text-slate-900 dark:text-white">Indian Council of Medical Research – National Institute of Virology (ICMR-NIV)</strong> in Pune operates high-containment reference labs and deploys mobile BSL-3 testing units to enable rapid, accurate RT-PCR verification near affected districts.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6">
          <Users className="pt-accent-text h-5 w-5" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
            Community Cooperation & Lessons
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Kerala’s experience highlighted how transparent daily briefings, respectful support for families in quarantine, healthcare worker dedication, and calm public compliance with mask and fruit-hygiene advisories curb transmission effectively.
          </p>
        </div>
      </section>

      {/* Dedicated Kerala Awareness Callout */}
      <section className="pt-tint-box mt-10 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Kerala Public-Health Awareness & Preparedness
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Following 2018, Kerala institutionalized permanent One Health coordination connecting human health services, veterinary departments, and forest/wildlife researchers. Hospitals maintain routine Acute Encephalitis Syndrome (AES) screening, triage readiness, and rapid point-of-care referral protocols—reminding communities to practice safe fruit hygiene while treating wildlife habitats with ecological care.
        </p>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: NCDC India; MoHFW India; ICMR-NIV; WHO Disease Outbreak News.
        </p>
        <Link
          to="/global-history"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Global History & Timeline</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
