import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Brain,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  HeartPulse,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Wind,
} from 'lucide-react';

type SymptomGroup = 'systemic' | 'respiratory' | 'neurological';

interface SymptomItem {
  id: string;
  label: string;
  detail: string;
  group: SymptomGroup;
  weight: number;
  redFlag?: boolean;
}

const SYMPTOMS: SymptomItem[] = [
  {
    id: 'fever',
    label: 'Fever or chills',
    detail: 'Elevated body temperature (often the earliest non-specific sign)',
    group: 'systemic',
    weight: 8,
  },
  {
    id: 'headache',
    label: 'Severe or persistent headache',
    detail: 'Throbbing head pain lasting beyond routine fatigue',
    group: 'systemic',
    weight: 7,
  },
  {
    id: 'myalgia',
    label: 'Muscle aches (myalgia) & extreme fatigue',
    detail: 'Generalized body soreness and unusual weakness',
    group: 'systemic',
    weight: 6,
  },
  {
    id: 'throat_gi',
    label: 'Sore throat, nausea, or vomiting',
    detail: 'Upper-throat discomfort or stomach upset early in illness',
    group: 'systemic',
    weight: 6,
  },
  {
    id: 'cough',
    label: 'Persistent cough',
    detail: 'New or worsening dry/productive cough alongside fever',
    group: 'respiratory',
    weight: 12,
  },
  {
    id: 'breathlessness',
    label: 'Shortness of breath or rapid breathing',
    detail: 'Labored breathing, chest tightness, or difficulty completing sentences',
    group: 'respiratory',
    weight: 22,
    redFlag: true,
  },
  {
    id: 'dizziness',
    label: 'Unusual dizziness or marked drowsiness',
    detail: 'Excessive sleepiness, balance trouble, or difficulty staying awake',
    group: 'neurological',
    weight: 24,
    redFlag: true,
  },
  {
    id: 'confusion',
    label: 'Mental confusion or disorientation',
    detail: 'Trouble recognizing familiar people, time, or surroundings',
    group: 'neurological',
    weight: 28,
    redFlag: true,
  },
  {
    id: 'seizures',
    label: 'Seizures, slurred speech, or fainting',
    detail: 'Acute neurological emergency requiring immediate hospital care',
    group: 'neurological',
    weight: 34,
    redFlag: true,
  },
];

const GROUP_META: {
  key: SymptomGroup;
  title: string;
  badge: string;
  icon: typeof HeartPulse;
}[] = [
  {
    key: 'systemic',
    title: 'Early Systemic Signs',
    badge: 'Days 1–5 overlap with common fevers',
    icon: HeartPulse,
  },
  {
    key: 'respiratory',
    title: 'Respiratory Involvement',
    badge: 'Droplet safety & oxygen check',
    icon: Wind,
  },
  {
    key: 'neurological',
    title: 'Neurological Warning Signs',
    badge: 'Urgent emergency evaluation',
    icon: Brain,
  },
];

interface SeverityTierStyle {
  tier: 'baseline' | 'mild' | 'moderate' | 'urgent';
  shortLabel: string;
  color: string;
  softBg: string;
  borderTint: string;
  glow: string;
}

function getLiveSeverityStyle(scoreVal: number, hasRedFlag: boolean): SeverityTierStyle {
  if (hasRedFlag || scoreVal >= 60) {
    return {
      tier: 'urgent',
      shortLabel: 'Urgent Emergency Care',
      color: '#f43f5e',
      softBg: 'rgba(244, 63, 94, 0.14)',
      borderTint: 'rgba(244, 63, 94, 0.44)',
      glow: '0 0 20px rgba(244, 63, 94, 0.18)',
    };
  }
  if (scoreVal >= 30) {
    return {
      tier: 'moderate',
      shortLabel: 'Prompt Medical Assessment',
      color: '#ea580c',
      softBg: 'rgba(234, 88, 12, 0.14)',
      borderTint: 'rgba(234, 88, 12, 0.42)',
      glow: '0 0 18px rgba(234, 88, 12, 0.16)',
    };
  }
  if (scoreVal > 0) {
    return {
      tier: 'mild',
      shortLabel: 'Monitor & Consult Doctor',
      color: '#f59e0b',
      softBg: 'rgba(245, 158, 11, 0.14)',
      borderTint: 'rgba(245, 158, 11, 0.4)',
      glow: '0 0 16px rgba(245, 158, 11, 0.15)',
    };
  }
  return {
    tier: 'baseline',
    shortLabel: 'No Symptoms Checked',
    color: '#10b981',
    softBg: 'rgba(16, 185, 129, 0.12)',
    borderTint: 'rgba(16, 185, 129, 0.36)',
    glow: '0 0 14px rgba(16, 185, 129, 0.14)',
  };
}

