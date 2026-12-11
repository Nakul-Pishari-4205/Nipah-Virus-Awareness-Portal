import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, Search, X } from 'lucide-react';

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

type TermCategory = 'All' | 'Virology' | 'Transmission' | 'Clinical' | 'Public Health';

interface GlossaryTerm {
  term: string;
  category: Exclude<TermCategory, 'All'>;
  definition: string;
  whyItMatters: string;
  linkPath: string;
  linkLabel: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Henipavirus',
    category: 'Virology',
    definition:
      'A genus within the Paramyxoviridae family of negative-sense, single-stranded RNA viruses that includes Nipah virus (NiV) and Hendra virus.',
    whyItMatters:
      'Henipaviruses naturally circulate in Pteropus fruit bats and can infect multiple mammalian species.',
    linkPath: '/introduction',
    linkLabel: 'Introduction to NiV',
  },
  {
    term: 'Pteropus (Flying Foxes)',
    category: 'Virology',
    definition:
      'Large fruit-eating bats across South Asia, Southeast Asia, Australia, and Pacific islands that serve as the natural wildlife reservoir for Nipah virus.',
    whyItMatters:
      'Bats carry NiV without becoming severely ill, shedding virus seasonally in saliva and urine.',
    linkPath: '/introduction',
    linkLabel: 'Reservoir Ecology',
  },
  {
    term: 'Zoonotic Spillover',
    category: 'Transmission',
    definition:
      'The cross-species transmission of an infectious agent from an animal reservoir host into humans.',
    whyItMatters:
      'Preventing initial spillover via food hygiene stops outbreaks before person-to-person spread can start.',
    linkPath: '/causes-transmission',
    linkLabel: 'Causes & Transmission',
  },
  {
    term: 'Amplifying Host',
    category: 'Transmission',
    definition:
      'An intermediate animal species (such as domestic pigs in Malaysia 1998) in which a virus replicates to high levels before spreading to humans.',
    whyItMatters:
      'Separating livestock pens from bat-visited fruit trees breaks animal-to-human amplification bridges.',
    linkPath: '/causes-transmission',
    linkLabel: 'Transmission Cycles',
  },
  {
    term: 'Bana (Bamboo Sap Skirt)',
    category: 'Public Health',
    definition:
      'A simple woven bamboo cover placed over date palm sap collection pots and shaved tree bark to block bats from drinking or contaminating sap at night.',
    whyItMatters:
      'Proven low-cost community prevention tool highlighted in Bangladesh public-health studies.',
    linkPath: '/prevention',
    linkLabel: 'Prevention Guide',
  },
  {
    term: 'Incubation Period',
    category: 'Clinical',
    definition:
      'The interval between virus exposure and the onset of initial symptoms—typically 4 to 14 days for Nipah virus, occasionally longer.',
    whyItMatters:
      'Determines the monitoring duration for close contacts traced during public-health investigations.',
    linkPath: '/signs-symptoms',
    linkLabel: 'Signs & Symptoms',
  },
  {
    term: 'Encephalitis',
    category: 'Clinical',
    definition:
      'Acute inflammation of brain tissue that can present with confusion, drowsiness, disorientation, or seizures in severe Nipah infections.',
    whyItMatters:
      'Early hospital recognition and supportive neuro-critical care improve clinical outcomes.',
    linkPath: '/signs-symptoms',
    linkLabel: 'Neurological Signs',
  },
  {
    term: 'RT-PCR (Real-Time PCR)',
    category: 'Clinical',
    definition:
      'A molecular diagnostic assay that detects specific viral RNA sequences in throat swabs, blood, urine, or cerebrospinal fluid early in illness.',
    whyItMatters:
      'Primary confirmatory laboratory method deployed by ICMR-NIV and national reference laboratories.',
    linkPath: '/diagnosis-research',
    linkLabel: 'Diagnosis & Research',
  },
  {
    term: 'ELISA Antibody Test',
    category: 'Clinical',
    definition:
      'Enzyme-Linked Immunosorbent Assay used later in illness or recovery to detect IgM or IgG antibodies formed against Nipah virus.',
    whyItMatters:
      'Complements RT-PCR during late-stage clinical evaluation and epidemiological serosurveys.',
    linkPath: '/diagnosis-research',
    linkLabel: 'Laboratory Testing',
  },
  {
    term: 'BSL-4 Containment',
    category: 'Public Health',
    definition:
      'Biosafety Level 4—the highest level of laboratory containment, using positive-pressure suits and sealed air handling for live NiV culture work.',
    whyItMatters:
      'Protects researchers while developing diagnostics, vaccines, and antiviral candidates safely.',
    linkPath: '/diagnosis-research',
    linkLabel: 'Biosafety Standards',
  },
  {
    term: 'Contact Tracing',
    category: 'Public Health',
    definition:
      'Systematic identification and symptom monitoring of anyone who had close unprotected exposure to a confirmed case during their infectious period.',
    whyItMatters:
      'Rapid contact tracing in Kerala (2018–2024) contained clusters quickly before wide community spread.',
    linkPath: '/nipah-in-india',
    linkLabel: 'Nipah in India',
  },
  {
    term: 'Index Case',
    category: 'Public Health',
    definition:
      'The first documented patient identified in an epidemiological outbreak investigation.',
    whyItMatters:
      'Studying the index case helps health teams uncover the environmental source—such as contaminated fruit or sap.',
    linkPath: '/global-history',
    linkLabel: 'Global History',
  },
  {
    term: 'One Health Approach',
    category: 'Public Health',
    definition:
      'A collaborative framework recognizing that human health, domestic animal health, and wildlife ecosystem stability are interconnected.',
    whyItMatters:
      'Conserving bat habitats and improving farm biosecurity reduces future spillover risk naturally.',
    linkPath: '/prevention',
    linkLabel: 'One Health Strategy',
  },
  {
    term: 'Monoclonal Antibody (m102.4)',
    category: 'Virology',
    definition:
      'An investigational lab-engineered antibody designed to bind the Nipah G glycoprotein and block viral entry into host cells.',
    whyItMatters:
      'Studied under international clinical protocols and WHO R&D Blueprint preparedness initiatives.',
    linkPath: '/diagnosis-research',
    linkLabel: 'Research Pipeline',
  },
];

