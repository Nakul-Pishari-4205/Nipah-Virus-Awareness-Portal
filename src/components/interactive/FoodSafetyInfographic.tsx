import { CheckCircle2, XCircle } from 'lucide-react';

export function FoodSafetyInfographic() {
  return (
    <div className="shade-stage grid gap-6 lg:grid-cols-2">
      {/* Infographic 1: Food Safety */}
      <div className="portal-card rounded-2xl p-6">
        <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
          Educational Infographic 01
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
          Safe Food & Orchard Hygiene Guide
        </h3>

        <div className="mt-5 space-y-3">
          <div className="pt-tint-box flex items-start gap-3 rounded-xl p-3.5">
            <CheckCircle2 className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Recommended: Wash, Peel & Boil</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Wash intact orchard fruits thoroughly under clean running water, peel before eating, and always boil raw palm sap before consumption.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/60 p-3.5 dark:border-red-500/25 dark:bg-red-950/30">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Avoid: Fallen or Bitten Produce</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Never eat fruit picked off the ground with bird or bat bite marks, and never drink raw sap collected overnight in uncovered pots.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Infographic 2: Community Awareness */}
      <div className="portal-card rounded-2xl p-6">
        <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
          Educational Infographic 02
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
          Community Awareness & Care Safety
        </h3>

        <div className="mt-5 space-y-3">
          <div className="pt-tint-box flex items-start gap-3 rounded-xl p-3.5">
            <CheckCircle2 className="pt-accent-text mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Recommended: Verified Info & Hygiene</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Wash hands frequently with soap and water, seek early clinical evaluation for persistent fever, and rely on WHO, MoHFW, and NCDC bulletins.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50/60 p-3.5 dark:border-amber-500/25 dark:bg-amber-950/30">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange-700 dark:text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Avoid: Rumors & Wildlife Harm</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Do not forward unverified panic messages, stigmatize recovering patients, or harm bat habitats (disruption increases wildlife spillover risk).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