export function SymptomSeverityTracker() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hasExposureContext, setHasExposureContext] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [animatedIndex, setAnimatedIndex] = useState(0);
  const currentIndexRef = useRef(0);

  const toggleSymptom = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyExample = (mode: 'clear' | 'early' | 'respiratory' | 'neuro') => {
    if (mode === 'clear') {
      setSelectedIds([]);
      setHasExposureContext(false);
    } else if (mode === 'early') {
      setSelectedIds(['fever', 'headache', 'myalgia']);
      setHasExposureContext(false);
    } else if (mode === 'respiratory') {
      setSelectedIds(['fever', 'cough', 'throat_gi']);
      setHasExposureContext(true);
    } else {
      setSelectedIds(['fever', 'cough', 'dizziness', 'confusion']);
      setHasExposureContext(true);
    }
  };

  const evaluation = useMemo(() => {
    const checkedItems = SYMPTOMS.filter((s) => selectedIds.includes(s.id));
    const hasRedFlag = checkedItems.some((s) => s.redFlag);
    const hasRespiratory = checkedItems.some((s) => s.group === 'respiratory');
    const hasNeuro = checkedItems.some((s) => s.group === 'neurological');
    const hasSystemic = checkedItems.some((s) => s.group === 'systemic');

    const baseSum = checkedItems.reduce((acc, s) => acc + s.weight, 0);
    const exposureBonus = checkedItems.length > 0 && hasExposureContext ? 14 : 0;
    const rawScore = Math.min(100, baseSum + exposureBonus);

    let tier: SeverityTierStyle['tier'] = 'baseline';
    let heading = 'No Active Symptoms Selected';
    let primaryAdvice =
      'Check any symptoms currently experienced above to review corresponding WHO/CDC-aligned care guidance and household precautions.';
    let householdTips: string[] = [
      'Wash intact fruits under clean water and boil raw palm sap before consumption.',
      'Practice routine handwashing with soap and clean water after outdoor activities.',
    ];
    let doctorNote =
      'If you had recent close contact with an ill person or live in an advisory district, monitor your temperature calmly for 14–21 days.';

    if (hasRedFlag || rawScore >= 60) {
      tier = 'urgent';
      heading = 'Urgent Warning Signs — Seek Immediate Hospital Care';
      primaryAdvice =
        'One or more severe neurological or breathing warning signs are checked. Because Nipah-related encephalitis and respiratory distress can progress within 24–48 hours, seek emergency medical attention immediately.';
      householdTips = [
        'Go to the nearest emergency hospital right away—do not wait overnight to see if confusion or breathlessness improves.',
        'Call ahead or alert triage staff upon arrival if there is any exposure history so isolation precautions can start immediately.',
        'Caregivers should wear a medical mask, avoid direct contact with saliva or body fluids, and wash hands thoroughly.',
      ];
      doctorNote =
        'Tell the emergency team the exact start date of fever, any drowsiness/confusion or breathing trouble, and any recent travel or contact history.';
    } else if (hasRespiratory || (checkedItems.length > 0 && hasExposureContext) || rawScore >= 30) {
      tier = 'moderate';
      heading = 'Prompt Clinical Evaluation Strongly Recommended';
      primaryAdvice =
        'Respiratory symptoms or fever combined with possible exposure context warrant a prompt medical evaluation today at a clinic or district health center.';
      householdTips = [
        'Wear a well-fitting mask around family members, especially older adults and children.',
        'Rest in a separate, well-ventilated room and avoid sharing cups, towels, or utensils until cleared by a clinician.',
        'Monitor closely for any sudden dizziness, unusual drowsiness, or shortness of breath.',
      ];
      doctorNote =
        'Share both your symptom timeline and any recent contact with sick individuals, livestock, or raw sap/fallen orchard produce.';
    } else if (checkedItems.length > 0) {
      tier = 'mild';
      heading = 'Early Non-Specific Signs — Monitor & Consult Healthcare';
      primaryAdvice =
        'Fever, headache, sore throat, and body aches overlap with many common viral infections (such as seasonal flu or dengue). Consult a doctor for clinical assessment rather than self-diagnosing.';
      householdTips = [
        'Stay hydrated, rest, and track body temperature twice daily.',
        'Follow cough etiquette and wash hands with soap and water frequently.',
        'Seek urgent care promptly if breathing trouble, persistent vomiting, or drowsiness appears.',
      ];
      doctorNote =
        'Note the day symptoms began and monitor for changes over the next 24–48 hours.';
    }

    return {
      checkedItems,
      count: checkedItems.length,
      score: rawScore,
      hasRedFlag,
      hasSystemic,
      hasRespiratory,
      hasNeuro,
      tier,
      heading,
      primaryAdvice,
      householdTips,
      doctorNote,
    };
  }, [selectedIds, hasExposureContext]);

  useEffect(() => {
    const target = evaluation.score;
    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof requestAnimationFrame === 'undefined') {
      currentIndexRef.current = target;
      setAnimatedIndex(target);
      return;
    }

    const from = currentIndexRef.current;
    const duration = Math.abs(target - from) > 35 ? 520 : 360;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (target - from) * eased;
      currentIndexRef.current = next;
      setAnimatedIndex(next);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        currentIndexRef.current = target;
        setAnimatedIndex(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [evaluation.score]);

  const displayIndex = Math.round(animatedIndex);
  const clampedBar = Math.min(100, Math.max(0, animatedIndex));
  const liveStyle = getLiveSeverityStyle(displayIndex, evaluation.hasRedFlag);

  const handleCopySummary = async () => {
    const summaryText = [
      'NIPAH VIRUS AWARENESS PORTAL — SYMPTOM TRACKER SUMMARY',
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      `Guidance Level: ${evaluation.heading} (${evaluation.score}/100 educational severity index)`,
      `Possible 14-day Exposure History Noted: ${hasExposureContext ? 'Yes' : 'No / Unsure'}`,
      '',
      'CHECKED SYMPTOMS:',
      ...(evaluation.checkedItems.length > 0
        ? evaluation.checkedItems.map((s) => `- ${s.label} [${s.group.toUpperCase()}]`)
        : ['- None selected']),
      '',
      'GUIDANCE SUMMARY:',
      evaluation.primaryAdvice,
      '',
      'NOTICE: Educational symptom tracker only—not a medical diagnosis. Seek professional clinical care for any concerning symptoms.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section className="shade-stage mt-10" aria-labelledby="symptom-tracker-heading">
      <div className="portal-card rounded-2xl p-5 sm:p-8">
        {/* Header + Scenario Presets */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end dark:border-slate-800">
          <div>
            <p className="pt-accent-text inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold tracking-wide">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Clinical Triage Awareness</span>
            </p>
            <h2
              id="symptom-tracker-heading"
              className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              Interactive Symptom Severity Tracker
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              Check off any observed symptoms below to see how systemic, respiratory, and neurological signs map to public-health care advice and household precautions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyExample('early')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Early Fever Example
            </button>
            <button
              type="button"
              onClick={() => applyExample('respiratory')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Respiratory Example
            </button>
            <button
              type="button"
              onClick={() => applyExample('neuro')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-rose-700 transition-opacity hover:opacity-85 dark:text-rose-300"
            >
              Red-Flag Example
            </button>
            <button
              type="button"
              onClick={() => applyExample('clear')}
              className="pt-accent-text inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left: Checkable Symptom Groups + Exposure Toggle */}
          <div className="space-y-5 lg:col-span-7">
            {GROUP_META.map((groupMeta) => {
              const Icon = groupMeta.icon;
              const items = SYMPTOMS.filter((s) => s.group === groupMeta.key);
              return (
                <div key={groupMeta.key} className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                      <Icon className="pt-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{groupMeta.title}</span>
                    </p>
                    <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                      {groupMeta.badge}
                    </span>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {items.map((item) => {
                      const checked = selectedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleSymptom(item.id)}
                          role="checkbox"
                          aria-checked={checked}
                          style={
                            checked
                              ? item.redFlag
                                ? {
                                    backgroundColor: 'rgba(244, 63, 94, 0.14)',
                                    borderColor: 'rgba(244, 63, 94, 0.55)',
                                  }
                                : undefined
                              : {
                                  backgroundColor: 'var(--pt-subcard-bg)',
                                  borderColor: 'var(--pt-card-border)',
                                }
                          }
                          className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                            checked && !item.redFlag ? 'pt-tint-box' : 'hover:opacity-95'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? item.redFlag
                                  ? 'niv-redflag-active-pulse border-rose-600 bg-rose-600 text-white'
                                  : 'border-transparent text-white'
                                : item.redFlag
                                ? 'niv-redflag-pulse border-rose-500/70 bg-white dark:border-rose-400/70 dark:bg-slate-900'
                                : 'border-slate-400 bg-white dark:border-slate-600 dark:bg-slate-900'
                            }`}
                            style={
                              checked && !item.redFlag
                                ? {
                                    backgroundColor: 'var(--pt-accent-strong)',
                                    color: 'var(--pt-accent-contrast)',
                                  }
                                : undefined
                            }
                            aria-hidden="true"
                          >
                            {checked && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                {item.label}
                              </span>
                              {item.redFlag && (
                                <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-1.5 py-0.5 font-mono-tabular text-[10px] font-bold text-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full bg-rose-600 dark:bg-rose-400 ${
                                      checked ? 'animate-ping' : 'animate-pulse'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  Red Flag
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                              {item.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Optional Exposure History Toggle */}
            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setHasExposureContext((v) => !v)}
                role="switch"
                aria-checked={hasExposureContext}
                style={
                  !hasExposureContext
                    ? {
                        backgroundColor: 'var(--pt-subcard-bg)',
                        borderColor: 'var(--pt-card-border)',
                      }
                    : undefined
                }
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                  hasExposureContext ? 'pt-tint-box' : 'hover:opacity-95'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    hasExposureContext
                      ? 'border-transparent'
                      : 'border-slate-400 bg-white dark:border-slate-600 dark:bg-slate-900'
                  }`}
                  style={
                    hasExposureContext
                      ? {
                          backgroundColor: 'var(--pt-accent-strong)',
                          color: 'var(--pt-accent-contrast)',
                        }
                      : undefined
                  }
                  aria-hidden="true"
                >
                  {hasExposureContext && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Include Possible 14-Day Exposure Context
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    Check if symptoms began within 4–14 days of raw palm sap consumption, bat-bitten fruit, close unprotected caregiving, or residence in an active health advisory zone.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Live Severity Meter + Tailored Care Advice */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-5 transition-[border-color,box-shadow] duration-500 ease-out sm:p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: liveStyle.borderTint,
              boxShadow: liveStyle.glow,
            }}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Educational Symptom Severity Index
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                    <span
                      className="font-display text-4xl font-bold tabular-nums transition-colors duration-300 ease-out"
                      style={{ color: liveStyle.color }}
                    >
                      {displayIndex}
                    </span>
                    <span className="font-mono-tabular text-sm text-slate-500 dark:text-slate-400">
                      / 100
                    </span>
                    <span
                      className="rounded-md border px-2 py-0.5 font-mono-tabular text-[11px] font-semibold transition-[color,background-color,border-color] duration-300"
                      style={{
                        color: liveStyle.color,
                        backgroundColor: liveStyle.softBg,
                        borderColor: liveStyle.borderTint,
                      }}
                    >
                      {evaluation.count} {evaluation.count === 1 ? 'sign' : 'signs'} checked
                    </span>
                  </div>
                </div>

                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-[color,background-color,border-color] duration-300"
                  style={{
                    borderColor: liveStyle.borderTint,
                    color: liveStyle.color,
                    backgroundColor: liveStyle.softBg,
                  }}
                >
                  {liveStyle.tier === 'urgent' ? (
                    <AlertOctagon className="h-5 w-5" aria-hidden="true" />
                  ) : liveStyle.tier === 'moderate' ? (
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  ) : liveStyle.tier === 'mild' ? (
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
              </div>

              {/* Segmented Color-Coded Severity Meter */}
              <div className="mt-4">
                <div className="relative h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="absolute inset-0 flex overflow-hidden rounded-full">
                    <div
                      className="h-full border-r border-white/40 dark:border-slate-900/60"
                      style={{ width: '30%', backgroundColor: 'rgba(245, 158, 11, 0.16)' }}
                    />
                    <div
                      className="h-full border-r border-white/40 dark:border-slate-900/60"
                      style={{ width: '30%', backgroundColor: 'rgba(234, 88, 12, 0.16)' }}
                    />
                    <div
                      className="h-full"
                      style={{ width: '40%', backgroundColor: 'rgba(244, 63, 94, 0.16)' }}
                    />
                  </div>

                  <div
                    className="relative h-full overflow-hidden rounded-full transition-[background-color,box-shadow] duration-300 ease-out"
                    style={{
                      width: `${clampedBar}%`,
                      backgroundColor: liveStyle.color,
                      boxShadow: `0 0 12px ${liveStyle.borderTint}`,
                    }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-white/5 via-white/25 to-white/10" />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 dark:bg-slate-950"
                    style={{
                      left: `clamp(8px, ${clampedBar}%, calc(100% - 8px))`,
                      borderColor: liveStyle.color,
                      boxShadow: `0 0 0 3px ${liveStyle.softBg}`,
                    }}
                  />
                </div>

                <div className="mt-2 flex justify-between font-mono-tabular text-[10px]">
                  <span
                    className={
                      liveStyle.tier === 'mild'
                        ? 'font-bold text-amber-600 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    Early Signs
                  </span>
                  <span
                    className={
                      liveStyle.tier === 'moderate'
                        ? 'font-bold text-orange-600 dark:text-orange-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    Prompt Clinic Check
                  </span>
                  <span
                    className={
                      liveStyle.tier === 'urgent'
                        ? 'font-bold text-rose-600 dark:text-rose-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    Urgent Care
                  </span>
                </div>
              </div>

              {/* Active Systems Involved */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-tabular text-[10px] font-semibold ${
                    evaluation.hasSystemic
                      ? 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  Systemic: {evaluation.hasSystemic ? 'Active' : 'None'}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-tabular text-[10px] font-semibold ${
                    evaluation.hasRespiratory
                      ? 'border-orange-500/40 bg-orange-500/15 text-orange-700 dark:text-orange-300'
                      : 'border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  Respiratory: {evaluation.hasRespiratory ? 'Active' : 'None'}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-tabular text-[10px] font-semibold ${
                    evaluation.hasNeuro
                      ? 'border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  Neurological: {evaluation.hasNeuro ? 'Active' : 'None'}
                </span>
              </div>

              {/* Resulting Medical Advice Card (slides in smoothly on tier transition) */}
              <div
                key={evaluation.tier}
                className="niv-advice-slide-in mt-5 rounded-xl border p-4 shadow-xs"
                style={{
                  backgroundColor: 'var(--pt-card-bg)',
                  borderColor: liveStyle.borderTint,
                }}
              >
                <p
                  className="font-display text-base font-bold transition-colors duration-300"
                  style={{ color: liveStyle.color }}
                >
                  {evaluation.heading}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {evaluation.primaryAdvice}
                </p>

                {/* Recommended Next Steps & Precautions */}
                <div className="mt-4 space-y-2 border-t border-slate-200 pt-3.5 dark:border-slate-700/70">
                  <p className="flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    <ClipboardCheck className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                    <span>Corresponding Advice & Household Safety</span>
                  </p>
                  {evaluation.householdTips.map((tip) => (
                    <div
                      key={tip}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="pt-accent-text mt-0.5 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>

                {/* What to Tell Your Clinician */}
                <div
                  className="mt-4 rounded-xl border p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                  style={{
                    backgroundColor: 'var(--pt-subcard-bg)',
                    borderColor: 'var(--pt-card-border)',
                  }}
                >
                  <p className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                    <PhoneCall className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                    <span>Note for Healthcare Evaluation</span>
                  </p>
                  <p className="mt-1">{evaluation.doctorNote}</p>
                </div>
              </div>
            </div>

            {/* Bottom Actions & Non-Diagnostic Disclaimer */}
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700/70">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="pt-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied Symptom Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Summary for Doctor</span>
                    </>
                  )}
                </button>
                <Link
                  to="/diagnosis-research"
                  className="pt-accent-text inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                >
                  <span>How Doctors Test (RT-PCR)</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Educational awareness tool only—cannot diagnose Nipah virus or replace medical triage. Seek immediate emergency care for confusion, drowsiness, seizures, or difficulty breathing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
