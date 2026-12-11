import { useEffect, useState } from 'react';
import { CheckSquare, RotateCcw, Square } from 'lucide-react';
import { PREVENTION_CHECKLIST } from '../../data/portalData';
import { useLanguage } from '../../context/LanguageContext';

const STORAGE_KEY = 'niv_prevention_checklist_v1';

export function PreventionChecklist() {
  const { t } = useLanguage();
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validIds = new Set(PREVENTION_CHECKLIST.map((item) => item.id));
          return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setCheckedIds([]);
  };

  const completedCount = checkedIds.length;
  const totalCount = PREVENTION_CHECKLIST.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Interactive Habit Tracker
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Personal & Family Prevention Checklist
            </h3>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="pt-accent-text font-mono-tabular text-sm font-bold">
                {completedCount} / {totalCount} Completed ({percent}%)
              </p>
            </div>
            <button
              type="button"
              onClick={resetAll}
              disabled={completedCount === 0}
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-slate-700 transition-opacity hover:opacity-85 disabled:opacity-40 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Clean progress bar */}
        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--pt-subcard-bg)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${percent}%`, backgroundColor: 'var(--pt-accent-strong)' }}
          />
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {PREVENTION_CHECKLIST.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={checked}
                style={
                  !checked
                    ? {
                        backgroundColor: 'var(--pt-subcard-bg)',
                        borderColor: 'var(--pt-card-border)',
                      }
                    : undefined
                }
                className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                  checked ? 'pt-tint-box' : 'hover:opacity-90'
                }`}
              >
                {checked ? (
                  <CheckSquare className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                )}
                <div>
                  <p className="pt-accent-text text-xs font-medium">{item.category}</p>
                  <p
                    className={`mt-0.5 font-display text-sm font-semibold ${
                      checked ? 'text-slate-950 dark:text-white' : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {t(item.title)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(item.detail)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
