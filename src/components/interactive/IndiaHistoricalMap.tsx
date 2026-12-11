import { useState } from 'react';
import { Info, MapPin } from 'lucide-react';
import { INDIA_HISTORICAL_LOCATIONS } from '../../data/portalData';

export function IndiaHistoricalMap() {
  const [selectedId, setSelectedId] = useState<string>(INDIA_HISTORICAL_LOCATIONS[2].id);
  const active =
    INDIA_HISTORICAL_LOCATIONS.find((loc) => loc.id === selectedId) ??
    INDIA_HISTORICAL_LOCATIONS[0];

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center dark:border-slate-800">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Historical Public-Health Map (2001–2024)
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Historically Documented Nipah Virus Locations in India
            </h3>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-200">
            <Info className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <span>Historical Archive Only — Does Not Indicate Active Outbreaks</span>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Stylized Educational Vector Outline Map of India */}
          <div className="lg:col-span-6">
            <div className="portal-subcard relative overflow-hidden rounded-xl p-4">
              <svg
                viewBox="0 0 600 660"
                role="img"
                aria-label="Map of India showing historically documented Nipah virus locations in West Bengal and Kerala"
                className="mx-auto h-auto w-full max-w-md"
              >
                {/* Clean cartographic graticule lines */}
                <g className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" strokeDasharray="4 4">
                  <line x1="0" y1="150" x2="600" y2="150" />
                  <line x1="0" y1="300" x2="600" y2="300" />
                  <line x1="0" y1="450" x2="600" y2="450" />
                  <line x1="200" y1="0" x2="200" y2="660" />
                  <line x1="400" y1="0" x2="400" y2="660" />
                </g>

                {/* Simplified recognizable cartographic silhouette of India */}
                <path
                  d="M225,45 L268,52 L292,78 L280,104 L305,126 L326,158 L352,178 L398,196 L432,190 L470,175 L522,162 L542,188 L526,225 L498,236 L496,272 L475,264 L466,228 L434,225 L425,256 L422,308 L395,334 L365,368 L334,405 L312,442 L288,482 L274,538 L256,584 L236,614 L218,582 L204,532 L188,478 L168,424 L152,374 L124,358 L98,332 L114,304 L88,284 L98,256 L132,248 L142,216 L136,184 L165,155 L178,125 L195,98 L192,66 Z"
                  className="fill-white stroke-slate-400 dark:fill-[#161209] dark:stroke-amber-500/45"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Highlighted West Bengal & Kerala regional zones */}
                <circle cx="415" cy="264" r="38" fill="#f59e0b" fillOpacity="0.14" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1" />
                <circle cx="212" cy="545" r="38" fill="#14b8a6" fillOpacity="0.14" stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="1" />

                {/* Region Labels */}
                <text x="458" y="294" className="fill-slate-600 text-[12px] font-semibold dark:fill-slate-300">
                  West Bengal
                </text>
                <text x="108" y="556" className="fill-slate-600 text-[12px] font-semibold dark:fill-slate-300">
                  Kerala
                </text>

                {/* Interactive Historical Pins */}
                {INDIA_HISTORICAL_LOCATIONS.map((loc) => {
                  const isSelected = loc.id === selectedId;
                  return (
                    <g
                      key={loc.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(loc.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${loc.name}, ${loc.state} (${loc.years})`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(loc.id);
                        }
                      }}
                    >
                      <circle
                        cx={loc.cx}
                        cy={loc.cy}
                        r={isSelected ? 17 : 11}
                        fill={isSelected ? 'var(--pt-accent)' : '#64748b'}
                        fillOpacity={isSelected ? 0.25 : 0.16}
                      />
                      <circle
                        cx={loc.cx}
                        cy={loc.cy}
                        r={isSelected ? 7.5 : 5.5}
                        fill={isSelected ? 'var(--pt-accent-strong)' : '#334155'}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
              <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                Select any marker on the map or choose a district below to view verified historical records.
              </p>
            </div>
          </div>

          {/* Location Selector & Historical Detail Panel */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              {INDIA_HISTORICAL_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  style={
                    loc.id !== selectedId
                      ? {
                          backgroundColor: 'var(--pt-subcard-bg)',
                          borderColor: 'var(--pt-card-border)',
                        }
                      : undefined
                  }
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    loc.id === selectedId
                      ? 'pt-btn-primary border-transparent'
                      : 'text-slate-700 hover:opacity-90 dark:text-slate-200'
                  }`}
                >
                  {loc.name} ({loc.years})
                </button>
              ))}
            </div>

            <div className="portal-subcard mt-5 rounded-xl p-6">
              <div>
                <p className="pt-accent-text font-mono-tabular text-xs font-semibold">
                  {active.state} · Documented Year(s): {active.years}
                </p>
                <h4 className="mt-1 flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  <MapPin className="pt-accent-text h-4 w-4" aria-hidden="true" />
                  <span>{active.name}</span>
                </h4>
              </div>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Historical Context
                  </p>
                  <p className="mt-1">{active.summary}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Public-Health Response
                  </p>
                  <p className="mt-1">{active.publicHealthAction}</p>
                </div>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Official Source: {active.source}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
