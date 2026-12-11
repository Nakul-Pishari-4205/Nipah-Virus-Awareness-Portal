import { useState } from 'react';
import { Atom } from 'lucide-react';

interface VirionPart {
  id: 'g-protein' | 'f-protein' | 'envelope' | 'matrix' | 'nucleocapsid';
  label: string;
  role: string;
  detail: string;
  scienceNote: string;
}

const PARTS: VirionPart[] = [
  {
    id: 'g-protein',
    label: 'G (Attachment) Glycoprotein',
    role: 'Host Cell Receptor Binding',
    detail:
      'Tetrameric surface spikes protruding from the outer viral envelope that attach to conserved ephrin-B2 and ephrin-B3 cellular receptors found on mammalian endothelial and neural cells.',
    scienceNote: 'Primary target studied in investigational Nipah vaccines and monoclonal antibodies (e.g., m102.4).',
  },
  {
    id: 'f-protein',
    label: 'F (Fusion) Glycoprotein',
    role: 'Envelope–Cell Membrane Entry',
    detail:
      'Works sequentially with the G protein after receptor binding to merge the viral lipid envelope with the host cell membrane, allowing viral RNA to enter the cytoplasm.',
    scienceNote: 'Pre-fusion F conformation is another key focus of modern subunit vaccine research.',
  },
  {
    id: 'envelope',
    label: 'Host-Derived Lipid Envelope',
    role: 'Protective Outer Bilayer',
    detail:
      'A fragile phospholipid membrane derived from the host cell during viral budding. Because it is lipid-based, ordinary soap, detergents, and standard alcohol-based disinfectants readily disrupt the viral envelope.',
    scienceNote: 'Explains why thorough handwashing with soap and water is so effective in personal hygiene.',
  },
  {
    id: 'matrix',
    label: 'M (Matrix) Protein Shell',
    role: 'Structural Assembly Layer',
    detail:
      'Lines the inner surface of the lipid envelope, bridging the surface glycoproteins (G and F) with the internal helical RNA core and coordinating new virion assembly.',
    scienceNote: 'Essential for viral budding and maintaining pleomorphic spherical or filamentous particle shape.',
  },
  {
    id: 'nucleocapsid',
    label: 'Helical -ssRNA Nucleocapsid',
    role: 'Genetic Blueprint & Replication Complex',
    detail:
      'Contains Nipah virus’s negative-sense, single-stranded RNA genome (~18.2 kb, larger than typical paramyxoviruses) wrapped tightly inside nucleoprotein (N), phosphoprotein (P), and RNA polymerase (L).',
    scienceNote: 'Targeted by diagnostic RT-PCR molecular assays in biosafety reference laboratories.',
  },
];

