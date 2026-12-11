import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  MapPin,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

type RegionKey = 'non_endemic' | 'bat_belt' | 'historical_zone' | 'active_advisory';
type BatProximityKey = 'none' | 'occasional' | 'roost_nearby';
type FoodPracticeKey = 'safe_food' | 'unwashed_fallen' | 'raw_sap_bitten';
type LivestockKey = 'none' | 'protected_farm' | 'unprotected_sick';
type ContactKey = 'none' | 'unprotected_care';

interface OptionItem<T extends string> {
  value: T;
  label: string;
  detail: string;
  points: number;
}

const REGION_OPTIONS: OptionItem<RegionKey>[] = [
  {
    value: 'non_endemic',
    label: 'Non-endemic region',
    detail: 'No recorded Pteropus fruit bat Nipah spillover history',
    points: 5,
  },
  {
    value: 'bat_belt',
    label: 'South / SE Asia bat belt',
    detail: 'Pteropus habitat zone with no current public-health alert',
    points: 15,
  },
  {
    value: 'historical_zone',
    label: 'Historically affected corridor',
    detail: 'Areas with prior outbreaks (e.g., Kerala, West Bengal, Bangladesh)',
    points: 25,
  },
  {
    value: 'active_advisory',
    label: 'Active public-health advisory',
    detail: 'District under active surveillance or containment notice',
    points: 35,
  },
];

const BAT_OPTIONS: OptionItem<BatProximityKey>[] = [
  {
    value: 'none',
    label: 'No nearby roosts',
    detail: 'No known bat colonies near home or school',
    points: 0,
  },
  {
    value: 'occasional',
    label: 'Occasional foraging',
    detail: 'Fruit bats seen seasonally near gardens or trees',
    points: 10,
  },
  {
    value: 'roost_nearby',
    label: 'Dense roost / orchard',
    detail: 'Living beside large Pteropus roosts or dense fruiting trees',
    points: 20,
  },
];

const FOOD_OPTIONS: OptionItem<FoodPracticeKey>[] = [
  {
    value: 'safe_food',
    label: 'Washed, peeled & boiled',
    detail: 'Avoids raw date palm sap and discards fallen/bitten fruit',
    points: 0,
  },
  {
    value: 'unwashed_fallen',
    label: 'Unwashed / ground fruit',
    detail: 'Occasionally eats unwashed orchard or windfall fruit',
    points: 15,
  },
  {
    value: 'raw_sap_bitten',
    label: 'Raw date palm sap / bitten fruit',
    detail: 'Consumes unboiled sap or partially eaten orchard fruit',
    points: 25,
  },
];

const LIVESTOCK_OPTIONS: OptionItem<LivestockKey>[] = [
  {
    value: 'none',
    label: 'No pig / livestock contact',
    detail: 'No routine contact with farm pigs or open livestock sheds',
    points: 0,
  },
  {
    value: 'protected_farm',
    label: 'Fenced & sheltered farm',
    detail: 'Works around livestock away from fruit bat roost trees',
    points: 5,
  },
  {
    value: 'unprotected_sick',
    label: 'Sick pigs / open roost pens',
    detail: 'Unprotected handling of unwell pigs beneath bat-visited trees',
    points: 15,
  },
];

const CONTACT_OPTIONS: OptionItem<ContactKey>[] = [
  {
    value: 'none',
    label: 'No high-risk contact (14 days)',
    detail: 'No unprotected care for acute fever or encephalitis patients',
    points: 0,
  },
  {
    value: 'unprotected_care',
    label: 'Unprotected close caregiving',
    detail: 'Close care without mask/gloves for severe fever in an alert zone',
    points: 20,
  },
];

interface LiveTierStyle {
  tier: 'low' | 'moderate' | 'elevated';
  shortLabel: string;
  color: string;
  softBg: string;
  borderTint: string;
  glow: string;
}

