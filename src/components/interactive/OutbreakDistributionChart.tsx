import { useMemo, useState } from 'react';
import { BarChart3, Globe2, Info, ShieldCheck } from 'lucide-react';

type RegionScope = 'All' | 'South Asia' | 'Southeast Asia';
type MetricMode = 'cases' | 'cfr' | 'pathway';

interface OutbreakCluster {
  id: string;
  country: string;
  subLabel: string;
  region: 'South Asia' | 'Southeast Asia';
  period: string;
  cases: number;
  fatalities: number;
  pathwayType: 'Livestock Bridge' | 'Food / Sap & Contact' | 'Healthcare & Contact';
  pathwayDetail: string;
  milestone: string;
  source: string;
}

const OUTBREAK_CLUSTERS: OutbreakCluster[] = [
  {
    id: 'bd-seasonal',
    country: 'Bangladesh',
    subLabel: 'Recurrent Winter Clusters',
    region: 'South Asia',
    period: '2001–2024',
    cases: 343,
    fatalities: 245,
    pathwayType: 'Food / Sap & Contact',
    pathwayDetail: 'Raw date palm sap contaminated by Pteropus bats + family caregiving spread',
    milestone: 'Nationwide bamboo sap-pot skirt ("bana") campaigns & icddr,b sentinel hospital surveillance',
    source: 'WHO SEARO & icddr,b National Surveillance Records',
  },
  {
    id: 'my-perak',
    country: 'Malaysia',
    subLabel: 'Sungai Nipah & Bukit Pelandok',
    region: 'Southeast Asia',
    period: '1998–1999',
    cases: 265,
    fatalities: 105,
    pathwayType: 'Livestock Bridge',
    pathwayDetail: 'Pteropus fruit bats to farmed pigs (amplifying host) to pig farmers',
    milestone: 'Discovery of Nipah virus; One Health orchard-farm separation & livestock biosecurity standards',
    source: 'WHO Fact Sheet & CDC Emerging Infectious Diseases',
  },
  {
    id: 'in-wb',
    country: 'India (West Bengal)',
    subLabel: 'Siliguri (2001) & Nadia (2007)',
    region: 'South Asia',
    period: '2001, 2007',
    cases: 71,
    fatalities: 50,
    pathwayType: 'Healthcare & Contact',
    pathwayDetail: 'Predominantly hospital and close household contact prior to early pathogen recognition',
    milestone: 'Strengthened barrier-nursing protocols and rapid eastern-corridor ICMR-NIV referral chains',
    source: 'NCDC India & WHO SEARO Archives',
  },
  {
    id: 'in-kerala',
    country: 'India (Kerala)',
    subLabel: 'Kozhikode, Ernakulam & Malappuram',
    region: 'South Asia',
    period: '2018–2024',
    cases: 29,
    fatalities: 22,
    pathwayType: 'Healthcare & Contact',
    pathwayDetail: 'Single spillover index cases followed by tightly traced contact monitoring',
    milestone: 'Rapid mobile BSL-3 diagnostics, point-of-care isolation, and zero-stigma contact tracing',
    source: 'ICMR-NIV Pune, Kerala DHS & WHO Disease Outbreak News',
  },
  {
    id: 'ph-kudarat',
    country: 'Philippines',
    subLabel: 'Sultan Kudarat (Mindanao)',
    region: 'Southeast Asia',
    period: '2014',
    cases: 17,
    fatalities: 9,
    pathwayType: 'Livestock Bridge',
    pathwayDetail: 'Henipavirus exposure via slaughtering/consuming sick horses + secondary caregiver spread',
    milestone: 'Broadened livestock surveillance guidelines beyond pigs to include equine spillover risks',
    source: 'WHO Western Pacific & CDC EID (2015)',
  },
  {
    id: 'sg-abattoir',
    country: 'Singapore',
    subLabel: 'Abattoir Cluster',
    region: 'Southeast Asia',
    period: '1999',
    cases: 11,
    fatalities: 1,
    pathwayType: 'Livestock Bridge',
    pathwayDetail: 'Direct occupational exposure among abattoir workers handling imported infected pigs',
    milestone: 'Immediate import suspension, PPE mandates, and cross-border agricultural inspection controls',
    source: 'CDC & Singapore Ministry of Health Historical Reports',
  },
];