export function VirionExplorer() {
  const [selectedId, setSelectedId] = useState<VirionPart['id']>('g-protein');
  const active = PARTS.find((p) => p.id === selectedId) ?? PARTS[0];

  return (
    <div className="shade-stage">
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="pt-accent-text font-mono-tabular text-xs font-semibold tracking-wide">
              Interactive Virology Diagram
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              Inside a Nipah Henipavirus Particle (Interactive Structure Explorer)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Select a component to inspect its scientific role
          </span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Interactive Schematic Cross-Section SVG */}
          <div className="portal-subcard rounded-xl p-5 lg:col-span-5">
            <svg
              viewBox="0 0 320 320"
              role="img"
              aria-label="Interactive cross-section diagram of Nipah virus particle showing G and F spikes, lipid envelope, matrix shell, and helical RNA core"
              className="mx-auto h-auto w-full max-w-[280px]"
            >
              {/* Outer Envelope */}
              <circle
                cx="160"
                cy="160"
                r="102"
                fill="none"
                stroke={selectedId === 'envelope' ? 'var(--pt-accent-strong)' : 'currentColor'}
                strokeWidth={selectedId === 'envelope' ? '14' : '10'}
                className="cursor-pointer text-slate-400/50 transition-all dark:text-slate-500/60"
                onClick={() => setSelectedId('envelope')}
              />

              {/* Matrix Shell */}
              <circle
                cx="160"
                cy="160"
                r="86"
                fill="none"
                stroke={selectedId === 'matrix' ? 'var(--pt-accent-strong)' : 'currentColor'}
                strokeWidth={selectedId === 'matrix' ? '10' : '6'}
                strokeDasharray="8 5"
                className="cursor-pointer text-slate-500/60 transition-all dark:text-slate-400/60"
                onClick={() => setSelectedId('matrix')}
              />

              {/* Helical RNA Nucleocapsid */}
              <path
                d="M108,150 Q124,118 142,150 T176,150 T210,150 M112,176 Q130,144 148,176 T184,176 T208,176"
                fill="none"
                stroke={selectedId === 'nucleocapsid' ? 'var(--pt-accent-strong)' : 'var(--pt-accent)'}
                strokeWidth={selectedId === 'nucleocapsid' ? '6' : '4'}
                strokeLinecap="round"
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('nucleocapsid')}
              />

              {/* G-protein Spikes (4 cardinal/diagonal knobs) */}
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 160 + Math.cos(rad) * 107;
                const y1 = 160 + Math.sin(rad) * 107;
                const x2 = 160 + Math.cos(rad) * 130;
                const y2 = 160 + Math.sin(rad) * 130;
                return (
                  <g
                    key={`g-${deg}`}
                    className="cursor-pointer"
                    onClick={() => setSelectedId('g-protein')}
                  >
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={selectedId === 'g-protein' ? 'var(--pt-accent-strong)' : 'var(--pt-accent)'}
                      strokeWidth="3.5"
                    />
                    <circle
                      cx={x2}
                      cy={y2}
                      r={selectedId === 'g-protein' ? '9' : '6.5'}
                      fill={selectedId === 'g-protein' ? 'var(--pt-accent-strong)' : 'var(--pt-accent)'}
                    />
                  </g>
                );
              })}

              {/* F-protein Spikes (offset 30 deg) */}
              {[30, 90, 150, 210, 270, 330].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 160 + Math.cos(rad) * 107;
                const y1 = 160 + Math.sin(rad) * 107;
                const x2 = 160 + Math.cos(rad) * 124;
                const y2 = 160 + Math.sin(rad) * 124;
                return (
                  <g
                    key={`f-${deg}`}
                    className="cursor-pointer"
                    onClick={() => setSelectedId('f-protein')}
                  >
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={selectedId === 'f-protein' ? 'var(--pt-accent-strong)' : '#94a3b8'}
                      strokeWidth="3"
                    />
                    <rect
                      x={x2 - 4}
                      y={y2 - 4}
                      width="8"
                      height="8"
                      rx="2"
                      fill={selectedId === 'f-protein' ? 'var(--pt-accent-strong)' : '#94a3b8'}
                    />
                  </g>
                );
              })}
            </svg>
            <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
              Click any spike, ring, or inner helix in the diagram above.
            </p>
          </div>

          {/* Part Selector & Detail Panel */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {PARTS.map((part) => {
                const isSelected = part.id === selectedId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedId(part.id)}
                    style={
                      !isSelected
                        ? {
                            backgroundColor: 'var(--pt-subcard-bg)',
                            borderColor: 'var(--pt-card-border)',
                          }
                        : undefined
                    }
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'pt-btn-primary border-transparent'
                        : 'text-slate-700 hover:opacity-90 dark:text-slate-200'
                    }`}
                  >
                    {part.label}
                  </button>
                );
              })}
            </div>

            <div className="portal-subcard rounded-xl p-5">
              <div className="flex items-center gap-2">
                <Atom className="pt-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="pt-accent-text font-mono-tabular text-xs font-semibold">
                  {active.role}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {active.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {active.detail}
              </p>
              <div
                className="mt-4 rounded-lg border p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                style={{
                  backgroundColor: 'var(--pt-card-bg)',
                  borderColor: 'var(--pt-card-border)',
                }}
              >
                <strong className="pt-accent-text">Public-Health Relevance: </strong>
                {active.scienceNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
