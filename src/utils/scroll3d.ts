/**
 * Lightweight 3D scroll choreography & pointer-depth tilt controller
 * Applies GPU-accelerated perspective scroll entrances, subtle continuous
 * scroll depth parallax, and interactive 3D pointer tilt to portal boxes.
 */
export function initPortal3DMotion(container: HTMLElement | null): () => void {
  if (!container || typeof window === 'undefined') {
    return () => {};
  }

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return () => {};
  }

  const selector = '.portal-card, .pt-tint-box:not(button), figure.shade-stage > div';
  const tracked = new Set<HTMLElement>();
  let batchIndex = 0;

  const reveal = (el: HTMLElement) => {
    if (!el.classList.contains('m3d-visible')) {
      el.classList.add('m3d-visible');
      el.classList.remove('m3d-pending');
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      let localStagger = 0;
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          if (!el.classList.contains('m3d-visible')) {
            el.style.setProperty('--m3d-delay', `${Math.min(localStagger * 75, 360)}ms`);
            localStagger += 1;
            requestAnimationFrame(() => reveal(el));
          }
          observer.unobserve(el);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  );

  const registerNodes = () => {
    const nodes = container.querySelectorAll<HTMLElement>(selector);
    const vh = window.innerHeight || 800;

    nodes.forEach((el) => {
      if (tracked.has(el)) return;
      tracked.add(el);
      el.classList.add('m3d-box');

      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94 && rect.bottom > 0) {
        el.classList.add('m3d-pending');
        el.style.setProperty('--m3d-delay', `${Math.min(batchIndex * 70, 280)}ms`);
        batchIndex += 1;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => reveal(el));
        });
      } else {
        el.classList.add('m3d-pending');
        observer.observe(el);
      }
    });
  };

  registerNodes();

  // Re-scan if interactive controls (FAQ search, timeline filters, quiz tabs) mount new cards
  const mutationObserver = new MutationObserver(() => {
    registerNodes();
  });
  mutationObserver.observe(container, { childList: true, subtree: true });

  // Continuous 3D scroll depth + fail-safe reveal for fast scroll
  let scrollRaf = 0;
  const updateScrollMotion = () => {
    scrollRaf = 0;
    const vh = window.innerHeight || 800;
    const mid = vh * 0.5;

    tracked.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (el.classList.contains('m3d-pending') && rect.top < vh * 0.95) {
        reveal(el);
      }
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const cardCenter = rect.top + rect.height * 0.5;
      const offsetRatio = Math.max(-1, Math.min(1, (cardCenter - mid) / vh));
      // Subtle 3D pitch & depth based on vertical scroll position
      const pitchDeg = (-offsetRatio * 4.2).toFixed(2);
      const depthPx = (-Math.abs(offsetRatio) * 18).toFixed(2);
      const scaleVal = (1 - Math.abs(offsetRatio) * 0.022).toFixed(4);

      el.style.setProperty('--m3d-scroll-rx', `${pitchDeg}deg`);
      el.style.setProperty('--m3d-scroll-z', `${depthPx}px`);
      el.style.setProperty('--m3d-scroll-scale', scaleVal);
    });
  };

  const onScroll = () => {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(updateScrollMotion);
    }
  };

  updateScrollMotion();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Interactive 3D pointer tilt & specular light highlight on hover
  let activeHoverCard: HTMLElement | null = null;
  let pointerRaf = 0;
  let lastEvent: PointerEvent | null = null;

  const applyPointerTilt = () => {
    pointerRaf = 0;
    const e = lastEvent;
    if (!e) return;
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.portal-card, figure.shade-stage > div');

    if (activeHoverCard && activeHoverCard !== target) {
      activeHoverCard.classList.remove('m3d-hovering');
      activeHoverCard.style.removeProperty('--m3d-rx');
      activeHoverCard.style.removeProperty('--m3d-ry');
      activeHoverCard = null;
    }

    if (!target) return;
    activeHoverCard = target;
    target.classList.add('m3d-hovering');

    const rect = target.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = ((px - 0.5) * 7.5).toFixed(2);
    const rotX = ((0.5 - py) * 6.5).toFixed(2);

    target.style.setProperty('--m3d-rx', `${rotX}deg`);
    target.style.setProperty('--m3d-ry', `${rotY}deg`);
    target.style.setProperty('--m3d-mx', `${(px * 100).toFixed(1)}%`);
    target.style.setProperty('--m3d-my', `${(py * 100).toFixed(1)}%`);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    lastEvent = e;
    if (!pointerRaf) {
      pointerRaf = requestAnimationFrame(applyPointerTilt);
    }
  };

  const onPointerLeave = () => {
    if (activeHoverCard) {
      activeHoverCard.classList.remove('m3d-hovering');
      activeHoverCard.style.removeProperty('--m3d-rx');
      activeHoverCard.style.removeProperty('--m3d-ry');
      activeHoverCard = null;
    }
  };

  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave);

  return () => {
    observer.disconnect();
    mutationObserver.disconnect();
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    if (pointerRaf) cancelAnimationFrame(pointerRaf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerleave', onPointerLeave);
  };
}