export function OutbreakDistributionChart() {
  const [regionScope, setRegionScope] = useState<RegionScope>('All');
  const [metricMode, setMetricMode] = useState<MetricMode>('cases');
  const [selectedId, setSelectedId] = useState<string>('bd-seasonal');

  const visibleClusters = useMemo(() => {
    if (regionScope === 'All') return OUTBREAK_CLUSTERS;
    return OUTBREAK_CLUSTERS.filter((c) => c.region === regionScope);
  }, [regionScope]);

  const activeCluster =
    visibleClusters.find((c) => c.id === selectedId) ?? visibleClusters[0];

  const totals = useMemo(() => {
    const totalCases = visibleClusters.reduce((acc, c) => acc + c.cases, 0);
    const totalFatalities = visibleClusters.reduce((acc, c) => acc + c.fatalities, 0);
    const avgCfr = totalCases > 0 ? Math.round((totalFatalities / totalCases) * 100) : 0;
    return { totalCases, totalFatalities, avgCfr };
  }, [visibleClusters]);

  const maxCases = Math.max(...visibleClusters.map((c) => c.cases), 1);

  return (
    <section className="shade-stage mt-10" aria-labelledby="outbreak-chart-heading">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        {/* Top Controls Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end dark:border-slate-800">
          <div>
            <p className="pt-accent-text inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold tracking-wide">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Epidemiological Distribution</span>
            </p>
            <h2
              id="outbreak-chart-heading"
              className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              Historical NiV Case Clusters Across South &amp; Southeast Asia
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              Compare documented outbreak clusters by region, case count vs. fatalities, historical severity, and primary spillover pathway. Click any bar to inspect details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Region Scope */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border p-1"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              role="group"
              aria-label="Filter outbreak chart by region"
            >
              {(['All', 'South Asia', 'Southeast Asia'] as const).map((scope) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() => {
                    setRegionScope(scope);
                    const match =
                      scope === 'All'
                        ? OUTBREAK_CLUSTERS[0]
                        : OUTBREAK_CLUSTERS.find((c) => c.region === scope);
                    if (match) setSelectedId(match.id);
                  }}
                  style={
                    regionScope === scope
                      ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                      : undefined
                  }
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    regionScope === scope
                      ? 'shadow-xs'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {scope}
                </button>
              ))}
            </div>

            {/* Metric Switcher */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border p-1"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
              role="group"
              aria-label="Chart metric view"
            >
              {(
                [
                  { id: 'cases', label: 'Cases & Fatalities' },
                  { id: 'cfr', label: 'Fatality Ratio (%)' },
                  { id: 'pathway', label: 'Spillover Mode' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMetricMode(m.id)}
                  style={
                    metricMode === m.id
                      ? { backgroundColor: 'var(--pt-accent-strong)', color: 'var(--pt-accent-contrast)' }
                      : undefined
                  }
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    metricMode === m.id
                      ? 'shadow-xs'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div
            className="rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Documented Clusters ({regionScope})
            </p>
            <p className="pt-accent-text mt-1 font-display text-2xl font-bold tabular-nums">
              {visibleClusters.length}
            </p>
          </div>
          <div
            className="rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Cumulative Reported Cases
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {totals.totalCases}
            </p>
          </div>
          <div
            className="rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--pt-subcard-bg)',
              borderColor: 'var(--pt-card-border)',
            }}
          >
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Historical Case Fatality Share
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {totals.avgCfr}%{' '}
              <span className="font-mono-tabular text-xs font-normal text-slate-500 dark:text-slate-400">
                ({totals.totalFatalities} deaths)
              </span>
            </p>
          </div>
        </div>

        {/* Chart + Selected Cluster Detail Panel */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Interactive Bar Chart Canvas */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-mono-tabular font-semibold">
                {metricMode === 'cases'
                  ? 'Reported Cases vs. Fatalities (1998–2024)'
                  : metricMode === 'cfr'
                  ? 'Historical Case Fatality Ratio (%)'
                  : 'Primary Spillover Bridge Comparison'}
              </span>
              {metricMode === 'cases' && (
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-xs"
                      style={{ backgroundColor: 'var(--pt-accent-strong)' }}
                    />
                    Total Cases
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-rose-500/80" />
                    Fatalities
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {visibleClusters.map((cluster) => {
                const isSelected = activeCluster?.id === cluster.id;
                const caseWidth = Math.max(4, Math.round((cluster.cases / maxCases) * 100));
                const fatalWidth = Math.max(2, Math.round((cluster.fatalities / maxCases) * 100));
                const cfrPct = Math.round((cluster.fatalities / cluster.cases) * 100);

                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => setSelectedId(cluster.id)}
                    aria-pressed={isSelected}
                    style={{
                      backgroundColor: isSelected ? 'var(--pt-tint-bg)' : 'var(--pt-subcard-bg)',
                      borderColor: isSelected ? 'var(--pt-accent-strong)' : 'var(--pt-card-border)',
                    }}
                    className="w-full rounded-xl border p-3.5 text-left transition-colors hover:opacity-95"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {cluster.country}
                        </span>
                        <span className="ml-2 font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                          {cluster.period} · {cluster.subLabel}
                        </span>
                      </div>
                      <span className="pt-accent-text font-mono-tabular text-xs font-bold">
                        {metricMode === 'cases' &&
                          `${cluster.cases} cases · ${cluster.fatalities} fatal`}
                        {metricMode === 'cfr' && `${cfrPct}% CFR`}
                        {metricMode === 'pathway' && cluster.pathwayType}
                      </span>
                    </div>

                    {metricMode === 'cases' && (
                      <div className="mt-2.5 space-y-1.5">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${caseWidth}%`,
                              backgroundColor: 'var(--pt-accent-strong)',
                            }}
                          />
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                          <div
                            className="h-full rounded-full bg-rose-500/85 transition-all duration-300"
                            style={{ width: `${fatalWidth}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {metricMode === 'cfr' && (
                      <div className="mt-2.5">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${cfrPct}%`,
                              backgroundColor:
                                cfrPct >= 65
                                  ? '#f43f5e'
                                  : cfrPct >= 35
                                  ? '#f59e0b'
                                  : 'var(--pt-accent-strong)',
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {metricMode === 'pathway' && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {cluster.pathwayDetail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Cluster Detail Card */}
          {activeCluster && (
            <div
              className="flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-5"
              style={{
                backgroundColor: 'var(--pt-subcard-bg)',
                borderColor: 'var(--pt-card-border)',
              }}
            >
              <div>
                <div className="pt-accent-text flex flex-wrap items-center gap-2 font-mono-tabular text-xs font-semibold">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeCluster.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCluster.period}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {activeCluster.country}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeCluster.subLabel}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div
                    className="rounded-xl border p-3"
                    style={{
                      backgroundColor: 'var(--pt-card-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }}
                  >
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Cases</p>
                    <p className="pt-accent-text mt-0.5 font-display text-lg font-bold tabular-nums">
                      {activeCluster.cases}
                    </p>
                  </div>
                  <div
                    className="rounded-xl border p-3"
                    style={{
                      backgroundColor: 'var(--pt-card-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }}
                  >
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Fatalities</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-rose-600 tabular-nums dark:text-rose-400">
                      {activeCluster.fatalities}
                    </p>
                  </div>
                  <div
                    className="rounded-xl border p-3"
                    style={{
                      backgroundColor: 'var(--pt-card-bg)',
                      borderColor: 'var(--pt-card-border)',
                    }}
                  >
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">CFR</p>
                    <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                      {Math.round((activeCluster.fatalities / activeCluster.cases) * 100)}%
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-xs leading-relaxed dark:border-slate-700/70">
                  <div className="flex items-start gap-2">
                    <Info className="pt-accent-text mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        Primary Spillover Pathway ({activeCluster.pathwayType})
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {activeCluster.pathwayDetail}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="pt-accent-text mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        Public-Health Milestone
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {activeCluster.milestone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
                Verified Reference: {activeCluster.source}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