function getLiveTierStyle(scoreValue: number): LiveTierStyle {
  if (scoreValue >= 56) {
    return {
      tier: 'elevated',
      shortLabel: 'Elevated',
      color: '#f43f5e',
      softBg: 'rgba(244, 63, 94, 0.14)',
      borderTint: 'rgba(244, 63, 94, 0.42)',
      glow: '0 0 22px rgba(244, 63, 94, 0.18)',
    };
  }
  if (scoreValue >= 26) {
    return {
      tier: 'moderate',
      shortLabel: 'Moderate',
      color: '#f59e0b',
      softBg: 'rgba(245, 158, 11, 0.14)',
      borderTint: 'rgba(245, 158, 11, 0.4)',
      glow: '0 0 20px rgba(245, 158, 11, 0.16)',
    };
  }
  return {
    tier: 'low',
    shortLabel: 'Low',
    color: '#10b981',
    softBg: 'rgba(16, 185, 129, 0.13)',
    borderTint: 'rgba(16, 185, 129, 0.36)',
    glow: '0 0 18px rgba(16, 185, 129, 0.15)',
  };
}

export function RegionalRiskCalculator() {
  const [region, setRegion] = useState<RegionKey>('bat_belt');
  const [batProximity, setBatProximity] = useState<BatProximityKey>('occasional');
  const [foodPractice, setFoodPractice] = useState<FoodPracticeKey>('safe_food');
  const [livestock, setLivestock] = useState<LivestockKey>('none');
  const [contact, setContact] = useState<ContactKey>('none');
  const [copiedReport, setCopiedReport] = useState(false);
  const [downloadedReport, setDownloadedReport] = useState(false);
  const [showReportPreview, setShowReportPreview] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedBreakdownPts, setAnimatedBreakdownPts] = useState<number[]>([0, 0, 0, 0, 0]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const currentScoreRef = useRef(0);
  const currentBreakdownRef = useRef<number[]>([0, 0, 0, 0, 0]);

  const assessment = useMemo(() => {
    const rPts = REGION_OPTIONS.find((o) => o.value === region)?.points ?? 0;
    const bPts = BAT_OPTIONS.find((o) => o.value === batProximity)?.points ?? 0;
    const fPts = FOOD_OPTIONS.find((o) => o.value === foodPractice)?.points ?? 0;
    const lPts = LIVESTOCK_OPTIONS.find((o) => o.value === livestock)?.points ?? 0;
    const cPts = CONTACT_OPTIONS.find((o) => o.value === contact)?.points ?? 0;

    const rawTotal = rPts + bPts + fPts + lPts + cPts;
    const score = Math.min(100, rawTotal);

    let tier: 'low' | 'moderate' | 'elevated' = 'low';
    let label = 'Low Awareness Index';
    let summary =
      'Current regional and behavioral indicators align with low spillover exposure. Maintain routine food hygiene and handwashing habits.';
    let accentColor = '#10b981';

    if (score >= 56) {
      tier = 'elevated';
      label = 'Elevated Exposure Awareness';
      summary =
        'Multiple regional and exposure pathways overlap. Immediately avoid raw sap or windfall fruit, pause unprotected contact, and follow local health department guidance.';
      accentColor = '#f43f5e';
    } else if (score >= 26) {
      tier = 'moderate';
      label = 'Moderate Spillover Awareness';
      summary =
        'Some environmental or food-pathway factors are present. Tightening fruit washing, boiling sap, and wildlife separation substantially lowers risk.';
      accentColor = '#f59e0b';
    }

    const actions: string[] = [];
    if (foodPractice !== 'safe_food') {
      actions.push(
        'Stop consuming raw date palm sap and discard any windfall or bat-scratched fruit immediately.'
      );
    } else {
      actions.push('Continue washing intact fruits thoroughly under clean water and peeling before eating.');
    }

    if (batProximity === 'roost_nearby' || region === 'historical_zone' || region === 'active_advisory') {
      actions.push(
        'Cover outdoor collection pots with bamboo skirts and keep domestic pets away from fallen orchard produce.'
      );
    }

    if (livestock === 'unprotected_sick') {
      actions.push(
        'Wear gloves and protective eyewear around livestock, and report unusual pig respiratory illness to veterinary authorities.'
      );
    }

    if (contact === 'unprotected_care') {
      actions.push(
        'Monitor closely for fever, cough, or confusion for 14 days and contact your district health helpline for guidance.'
      );
    } else {
      actions.push(
        'Follow hand hygiene with soap and water after outdoor gardening or visiting crowded clinics.'
      );
    }

    const breakdown = [
      { name: 'Geographic Context', pts: rPts, max: 35 },
      { name: 'Food & Sap Hygiene', pts: fPts, max: 25 },
      { name: 'Bat Roost Proximity', pts: bPts, max: 20 },
      { name: 'Close Contact (14d)', pts: cPts, max: 20 },
      { name: 'Livestock Interface', pts: lPts, max: 15 },
    ];

    return { score, tier, label, summary, accentColor, actions, breakdown };
  }, [region, batProximity, foodPractice, livestock, contact]);

  useEffect(() => {
    if (
      region !== 'bat_belt' ||
      batProximity !== 'occasional' ||
      foodPractice !== 'safe_food' ||
      livestock !== 'none' ||
      contact !== 'none'
    ) {
      setHasEnteredView(true);
    }
  }, [region, batProximity, foodPractice, livestock, contact]);

  useEffect(() => {
    if (typeof window === 'undefined' || hasEnteredView) return;

    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  useEffect(() => {
    if (!hasEnteredView) return;

    const targetScore = assessment.score;
    const targetBreakdown = assessment.breakdown.map((b) => b.pts);

    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof requestAnimationFrame === 'undefined') {
      currentScoreRef.current = targetScore;
      currentBreakdownRef.current = targetBreakdown;
      setAnimatedScore(targetScore);
      setAnimatedBreakdownPts(targetBreakdown);
      return;
    }

    const fromScore = currentScoreRef.current;
    const fromBreakdown = [...currentBreakdownRef.current];
    const delta = Math.abs(targetScore - fromScore);
    const duration = delta > 40 ? 640 : delta > 15 ? 500 : 380;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      const nextScore = fromScore + (targetScore - fromScore) * eased;
      const nextBreakdown = targetBreakdown.map(
        (targetPt, idx) => (fromBreakdown[idx] ?? 0) + (targetPt - (fromBreakdown[idx] ?? 0)) * eased
      );

      currentScoreRef.current = nextScore;
      currentBreakdownRef.current = nextBreakdown;
      setAnimatedScore(nextScore);
      setAnimatedBreakdownPts(nextBreakdown);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        currentScoreRef.current = targetScore;
        currentBreakdownRef.current = targetBreakdown;
        setAnimatedScore(targetScore);
        setAnimatedBreakdownPts(targetBreakdown);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [assessment.score, assessment.breakdown, hasEnteredView]);

  const displayScore = Math.round(animatedScore);
  const clampedProgress = Math.min(100, Math.max(0, animatedScore));
  const liveTierStyle = getLiveTierStyle(displayScore);

  const reportText = useMemo(() => {
    const rLabel = REGION_OPTIONS.find((o) => o.value === region)?.label ?? '';
    const bLabel = BAT_OPTIONS.find((o) => o.value === batProximity)?.label ?? '';
    const fLabel = FOOD_OPTIONS.find((o) => o.value === foodPractice)?.label ?? '';
    const lLabel = LIVESTOCK_OPTIONS.find((o) => o.value === livestock)?.label ?? '';
    const cLabel = CONTACT_OPTIONS.find((o) => o.value === contact)?.label ?? '';
    const today = new Date().toISOString().slice(0, 10);

    return [
      'NIPAH VIRUS AWARENESS PORTAL — FAMILY PREPAREDNESS SUMMARY',
      `Generated: ${today}`,
      'Created by Pishari Nakul',
      '------------------------------------------------------------',
      `Spillover Awareness Score: ${assessment.score} / 100 (${assessment.label})`,
      `Summary: ${assessment.summary}`,
      '',
      'SELECTED REGIONAL & EXPOSURE FACTORS:',
      `- Regional Corridor: ${rLabel}`,
      `- Fruit Bat Habitat Proximity: ${bLabel}`,
      `- Food & Date Palm Sap Habits: ${fLabel}`,
      `- Pig / Livestock Contact: ${lLabel}`,
      `- Close Caregiving Exposure (14d): ${cLabel}`,
      '',
      'FACTOR CONTRIBUTION BREAKDOWN:',
      ...assessment.breakdown.map((b) => `- ${b.name}: ${b.pts} / ${b.max}`),
      '',
      'TAILORED FAMILY PREPAREDNESS PRECAUTIONS:',
      ...assessment.actions.map((a, idx) => `${idx + 1}. ${a}`),
      '',
      'PUBLIC HEALTH NOTICE:',
      'This summary is an educational preparedness estimator only and does not diagnose Nipah virus or replace medical evaluation. Contact a qualified doctor or local health department if fever, cough, headache, or neurological symptoms develop.',
    ].join('\n');
  }, [assessment, region, batProximity, foodPractice, livestock, contact]);

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2400);
      return;
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = reportText;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopiedReport(true);
        setTimeout(() => setCopiedReport(false), 2400);
      } catch {
        setShowReportPreview(true);
      }
    }
  };

  const handleDownloadReport = () => {
    try {
      const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'nipah-family-preparedness-summary.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDownloadedReport(true);
      setTimeout(() => setDownloadedReport(false), 2400);
    } catch {
      setShowReportPreview(true);
    }
  };

  const applyPreset = (preset: 'baseline' | 'harvest' | 'outbreak') => {
    if (preset === 'baseline') {
      setRegion('non_endemic');
      setBatProximity('none');
      setFoodPractice('safe_food');
      setLivestock('none');
      setContact('none');
    } else if (preset === 'harvest') {
      setRegion('historical_zone');
      setBatProximity('roost_nearby');
      setFoodPractice('unwashed_fallen');
      setLivestock('protected_farm');
      setContact('none');
    } else {
      setRegion('active_advisory');
      setBatProximity('roost_nearby');
      setFoodPractice('raw_sap_bitten');
      setLivestock('none');
      setContact('unprotected_care');
    }
  };

  return (
    <section ref={sectionRef} className="shade-stage mt-14" aria-labelledby="risk-calc-heading">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        {/* Header & Presets */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end dark:border-slate-800">
          <div>
            <p className="pt-accent-text inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold tracking-wide">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Public-Health Estimator</span>
            </p>
            <h2
              id="risk-calc-heading"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              Nipah Virus Regional Risk Assessment Calculator
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Select regional setting, bat habitat proximity, and everyday food or contact habits to see how documented spillover factors combine—and which precautions lower exposure fastest.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset('baseline')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Safe Urban Preset
            </button>
            <button
              type="button"
              onClick={() => applyPreset('harvest')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Orchard Season Preset
            </button>
            <button
              type="button"
              onClick={() => applyPreset('outbreak')}
              style={{ backgroundColor: 'var(--pt-subcard-bg)', borderColor: 'var(--pt-card-border)' }}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 dark:text-slate-200"
            >
              Alert Zone Preset
            </button>
            <button
              type="button"
              onClick={() => applyPreset('baseline')}
              aria-label="Reset calculator"
              className="pt-accent-text inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main 2-column Interactive Grid */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Left: 5 Factor Inputs */}
          <div className="space-y-5 lg:col-span-7">
            {/* 1. Region */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                <MapPin className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                <span>1. Regional Corridor & Surveillance Status</span>
              </label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {REGION_OPTIONS.map((opt) => {
                  const active = region === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRegion(opt.value)}
                      aria-pressed={active}
                      style={{
                        backgroundColor: active ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                        borderColor: active ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                      }}
                      className="rounded-xl border p-3 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </span>
                        <span className="pt-accent-text font-mono-tabular text-[11px] font-semibold">
                          +{opt.points}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                        {opt.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Bat Proximity */}
            <div>
              <p className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                2. Pteropus Fruit Bat Habitat Proximity
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {BAT_OPTIONS.map((opt) => {
                  const active = batProximity === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setBatProximity(opt.value)}
                      aria-pressed={active}
                      style={{
                        backgroundColor: active ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                        borderColor: active ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                      }}
                      className="rounded-xl border p-3 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </span>
                        <span className="pt-accent-text font-mono-tabular text-[11px] font-semibold">
                          +{opt.points}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                        {opt.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Food & Sap Practices */}
            <div>
              <p className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                3. Raw Sap & Orchard Fruit Habits
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {FOOD_OPTIONS.map((opt) => {
                  const active = foodPractice === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFoodPractice(opt.value)}
                      aria-pressed={active}
                      style={{
                        backgroundColor: active ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                        borderColor: active ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                      }}
                      className="rounded-xl border p-3 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </span>
                        <span className="pt-accent-text font-mono-tabular text-[11px] font-semibold">
                          +{opt.points}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                        {opt.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 & 5 Compact Row */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                  4. Pig / Livestock Contact
                </p>
                <div className="mt-2 space-y-2">
                  {LIVESTOCK_OPTIONS.map((opt) => {
                    const active = livestock === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setLivestock(opt.value)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                          borderColor: active ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors"
                      >
                        <span className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                          {opt.label}
                        </span>
                        <span className="pt-accent-text font-mono-tabular text-[11px] font-semibold">
                          +{opt.points}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
                  5. Close Caregiving Exposure
                </p>
                <div className="mt-2 space-y-2">
                  {CONTACT_OPTIONS.map((opt) => {
                    const active = contact === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setContact(opt.value)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                          borderColor: active ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                        }}
                        className="flex w-full items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors"
                      >
                        <div>
                          <p className="font-display text-xs font-semibold text-slate-900 dark:text-white">
                            {opt.label}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                            {opt.detail}
                          </p>
                        </div>
                        <span className="pt-accent-text shrink-0 font-mono-tabular text-[11px] font-semibold">
                          +{opt.points}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Score Output & Guidance */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-5 transition-[border-color,box-shadow] duration-500 ease-out sm:p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: hasEnteredView ? liveTierStyle.borderTint : 'var(--pt-card-border)',
              boxShadow: hasEnteredView ? liveTierStyle.glow : 'none',
            }}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Computed Spillover Awareness Score
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                    <span
                      className="font-display text-4xl font-bold tabular-nums transition-colors duration-300 ease-out"
                      style={{ color: liveTierStyle.color }}
                    >
                      {displayScore}
                    </span>
                    <span className="font-mono-tabular text-sm text-slate-500 dark:text-slate-400">
                      / 100
                    </span>
                    <span
                      className="rounded-md border px-2 py-0.5 font-mono-tabular text-[11px] font-semibold tracking-wide transition-[color,background-color,border-color] duration-300 ease-out"
                      style={{
                        color: liveTierStyle.color,
                        backgroundColor: liveTierStyle.softBg,
                        borderColor: liveTierStyle.borderTint,
                      }}
                    >
                      {liveTierStyle.shortLabel}
                    </span>
                  </div>
                </div>

                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-[color,background-color,border-color,transform] duration-300 ease-out"
                  style={{
                    borderColor: liveTierStyle.borderTint,
                    color: liveTierStyle.color,
                    backgroundColor: liveTierStyle.softBg,
                  }}
                >
                  {liveTierStyle.tier === 'low' ? (
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  ) : liveTierStyle.tier === 'moderate' ? (
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
              </div>

              {/* Color-Coded Risk Meter Bar */}
              <div className="mt-5">
                <div className="relative h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                  {/* Segmented risk zone track */}
                  <div className="absolute inset-0 flex overflow-hidden rounded-full">
                    <div
                      className="h-full border-r border-white/40 dark:border-slate-900/60"
                      style={{ width: '26%', backgroundColor: 'rgba(16, 185, 129, 0.16)' }}
                    />
                    <div
                      className="h-full border-r border-white/40 dark:border-slate-900/60"
                      style={{ width: '30%', backgroundColor: 'rgba(245, 158, 11, 0.16)' }}
                    />
                    <div
                      className="h-full"
                      style={{ width: '44%', backgroundColor: 'rgba(244, 63, 94, 0.16)' }}
                    />
                  </div>

                  {/* Animated active progress bar */}
                  <div
                    className="relative h-full overflow-hidden rounded-full transition-[background-color,box-shadow] duration-300 ease-out"
                    style={{
                      width: `${clampedProgress}%`,
                      backgroundColor: liveTierStyle.color,
                      boxShadow: `0 0 12px ${liveTierStyle.borderTint}`,
                    }}
                  >
                    <div className="h-full w-full bg-gradient-to-r from-white/5 via-white/25 to-white/10" />
                  </div>

                  {/* Smooth sliding indicator thumb */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 ease-out dark:bg-slate-950"
                    style={{
                      left: `clamp(8px, ${clampedProgress}%, calc(100% - 8px))`,
                      borderColor: liveTierStyle.color,
                      boxShadow: `0 0 0 3px ${liveTierStyle.softBg}`,
                    }}
                  />
                </div>

                <div className="mt-2 flex justify-between font-mono-tabular text-[10px]">
                  <span
                    className="transition-colors duration-300"
                    style={{
                      color: liveTierStyle.tier === 'low' ? '#10b981' : undefined,
                      fontWeight: liveTierStyle.tier === 'low' ? 700 : 500,
                    }}
                  >
                    <span className={liveTierStyle.tier === 'low' ? '' : 'text-slate-500 dark:text-slate-400'}>
                      0–25 · Low
                    </span>
                  </span>
                  <span
                    className="transition-colors duration-300"
                    style={{
                      color: liveTierStyle.tier === 'moderate' ? '#f59e0b' : undefined,
                      fontWeight: liveTierStyle.tier === 'moderate' ? 700 : 500,
                    }}
                  >
                    <span className={liveTierStyle.tier === 'moderate' ? '' : 'text-slate-500 dark:text-slate-400'}>
                      26–55 · Moderate
                    </span>
                  </span>
                  <span
                    className="transition-colors duration-300"
                    style={{
                      color: liveTierStyle.tier === 'elevated' ? '#f43f5e' : undefined,
                      fontWeight: liveTierStyle.tier === 'elevated' ? 700 : 500,
                    }}
                  >
                    <span className={liveTierStyle.tier === 'elevated' ? '' : 'text-slate-500 dark:text-slate-400'}>
                      56+ · Elevated
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p
                  className="font-display text-base font-bold transition-colors duration-300 ease-out"
                  style={{ color: liveTierStyle.color }}
                >
                  {assessment.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {assessment.summary}
                </p>
              </div>

              {/* Factor Weight Breakdown */}
              <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                <p className="font-mono-tabular text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Score Contribution by Factor
                </p>
                {assessment.breakdown.map((item, idx) => {
                  const currentPts = animatedBreakdownPts[idx] ?? 0;
                  const displayPts = Math.round(currentPts);
                  const pct = Math.min(100, Math.max(0, (currentPts / item.max) * 100));
                  const ratio = currentPts / item.max;
                  const barColor =
                    ratio >= 0.7 ? '#f43f5e' : ratio >= 0.35 ? '#f59e0b' : '#10b981';

                  return (
                    <div key={item.name} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {item.name}
                        </span>
                        <span className="font-mono-tabular text-slate-500 tabular-nums dark:text-slate-400">
                          {displayPts} / {item.max}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full transition-[background-color] duration-300 ease-out"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: barColor,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tailored Educational Precautions */}
              <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                <p className="font-mono-tabular text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Tailored Public-Health Precautions
                </p>
                {assessment.actions.map((act) => (
                  <div key={act} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="pt-accent-text mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Family Preparedness Export + Footer Disclaimer & Quick Links */}
            <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700/70">
              <p className="font-mono-tabular text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                Save for Family Preparedness
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="pt-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                >
                  {copiedReport ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied Report</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadReport}
                  style={{
                    backgroundColor: 'var(--pt-card-bg)',
                    borderColor: 'var(--pt-card-border)',
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold text-slate-800 transition-opacity hover:opacity-90 dark:text-slate-100"
                >
                  {downloadedReport ? (
                    <>
                      <Check className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                      <span>Downloaded .txt</span>
                    </>
                  ) : (
                    <>
                      <Download className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download (.txt)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowReportPreview((v) => !v)}
                  aria-expanded={showReportPreview}
                  style={{
                    backgroundColor: showReportPreview ? 'var(--pt-tint-bg)' : 'var(--pt-card-bg)',
                    borderColor: showReportPreview ? 'var(--pt-tint-border)' : 'var(--pt-card-border)',
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-90 dark:text-slate-200"
                >
                  <FileText className="pt-accent-text h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showReportPreview ? 'Hide Report' : 'Preview Report'}</span>
                </button>
              </div>

              {showReportPreview && (
                <pre
                  style={{
                    backgroundColor: 'var(--pt-card-bg)',
                    borderColor: 'var(--pt-card-border)',
                  }}
                  className="mt-3 max-h-48 overflow-auto rounded-xl border p-3 font-mono-tabular text-[11px] leading-relaxed whitespace-pre-wrap text-slate-700 dark:text-slate-200"
                >
                  {reportText}
                </pre>
              )}

              <p className="mt-4 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Educational estimator only—does not diagnose infection or replace medical assessment. Seek qualified clinical care for fever or neurological symptoms.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Link
                  to="/prevention"
                  className="pt-accent-text inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                >
                  <span>Prevention Checklist</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/signs-symptoms"
                  className="pt-accent-text inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                >
                  <span>Symptom Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
