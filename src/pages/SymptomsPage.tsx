import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { SymptomInfographic } from '../components/interactive/SymptomInfographic';
import { SymptomSeverityTracker } from '../components/interactive/SymptomSeverityTracker';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function SymptomsPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[3];

  return (
    <PageShell
      pageTitle="Signs and Symptoms"
      metaDescription="Educational guide to Nipah virus incubation period, early symptoms (fever, headache, sore throat, vomiting), respiratory signs, and neurological encephalitis."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 04 · Clinical Presentation Awareness"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Prominent non-diagnosis notice */}
      <div className="shade-stage shade-stage-amber mb-8">
        <div className="rounded-xl border border-red-200 bg-red-50/80 p-5 dark:border-red-500/35 dark:bg-[#1c0c10]/85 dark:backdrop-blur-md">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-bold text-red-950 dark:text-red-200">
                Symptoms Alone Cannot Establish a Diagnosis
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-red-900 dark:text-red-100/85">
                Early symptoms of Nipah virus—such as fever, headache, sore throat, and body aches—closely resemble many everyday illnesses. Only qualified clinicians supported by laboratory testing can evaluate or confirm an infection. Anyone experiencing concerning symptoms, especially with possible exposure history, should seek prompt professional medical assessment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Symptom Infographic */}
      <SymptomInfographic />

      {/* Interactive Symptom Severity Tracker */}
      <SymptomSeverityTracker />

      {/* Detailed educational breakdown */}
      <section className="shade-stage mt-10 grid gap-6 md:grid-cols-2">
        <div className="portal-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Incubation Period & Variation in Symptoms
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            According to the World Health Organization (WHO), the incubation period—the interval from viral exposure to the onset of symptoms—typically ranges from <strong className="pt-accent-text">4 to 14 days</strong>. In rare documented instances, longer incubation periods of up to 45 days have been observed.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Clinical severity varies widely between individuals. Some infections remain mild or subclinical (asymptomatic), whereas others progress rapidly from flu-like fever to acute respiratory illness or severe encephalitis.
          </p>
        </div>

        <div className="portal-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Encephalitis & Possible Complications
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Encephalitis</strong> refers to inflammation of the brain tissue. In severe Nipah cases, neurological signs such as dizziness, extreme drowsiness, mental confusion, disorientation, and seizures can develop within 24 to 48 hours and require immediate hospital intensive care.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            While many survivors recover fully, WHO notes that roughly 20% of patients who survive acute encephalitis may experience persistent neurological complications such as seizure disorders or personality changes, and rare cases of delayed or relapsing encephalitis have been recorded.
          </p>
        </div>
      </section>

      {/* Summary Symptom Reference Table */}
      <section className="shade-stage mt-10">
        <div className="portal-card overflow-hidden rounded-2xl">
          <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Symptom Overview by Clinical Category
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="pt-accent-text text-xs font-semibold"
                style={{ backgroundColor: 'var(--pt-subcard-bg)' }}
              >
                <tr>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">Documented Signs</th>
                  <th className="px-6 py-3.5">Educational Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                <tr>
                  <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Early Systemic</td>
                  <td className="px-6 py-4">Fever, headache, muscle pain (myalgia), fatigue, sore throat, vomiting</td>
                  <td className="px-6 py-4">Often indistinguishable from common viral fevers during the first days of illness.</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Respiratory</td>
                  <td className="px-6 py-4">Cough, shortness of breath, atypical pneumonia, acute respiratory distress</td>
                  <td className="px-6 py-4">Requires medical oxygen evaluation and respiratory droplet precautions in care settings.</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Neurological</td>
                  <td className="px-6 py-4">Dizziness, drowsiness, altered consciousness, confusion, seizures, encephalitis</td>
                  <td className="px-6 py-4">Urgent hospital evaluation and supportive neuro-critical monitoring are vital.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: WHO Nipah Virus Fact Sheet; CDC Signs & Symptoms of Nipah Virus.
        </p>
        <Link
          to="/prevention"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Prevention & Public Awareness</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
