import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Globe2 } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { OutbreakDistributionChart } from '../components/interactive/OutbreakDistributionChart';
import { PORTAL_PAGES, TIMELINE_EVENTS } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function GlobalHistoryPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[7];
  const [regionFilter, setRegionFilter] = useState<'All' | 'Southeast Asia' | 'South Asia'>('All');
  const [selectedEventId, setSelectedEventId] = useState<string>(TIMELINE_EVENTS[0].id);

  const filteredEvents = useMemo(() => {
    if (regionFilter === 'All') return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.region === regionFilter);
  }, [regionFilter]);

  const activeEvent =
    filteredEvents.find((e) => e.id === selectedEventId) ?? filteredEvents[0];

  return (
    <PageShell
      pageTitle="Global History and Timeline"
      metaDescription="Interactive historical timeline of documented Nipah virus events: 1998–1999 Malaysia and Singapore, 2001 Bangladesh and India, 2014 Philippines, and 2018+ Kerala."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 08 · Verified Epidemiological History"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Interactive Regional Distribution Map Overview */}
      <section className="shade-stage">
        <div className="portal-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
                Interactive Geographic & Chronological Explorer
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                Documented Spillover Regions Across South & Southeast Asia
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1 rounded-lg border p-1"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              role="group"
              aria-label="Filter timeline by region"
            >
              {(['All', 'Southeast Asia', 'South Asia'] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setRegionFilter(region);
                    const first =
                      region === 'All'
                        ? TIMELINE_EVENTS[0]
                        : TIMELINE_EVENTS.find((ev) => ev.region === region);
                    if (first) setSelectedEventId(first.id);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    regionFilter === region
                      ? 'pt-tint-box pt-accent-text'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* Stylized Regional Map Visual */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="portal-subcard rounded-xl p-4 lg:col-span-5">
              <svg
                viewBox="0 0 420 260"
                role="img"
                aria-label="Schematic regional map highlighting South Asia and Southeast Asia historical NiV study regions"
                className="h-auto w-full"
              >
                <rect x="0" y="0" width="420" height="260" style={{ fill: 'var(--pt-card-bg)' }} rx="8" />
                <g className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" strokeDasharray="3 3">
                  <line x1="0" y1="65" x2="420" y2="65" />
                  <line x1="0" y1="130" x2="420" y2="130" />
                  <line x1="0" y1="195" x2="420" y2="195" />
                  <line x1="105" y1="0" x2="105" y2="260" />
                  <line x1="210" y1="0" x2="210" y2="260" />
                  <line x1="315" y1="0" x2="315" y2="260" />
                </g>
                {/* Simplified schematic landmass blocks for South & SE Asia */}
                <path
                  d="M55,35 L135,35 L155,75 L120,165 L95,180 L75,130 L55,80 Z"
                  className="fill-white stroke-slate-400 dark:fill-[#0d1930] dark:stroke-sky-500/40"
                  strokeWidth="1.8"
                />
                <path
                  d="M148,72 L182,72 L188,108 L156,112 Z"
                  className="fill-white stroke-slate-400 dark:fill-[#0d1930] dark:stroke-sky-500/40"
                  strokeWidth="1.8"
                />
                <path
                  d="M210,118 L248,118 L266,188 L236,204 L216,162 Z"
                  className="fill-white stroke-slate-400 dark:fill-[#0d1930] dark:stroke-sky-500/40"
                  strokeWidth="1.8"
                />
                <path
                  d="M312,94 L356,94 L366,174 L334,186 L316,144 Z"
                  className="fill-white stroke-slate-400 dark:fill-[#0d1930] dark:stroke-sky-500/40"
                  strokeWidth="1.8"
                />

                {/* Country Marker Dots */}
                {[
                  { label: 'India', x: 102, y: 122, eventId: '2018-kerala' },
                  { label: 'Bangladesh', x: 168, y: 92, eventId: '2003-2015-bangladesh' },
                  { label: 'Malaysia / SG', x: 244, y: 184, eventId: '1998-malaysia' },
                  { label: 'Philippines', x: 342, y: 146, eventId: '2014-philippines' },
                ].map((pt) => {
                  const isSelected = activeEvent?.id === pt.eventId;
                  return (
                    <g
                      key={pt.label}
                      className="cursor-pointer"
                      onClick={() => {
                        setRegionFilter('All');
                        setSelectedEventId(pt.eventId);
                      }}
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected ? 13 : 8}
                        fill={isSelected ? 'var(--pt-accent)' : '#64748b'}
                        fillOpacity="0.22"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="5"
                        fill={isSelected ? 'var(--pt-accent-strong)' : '#334155'}
                        stroke="#fff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 12}
                        textAnchor="middle"
                        className="fill-slate-800 text-[10px] font-semibold dark:fill-slate-200"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                Pteropus bats inhabit tropical & subtropical Asia; click a region marker or timeline year to inspect records.
              </p>
            </div>

            {/* Selected Timeline Event Spotlight */}
            {activeEvent && (
              <div className="portal-subcard rounded-xl p-6 lg:col-span-7">
                <div className="pt-accent-text flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1 font-mono-tabular">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeEvent.year}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeEvent.country}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {activeEvent.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    <strong className="text-slate-900 dark:text-white">Historical Background: </strong>
                    {activeEvent.background}
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Public-Health Response: </strong>
                    {activeEvent.response}
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Key Lessons Learned: </strong>
                    {activeEvent.lessons}
                  </p>
                </div>

                <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Verified Source: {activeEvent.source}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Historical Case Cluster Distribution Chart */}
      <OutbreakDistributionChart />

      {/* Complete Interactive Chronological Timeline List */}
      <section className="shade-stage mt-10 space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Chronological Historical Timeline ({filteredEvents.length} Documented Milestones)
        </h2>

        <div className="space-y-4">
          {filteredEvents.map((ev) => {
            const isSelected = activeEvent?.id === ev.id;
            return (
              <div
                key={ev.id}
                onClick={() => setSelectedEventId(ev.id)}
                style={isSelected ? { borderColor: 'var(--pt-accent)' } : undefined}
                className="portal-card cursor-pointer rounded-2xl p-6 transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="pt-accent-text font-mono-tabular text-sm font-bold">
                      {ev.year}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{ev.country}</span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{ev.region}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {ev.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {ev.background}
                </p>
                <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Public-Health Response</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{ev.response}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Important Lessons</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{ev.lessons}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">Source: {ev.source}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: WHO Nipah Virus Fact Sheet; WHO Disease Outbreak News; CDC History.
        </p>
        <Link
          to="/faq"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Frequently Asked Questions</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
