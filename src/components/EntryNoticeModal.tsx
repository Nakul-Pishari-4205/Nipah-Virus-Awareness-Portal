import { useEffect } from 'react';
import { BookOpen, CheckCircle2, Globe, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../data/translations';

interface EntryNoticeModalProps {
  open: boolean;
  onAcknowledge: () => void;
}

const ENTRY_COPY = {
  kicker: {
    en: 'IMPORTANT PUBLIC HEALTH EDUCATION NOTICE',
    hi: 'महत्वपूर्ण जन-स्वास्थ्य शिक्षा सूचना',
    te: 'ముఖ్యమైన ప్రజారోగ్య విద్యా ప్రకటన',
  },
  title: {
    en: 'Welcome to the Nipah Virus Awareness Portal',
    hi: 'निपाह वायरस जागरूकता पोर्टल में आपका स्वागत है',
    te: 'నిపా వైరస్ అవగాహన పోర్టల్‌కు స్వాగతం',
  },
  lead: {
    en: 'Before exploring this website, please review the educational purpose and official reference sources of this initiative:',
    hi: 'इस वेबसाइट को देखने से पहले, कृपया इस पहल के शैक्षिक उद्देश्य और आधिकारिक स्रोतों की जानकारी पढ़ लें:',
    te: 'ఈ వెబ్‌సైట్‌ను చూడటానికి ముందు, దయచేసి ఈ విద్యా ప్రాజెక్ట్ ఉద్దేశ్యం మరియు అధికారిక ఆధారాలను చదవండి:',
  },
  sourcesTitle: {
    en: 'Evidence-Based Public Health Education',
    hi: 'आधिकारिक अभिलेखों पर आधारित जन-स्वास्थ्य शिक्षा',
    te: 'అధికారిక రికార్డుల ఆధారిత ప్రజారోగ్య విద్య',
  },
  sourcesText: {
    en: 'All scientific summaries, transmission pathways, prevention checklists, and historical timelines on this portal are compiled strictly for public-health awareness from official WHO, CDC, NCDC India, and MoHFW records.',
    hi: 'इस पोर्टल पर दी गई सभी वैज्ञानिक जानकारी, संक्रमण चक्र, रोकथाम मार्गदर्शिका और ऐतिहासिक विवरण केवल जन-स्वास्थ्य जागरूकता के लिए WHO, CDC, NCDC भारत और MoHFW के आधिकारिक अभिलेखों पर आधारित हैं।',
    te: 'ఈ పోర్టల్‌లోని శాస్త్రీయ వివరాలు, వ్యాప్తి చక్రాలు, నివారణ సూచనలు మరియు చారిత్రక సమాచారం కేవలం ప్రజారోగ్య అవగాహన కోసం WHO, CDC, NCDC మరియు MoHFW అధికారిక రికార్డుల ఆధారంగా రూపొందించబడ్డాయి.',
  },
  personalTitle: {
    en: 'Personal Independent Educational Project',
    hi: 'व्यक्तिगत एवं स्वतंत्र शैक्षिक परियोजना',
    te: 'వ్యక్తిగత స్వతంత్ర విద్యా ప్రాజెక్ట్',
  },
  personalText: {
    en: 'This website is a personal educational initiative created by Pishari Nakul for students, teachers, families, and communities. It is not an official government portal, medical diagnosis tool, clinical service, or treatment recommendation platform.',
    hi: 'यह वेबसाइट पिशारी नकुल द्वारा छात्रों, शिक्षकों, परिवारों और समुदाय के लिए बनाई गई एक व्यक्तिगत शैक्षिक पहल है। यह कोई आधिकारिक सरकारी वेबसाइट, चिकित्सा निदान प्रणाली या उपचार सेवा नहीं है।',
    te: 'ఈ వెబ్‌సైట్ విద్యార్థులు, ఉపాధ్యాయులు, కుటుంబాలు మరియు ప్రజల కోసం పిషారి నకుల్ రూపొందించిన వ్యక్తిగత విద్యా ప్రాజెక్ట్. ఇది అధికారిక ప్రభుత్వ వెబ్‌సైట్, వైద్య నిర్ధారణ లేదా చికిత్స సేవ కాదు.',
  },
  medicalNote: {
    en: 'For any health symptoms or clinical guidance, please consult qualified healthcare professionals or your local health department.',
    hi: 'किसी भी स्वास्थ्य लक्षण या चिकित्सा सलाह के लिए कृपया योग्य चिकित्सक या स्थानीय स्वास्थ्य विभाग से संपर्क करें।',
    te: 'ఏవైనా ఆరోగ్య లక్షణాలు లేదా వైద్య సలహా కోసం దయచేసి అర్హత కలిగిన వైద్యులను లేదా స్థానిక ఆరోగ్య శాఖను సంప్రదించండి.',
  },
  cta: {
    en: 'I Understand — Enter Portal',
    hi: 'मैं समझ गया / समझ गई — पोर्टल में प्रवेश करें',
    te: 'నాకు అర్థమైంది — పోర్టల్‌లోకి ప్రవేశించండి',
  },
};

export function EntryNoticeModal({ open, onAcknowledge }: EntryNoticeModalProps) {
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-xl sm:p-6"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.78)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-notice-heading"
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--pt-card-bg, #fff2f4)',
          borderColor: 'var(--pt-accent-strong, #e11d48)',
        }}
      >
        {/* Top Accent Strip */}
        <div
          className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3.5 sm:px-6 sm:py-4"
          style={{
            backgroundColor: 'var(--pt-header-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <div className="flex items-center gap-2">
            <ShieldAlert className="pt-accent-text h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="pt-accent-text font-mono-tabular text-xs font-bold tracking-wider">
              {t(ENTRY_COPY.kicker)}
            </span>
          </div>

          <div
            className="flex items-center gap-1 rounded-lg border p-0.5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
            role="group"
            aria-label="Notice language"
          >
            <Globe className="pt-accent-text ml-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                style={
                  lang === opt.code
                    ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                    : undefined
                }
                className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                  lang === opt.code
                    ? 'shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {opt.nativeName}
              </button>
            ))}
          </div>
        </div>

        {/* Main Body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:space-y-5 sm:p-7">
          <div>
            <h1
              id="entry-notice-heading"
              className="font-display text-xl font-bold text-slate-900 sm:text-3xl dark:text-white"
            >
              {t(ENTRY_COPY.title)}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {t(ENTRY_COPY.lead)}
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="pt-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {t(ENTRY_COPY.sourcesTitle)}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t(ENTRY_COPY.sourcesText)}
              </p>
            </div>

            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="pt-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {t(ENTRY_COPY.personalTitle)}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t(ENTRY_COPY.personalText)}
              </p>
            </div>
          </div>

          <div
            className="flex items-start gap-2.5 rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--pt-tint-bg)',
              borderColor: 'var(--pt-tint-border)',
            }}
          >
            <CheckCircle2 className="pt-accent-text mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-100">
              {t(ENTRY_COPY.medicalNote)}
            </p>
          </div>
        </div>

        {/* Sticky Bottom CTA Footer */}
        <div
          className="flex shrink-0 flex-col-reverse items-center justify-between gap-2.5 border-t px-4 py-3.5 sm:flex-row sm:gap-3 sm:px-7 sm:py-4"
          style={{
            backgroundColor: 'var(--pt-header-bg)',
            borderColor: 'var(--pt-card-border)',
          }}
        >
          <p className="text-center text-xs font-semibold text-slate-700 sm:text-left dark:text-slate-200">
            Created by Pishari Nakul · Learn. Understand. Stay Informed.
          </p>
          <button
            type="button"
            onClick={onAcknowledge}
            className="pt-btn-primary w-full rounded-xl px-6 py-2.5 text-sm font-bold shadow-md transition-transform hover:-translate-y-0.5 sm:w-auto sm:py-3"
          >
            {t(ENTRY_COPY.cta)}
          </button>
        </div>
      </div>
    </div>
  );
}
