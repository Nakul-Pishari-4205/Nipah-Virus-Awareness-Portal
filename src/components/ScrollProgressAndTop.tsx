import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgressAndTop() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      setProgress(pct);
      setShowTop(scrollTop > 380);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${progress.toFixed(1)}%`,
            backgroundColor: 'var(--pt-accent-strong)',
          }}
        />
      </div>

      {/* Floating Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          style={{
            backgroundColor: 'var(--pt-card-bg)',
            borderColor: 'var(--pt-accent-strong)',
            color: 'var(--pt-accent)',
          }}
          className="no-print fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-current"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
