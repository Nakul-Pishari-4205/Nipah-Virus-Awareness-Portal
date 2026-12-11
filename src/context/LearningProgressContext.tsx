import React, { createContext, useContext, useEffect, useState } from 'react';

export type FontScaleMode = 'standard' | 'large';

interface LearningProgressContextValue {
  visitedPaths: string[];
  markVisited: (path: string) => void;
  resetProgress: () => void;
  bookmarkedPaths: string[];
  toggleBookmark: (path: string) => void;
  fontScale: FontScaleMode;
  toggleFontScale: () => void;
}

const VISITED_KEY = 'niv_portal_visited_v1';
const BOOKMARKS_KEY = 'niv_portal_bookmarks_v1';
const SCALE_KEY = 'niv_portal_font_scale_v1';

const LearningProgressContext = createContext<LearningProgressContextValue | undefined>(undefined);

export function LearningProgressProvider({ children }: { children: React.ReactNode }) {
  const [visitedPaths, setVisitedPaths] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(VISITED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((p): p is string => typeof p === 'string' && p.startsWith('/'));
          return valid.length > 0 ? valid : ['/'];
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
    return ['/'];
  });

  const [bookmarkedPaths, setBookmarkedPaths] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((p): p is string => typeof p === 'string' && p.startsWith('/'));
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
    return [];
  });

  const [fontScale, setFontScale] = useState<FontScaleMode>(() => {
    try {
      const saved = localStorage.getItem(SCALE_KEY);
      if (saved === 'large' || saved === 'standard') return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'standard';
  });

  useEffect(() => {
    try {
      localStorage.setItem(VISITED_KEY, JSON.stringify(visitedPaths));
    } catch {
      // Ignore storage access restrictions
    }
  }, [visitedPaths]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedPaths));
    } catch {
      // Ignore storage access restrictions
    }
  }, [bookmarkedPaths]);

  useEffect(() => {
    const root = document.documentElement;
    if (fontScale === 'large') {
      root.classList.add('reading-large');
    } else {
      root.classList.remove('reading-large');
    }
    try {
      localStorage.setItem(SCALE_KEY, fontScale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [fontScale]);

  const markVisited = (path: string) => {
    setVisitedPaths((prev) => (prev.includes(path) ? prev : [...prev, path]));
  };

  const resetProgress = () => {
    setVisitedPaths(['/']);
  };

  const toggleBookmark = (path: string) => {
    setBookmarkedPaths((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  const toggleFontScale = () => {
    setFontScale((prev) => (prev === 'standard' ? 'large' : 'standard'));
  };

  return (
    <LearningProgressContext.Provider
      value={{
        visitedPaths,
        markVisited,
        resetProgress,
        bookmarkedPaths,
        toggleBookmark,
        fontScale,
        toggleFontScale,
      }}
    >
      {children}
    </LearningProgressContext.Provider>
  );
}

export function useLearningProgress(): LearningProgressContextValue {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error('useLearningProgress must be used within LearningProgressProvider');
  }
  return ctx;
}
