import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { SafeImage } from '../components/SafeImage';
import { PreventionChecklist } from '../components/interactive/PreventionChecklist';
import { FoodSafetyInfographic } from '../components/interactive/FoodSafetyInfographic';
import { MYTHS_VS_FACTS, PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function PreventionPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[4];

  const pillars = [
    {
      title: 'Food Hygiene & Safe Fruit Consumption',
      body: 'Wash intact fruits thoroughly under clean running water and peel them before eating. Always discard fruits lying on the ground or showing bird or bat bite marks.',
    },
    {
      title: 'Avoiding Contaminated Raw Products',
      body: 'Do not consume raw, unpasteurized date palm sap or overnight-collected toddy from uncovered pots. Boiling sap and fitting collection pots with protective skirts block bat contact.',
    },
    {
      title: 'Personal Hygiene & Handwashing',
      body: 'Wash hands thoroughly with soap and water for at least 20 seconds before meals, after handling orchard produce, after animal contact, and after assisting unwell relatives.',
    },
    {
      title: 'Responsible Animal Contact & Wildlife Protection',
      body: 'Avoid unprotected contact with sick pigs or livestock. Protect local fruit bat colonies rather than harming them—disturbing roosts stresses wildlife and increases spillover risk.',
    },
    {
      title: 'Healthcare Infection-Prevention Practices',
      body: 'In clinics and hospitals, consistent hand hygiene, surgical/N95 masks, gloves, gowns, eye protection, and dedicated isolation rooms protect nurses, doctors, and visitors.',
    },
    {
      title: 'Official Advisories & Avoiding Misinformation',
      body: 'Follow instructions from MoHFW, NCDC, State Health Departments, and WHO. Verify dates before sharing alerts on messaging apps to reduce unnecessary fear.',
    },
  ];

  return (
    <PageShell
      pageTitle="Prevention and Public Awareness"
      metaDescription="Interactive Nipah virus prevention checklist, food safety and community awareness infographics, myth-versus-fact guide, and practical hygiene habits."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 05 · Practical Prevention & Community Literacy"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Top Educational Visual + Safety Reminder */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="shade-stage space-y-4 lg:col-span-7">
          <div className="pt-tint-box rounded-xl p-6">
            <div className="flex items-start gap-3">
              <Info className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Everyday Habits Create Effective Protection
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Because there is currently no licensed vaccine for Nipah virus, reducing unnecessary exposure risks through safe food preparation, personal hygiene, healthcare precautions, and calm community cooperation is our strongest defense.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.slice(0, 4).map((p) => (
              <div key={p.title} className="portal-card rounded-xl p-4">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SafeImage
            src="/src/assets/images/community_health_prevention_1796832926777.jpg"
            alt="Families practicing handwashing and safe fruit inspection during a community health session"
            caption="Fig. 4 — Handwashing with soap, inspecting fruit carefully, and community awareness sessions empower neighborhoods without panic."
          />
        </div>
      </section>

      {/* Remaining Pillars */}
      <section className="shade-stage mt-6 grid gap-4 sm:grid-cols-2">
        {pillars.slice(4).map((p) => (
          <div key={p.title} className="portal-card rounded-xl p-5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.body}</p>
          </div>
        ))}
      </section>

      {/* Interactive Prevention Checklist */}
      <section className="mt-10">
        <PreventionChecklist />
      </section>

      {/* Food Safety & Community Awareness Infographics */}
      <section className="mt-10">
        <FoodSafetyInfographic />
      </section>

      {/* Myth vs Fact Section */}
      <section className="shade-stage mt-10">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
            Evidence-Based Clarification
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Myth vs. Fact: Separating Science from Rumors
          </h2>

          <div className="mt-6 space-y-4">
            {MYTHS_VS_FACTS.map((item) => (
              <div
                key={item.id}
                className="portal-subcard grid gap-4 rounded-xl p-5 lg:grid-cols-2"
              >
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{t(item.myth)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-slate-200 pt-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 dark:border-slate-700/70">
                  <CheckCircle2 className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{t(item.fact)}</p>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Source: {item.source}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: WHO Prevention Guidance; MoHFW India; WOAH Wildlife Health Principles.
        </p>
        <Link
          to="/diagnosis-research"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Diagnosis & Medical Research</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