const CATEGORIES: TermCategory[] = ['All', 'Virology', 'Transmission', 'Clinical', 'Public Health'];

export function GlossaryModal({ open, onClose }: GlossaryModalProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<TermCategory>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.whyItMatters.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Scientific & Public-Health Glossary"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--pt-card-bg)',
          borderColor: 'var(--pt-card-border)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-3 border-b px-5 py-4"
          style={{
            backgroundColor: 'var(--pt-header-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <BookMarked className="pt-accent-text h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Nipah Virus Scientific &amp; Public-Health Glossary
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Quick plain-language definitions for students, educators, and families
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-slate-700 hover:opacity-80 dark:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search + Category Filter */}
        <div
          className="space-y-3 border-b px-5 py-3.5"
          style={{ borderColor: 'var(--pt-card-border)' }}
        >
          <div className="relative">
            <Search
              className="pt-accent-text pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g., Encephalitis, Pteropus, RT-PCR, One Health)..."
              aria-label="Search glossary terms"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="w-full rounded-lg border py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Glossary categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={
                  category === cat
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : { backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }
                }
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  category === cat ? '' : 'border text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms Grid */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No matching terms found. Clear the filter or try another keyword.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filtered.map((item) => (
                <div
                  key={item.term}
                  style={{
                    backgroundColor: 'var(--pt-subcard-bg)',
                    borderColor: 'var(--pt-card-border)',
                  }}
                  className="flex flex-col justify-between rounded-xl border p-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {item.term}
                      </h3>
                      <span className="pt-accent-text font-mono-tabular text-[10px] font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.definition}
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong className="text-slate-800 dark:text-slate-200">Why it matters: </strong>
                      {item.whyItMatters}
                    </p>
                  </div>
                  <Link
                    to={item.linkPath}
                    onClick={onClose}
                    className="pt-accent-text mt-3 inline-flex items-center gap-1 text-[11px] font-semibold hover:underline"
                  >
                    <span>Explore {item.linkLabel}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
