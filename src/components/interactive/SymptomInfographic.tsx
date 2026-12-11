import { useState } from 'react';
import { AlertTriangle, Clock, HeartPulse, Wind } from 'lucide-react';

interface ClinicalStage {
  id: 'incubation' | 'early' | 'respiratory' | 'neurological';
  label: string;
  timeframe: string;
  severityLabel: string;
  symptoms: string[];
  note: string;
}

const STAGES: ClinicalStage[] = [
  {
    id: 'incubation',
    label: '01. Incubation Period',
    timeframe: 'Typically 4–14 days (rarely up to 45 days)',
    severityLabel: 'No outward symptoms',
    symptoms: [
      'No fever or visible signs during viral replication after exposure.',
      'Individual appears healthy while public-health contact monitoring may take place.',
    ],
    note: 'Because incubation can extend up to 14 days (and rarely longer), health authorities typically monitor close contacts for 21 to 45 days depending on national protocols.',
  },
  {
    id: 'early',
    label: '02. Early Febrile Phase',
    timeframe: 'Initial 1–5 days of illness',
    severityLabel: 'Non-specific flu-like onset',
    symptoms: [
      'Fever and chills',
      'Headache and body aches',
      'Muscle pain (myalgia)',
      'Sore throat, nausea, or vomiting',
      'Marked fatigue or weakness',
    ],
    note: 'These early signs overlap with many common viral infections such as seasonal influenza or dengue. Early medical consultation and sharing any exposure history is critical.',
  },
  {
    id: 'respiratory',
    label: '03. Respiratory Involvement',
    timeframe: 'Can accompany or follow fever',
    severityLabel: 'Moderate to Severe Respiratory Signs',
    symptoms: [
      'Persistent cough',
      'Shortness of breath or rapid breathing',
      'Atypical pneumonia or acute respiratory distress in severe cases',
    ],
    note: 'Respiratory involvement is documented particularly in certain outbreaks and underscores the importance of protective masks and isolation in clinical care.',
  },
  {
    id: 'neurological',
    label: '04. Neurological & Encephalitis Phase',
    timeframe: 'Rapid progression in severe cases (24–48 hrs after onset of neurological signs)',
    severityLabel: 'Medical Emergency — Encephalitis',
    symptoms: [
      'Dizziness and unusual drowsiness',
      'Mental confusion or disorientation',
      'Altered level of consciousness',
      'Seizures or neurological deficits',
      'Coma in critical encephalitis cases',
    ],
    note: 'Acute encephalitis (brain inflammation) is the most serious complication of Nipah virus infection. Some individuals may experience asymptomatic infection, while survivors occasionally face lasting neurological effects.',
  },
];

export function SymptomInfographic() {
  const [activeId, setActiveId] = useState<ClinicalStage['id']>('early');
  const current = STAGES.find((s) => s.id === activeId) ?? STAGES[1];

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Medically Verified Progression Guide
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Clinical Spectrum & Symptom Infographic
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Source: World Health Organization (WHO) & CDC
          </p>
        </div>

        {/* Stage selector grid */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage) => {
            const isSelected = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                style={
                  !isSelected
                    ? {
                        backgroundColor: 'var(--pt-subcard-bg)',
                        borderColor: 'var(--pt-card-border)',
                      }
                    : undefined
                }
                className={`rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'pt-tint-box'
                    : 'hover:opacity-90'
                }`}
              >
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {stage.label}
                </p>
                <p className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">
                  {stage.timeframe}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active detail panel */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="portal-subcard rounded-xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {current.label}
              </h4>
              <span className="pt-accent-text text-xs font-semibold">
                {current.severityLabel}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{current.timeframe}</span>
            </p>

            <ul className="mt-5 space-y-2.5">
              {current.symptoms.map((sym) => (
                <li key={sym} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--pt-accent)' }}
                    aria-hidden="true"
                  />
                  <span>{sym}</span>
                </li>
              ))}
            </ul>

            <div
              className="mt-6 rounded-lg border p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
              style={{
                backgroundColor: 'var(--pt-card-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              {current.note}
            </div>
          </div>

          {/* Visual anatomical overview */}
          <div className="portal-subcard flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Primary Body Systems Involved
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 dark:border-amber-500/20 dark:bg-amber-950/20">
                  <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Systemic Febrile Response</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      Fever, fatigue, body aches, sore throat, and vomiting early in illness.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 dark:border-sky-500/20 dark:bg-sky-950/25">
                  <Wind className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Respiratory Tract</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      Cough, shortness of breath, or pneumonia in respiratory presentations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50/70 p-3.5 dark:border-red-500/30 dark:bg-red-950/30">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-red-950 dark:text-red-200">Central Nervous System</p>
                    <p className="mt-0.5 text-xs text-red-900 dark:text-red-200/90">
                      Encephalitis (brain inflammation): drowsiness, confusion, disorientation, seizures.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Important: Symptoms vary widely—from asymptomatic or mild illness to severe encephalitis.
              Symptoms alone cannot diagnose Nipah virus; seek prompt medical evaluation if concerned.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
