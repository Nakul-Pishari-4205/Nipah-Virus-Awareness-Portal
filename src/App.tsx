import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { LearningProgressProvider, useLearningProgress } from './context/LearningProgressContext';
import { getPageThemeByPath } from './data/pageThemes';
import { initPortal3DMotion } from './utils/scroll3d';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { GlossaryModal } from './components/GlossaryModal';
import { EntryNoticeModal } from './components/EntryNoticeModal';
import { PageMenuDrawer } from './components/PageMenuDrawer';
import { ScrollProgressAndTop } from './components/ScrollProgressAndTop';
import { HomePage } from './pages/HomePage';

const IntroductionPage = lazy(() =>
  import('./pages/IntroductionPage').then((m) => ({ default: m.IntroductionPage }))
);
const TransmissionPage = lazy(() =>
  import('./pages/TransmissionPage').then((m) => ({ default: m.TransmissionPage }))
);
const SymptomsPage = lazy(() =>
  import('./pages/SymptomsPage').then((m) => ({ default: m.SymptomsPage }))
);
const PreventionPage = lazy(() =>
  import('./pages/PreventionPage').then((m) => ({ default: m.PreventionPage }))
);
const DiagnosisResearchPage = lazy(() =>
  import('./pages/DiagnosisResearchPage').then((m) => ({ default: m.DiagnosisResearchPage }))
);
const IndiaPage = lazy(() =>
  import('./pages/IndiaPage').then((m) => ({ default: m.IndiaPage }))
);
const GlobalHistoryPage = lazy(() =>
  import('./pages/GlobalHistoryPage').then((m) => ({ default: m.GlobalHistoryPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const QuizPage = lazy(() =>
  import('./pages/QuizPage').then((m) => ({ default: m.QuizPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class PortalErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#fff2f4] p-6 text-slate-900 dark:bg-[#050914] dark:text-slate-100">
          <div className="max-w-md rounded-2xl border border-rose-500/30 bg-white p-6 text-center shadow-lg dark:bg-[#0b1325]">
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Nipah Virus Awareness Portal
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Something interrupted rendering: {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Reload Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function PageLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4 py-16">
      <div
        className="flex items-center gap-3 rounded-xl border px-5 py-3 text-sm font-medium shadow-sm"
        style={{
          backgroundColor: 'var(--pt-card-bg)',
          borderColor: 'var(--pt-card-border)',
          color: 'var(--pt-accent)',
        }}
      >
        <span
          className="h-2.5 w-2.5 animate-pulse rounded-full"
          style={{ backgroundColor: 'var(--pt-accent-strong)' }}
        />
        <span>Loading educational section…</span>
      </div>
    </div>
  );
}

function PortalLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState<boolean>(true);
  const location = useLocation();
  const pageTheme = getPageThemeByPath(location.pathname);
  const mainRef = useRef<HTMLElement>(null);
  const { markVisited } = useLearningProgress();

  const handleAcknowledgeNotice = () => {
    setNoticeOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    markVisited(location.pathname);
    return initPortal3DMotion(mainRef.current);
  }, [location.pathname]);

  return (
    <div
      data-page-theme={pageTheme.key}
      className="page-themed-canvas flex min-h-screen flex-col overflow-x-clip text-slate-900 transition-colors duration-200 dark:text-slate-100"
    >
      <ScrollProgressAndTop />
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />
      <main ref={mainRef} className="flex-1">
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/introduction" element={<IntroductionPage />} />
            <Route path="/causes-transmission" element={<TransmissionPage />} />
            <Route path="/signs-symptoms" element={<SymptomsPage />} />
            <Route path="/prevention" element={<PreventionPage />} />
            <Route path="/diagnosis-research" element={<DiagnosisResearchPage />} />
            <Route path="/nipah-in-india" element={<IndiaPage />} />
            <Route path="/global-history" element={<GlobalHistoryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer onOpenNotice={() => setNoticeOpen(true)} />
      <EntryNoticeModal open={noticeOpen} onAcknowledge={handleAcknowledgeNotice} />
      <PageMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <PortalErrorBoundary>
      <ThemeProvider>
        <LearningProgressProvider>
          <LanguageProvider>
            <BrowserRouter>
              <PortalLayout />
            </BrowserRouter>
          </LanguageProvider>
        </LearningProgressProvider>
      </ThemeProvider>
    </PortalErrorBoundary>
  );
}
