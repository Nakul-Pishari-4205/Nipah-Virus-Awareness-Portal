import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface Pathway {
  id: 'food' | 'animal' | 'human';
  title: string;
  shortLabel: string;
  steps: { node: string; detail: string }[];
  barrier: string;
  source: string;
}

const PATHWAYS: Pathway[] = [
  {
    id: 'food',
    title: 'Bat-to-Human Food Contamination Pathway',
    shortLabel: '01. Contaminated Food & Sap',
    steps: [
      {
        node: 'Pteropus Fruit Bat',
        detail: 'Natural host sheds NiV intermittently in saliva or urine while foraging at night.',
      },
      {
        node: 'Contaminated Sap or Fruit',
        detail: 'Raw date palm sap in uncovered pots or partially eaten orchard fruit receives viral droplets.',
      },
      {
        node: 'Human Exposure',
        detail: 'Consumption of raw sap or unwashed bitten fruit introduces the virus.',
      },
    ],
    barrier:
      'Prevention Barrier: Cover sap collection pots with protective skirts, boil raw sap before consumption, wash/peel intact fruits, and discard animal-bitten produce.',
    source: 'WHO & CDC Spillover Studies',
  },
  {
    id: 'animal',
    title: 'Intermediate Animal Spillover Pathway',
    shortLabel: '02. Livestock & Animal Bridge',
    steps: [
      {
        node: 'Pteropus Fruit Bat',
        detail: 'Bats roosting in trees near farms drop partially eaten fruit into animal enclosures.',
      },
      {
        node: 'Intermediate Host (e.g., Pigs)',
        detail: 'Livestock consume contaminated fruit, amplify the virus, and shed infectious respiratory droplets.',
      },
      {
        node: 'Farm & Abattoir Workers',
        detail: 'Unprotected close contact with sick animals’ secretions leads to human infection.',
      },
    ],
    barrier:
      'Prevention Barrier: Keep fruit trees away from livestock pens, avoid handling sick animals without protective gear, and follow veterinary biosecurity advisories.',
    source: 'WHO / WOAH (1998–1999 Malaysia & 2014 Philippines Records)',
  },
  {
    id: 'human',
    title: 'Close-Contact Human-to-Human Pathway',
    shortLabel: '03. Close Care & Healthcare',
    steps: [
      {
        node: 'Symptomatic Individual',
        detail: 'Infected person sheds virus in respiratory droplets, saliva, or other bodily fluids.',
      },
      {
        node: 'Unprotected Close Contact',
        detail: 'Prolonged bedside caregiving or clinical procedures without masks, gloves, or eye protection.',
      },
      {
        node: 'Household or Healthcare Contact',
        detail: 'Family caregivers or healthcare personnel become exposed during close care.',
      },
    ],
    barrier:
      'Prevention Barrier: Early hospital isolation, standard droplet/contact precautions, proper PPE in clinics, hand hygiene, and respectful contact monitoring.',
    source: 'WHO & NCDC India Infection Prevention Guidance',
  },
];

export function TransmissionFlowchart() {
  const [selected, setSelected] = useState<'food' | 'animal' | 'human'>('food');
  const active = PATHWAYS.find((p) => p.id === selected) ?? PATHWAYS[0];

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center dark:border-slate-800">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Interactive Scientific Diagram
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Nipah Virus Transmission Cycle Flowchart
            </h3>
          </div>

          <div
            className="flex flex-wrap gap-1 rounded-lg border p-1"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
            role="tablist"
            aria-label="Transmission pathways"
          >
            {PATHWAYS.map((pathway) => {
              const isSelected = selected === pathway.id;
              return (
                <button
                  key={pathway.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(pathway.id)}
                  className={`rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'pt-tint-box pt-accent-text'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {pathway.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {active.title}
          </h4>

          <div className="mt-5 grid gap-4 md:grid-cols-5 md:items-center">
            {active.steps.map((step, index) => (
              <div key={step.node} className="contents">
                <div className="portal-subcard rounded-xl p-4 md:col-span-1">
                  <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
                    Step 0{index + 1}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {step.node}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.detail}
                  </p>
                </div>
                {index < active.steps.length - 1 && (
                  <div className="hidden justify-center md:flex" aria-hidden="true">
                    <ArrowRight className="pt-accent-text h-5 w-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-tint-box mt-6 flex items-start gap-3 rounded-xl p-4">
            <ShieldCheck className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {active.barrier}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Reference: {active.source}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
