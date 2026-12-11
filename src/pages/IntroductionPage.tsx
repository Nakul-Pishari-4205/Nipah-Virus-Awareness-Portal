import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Dna, Microscope, Trees } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { SafeImage } from '../components/SafeImage';
import { VirionExplorer } from '../components/interactive/VirionExplorer';
import { PORTAL_PAGES } from '../data/portalData';
import { useLanguage } from '../context/LanguageContext';

export function IntroductionPage() {
  const { t } = useLanguage();
  const meta = PORTAL_PAGES[1];

  return (
    <PageShell
      pageTitle="Introduction to Nipah Virus"
      metaDescription="Learn what Nipah virus (NiV) is, its scientific classification in Paramyxoviridae and Henipavirus, zoonotic ecology, Pteropus fruit bats, and 1998 discovery."
      breadcrumbLabel={t(meta.shortTitle)}
      kicker="Page 02 · Virology & Natural Ecology"
      heading={t(meta.title)}
      subtitle={t(meta.description)}
    >
      {/* Top 2-column introduction with Virion Illustration */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="shade-stage space-y-6 lg:col-span-7">
          <div className="portal-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              What Is Nipah Virus (NiV)?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Nipah virus</strong>—abbreviated scientifically as <strong className="pt-accent-text">NiV</strong>—is a zoonotic ribonucleic acid (RNA) virus capable of causing severe respiratory and neurological illness in humans and several domestic animal species.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              The virus derives its name from <em>Kampung Sungai Nipah</em>, a village in the state of Perak, Malaysia, where it was first identified in 1998–1999 during an outbreak affecting pig farmers and abattoir workers.
            </p>
          </div>

          <div className="portal-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Dna className="pt-accent-text h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Scientific Classification
              </h2>
            </div>

            <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
              <div className="grid grid-cols-3 py-3">
                <dt className="font-medium text-slate-500 dark:text-slate-400">Realm / Genome</dt>
                <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">
                  Negative-sense, single-stranded RNA virus (-ssRNA)
                </dd>
              </div>
              <div className="grid grid-cols-3 py-3">
                <dt className="font-medium text-slate-500 dark:text-slate-400">Viral Family</dt>
                <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">
                  <em>Paramyxoviridae</em> (enveloped pleomorphic virions)
                </dd>
              </div>
              <div className="grid grid-cols-3 py-3">
                <dt className="font-medium text-slate-500 dark:text-slate-400">Genus</dt>
                <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">
                  <em>Henipavirus</em> (closely related to Hendra virus)
                </dd>
              </div>
              <div className="grid grid-cols-3 py-3">
                <dt className="font-medium text-slate-500 dark:text-slate-400">Abbreviation</dt>
                <dd className="pt-accent-text col-span-2 font-mono-tabular font-semibold">
                  NiV (Nipah henipavirus)
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SafeImage
            src="/src/assets/images/niv_virus_structure_1796832925137.jpg"
            alt="Scientific cross-section illustration of a Henipavirus virion showing outer lipid envelope, glycoprotein spikes, and helical RNA core"
            caption="Fig. 2 — Schematic cross-section of a Paramyxoviridae (Henipavirus) particle: lipid envelope studded with attachment (G) and fusion (F) glycoproteins surrounding a helical RNA nucleocapsid."
          />
        </div>
      </section>

      {/* Interactive Virion Structure Explorer */}
      <section className="mt-10">
        <VirionExplorer />
      </section>

      {/* Zoonotic Diseases & Pteropus Reservoir */}
      <section className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SafeImage
            src="/src/assets/images/pteropus_fruit_bat_1796832925654.jpg"
            alt="Field-guide illustration of a Pteropus giant fruit bat roosting peacefully on a fig branch at twilight"
            caption="Fig. 3 — Fruit bats of the genus Pteropus (flying foxes) are the natural wildlife host of Nipah virus and play a vital ecological role as pollinators and seed dispersers."
          />
        </div>

        <div className="shade-stage space-y-6 lg:col-span-7">
          <div className="portal-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Trees className="pt-accent-text h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Zoonotic Diseases & Natural Animal Reservoirs
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              A <strong className="text-slate-900 dark:text-white">zoonotic disease</strong> (or zoonosis) is an infection naturally transmitted from vertebrate animals to humans. According to the World Health Organization (WHO) and the World Organisation for Animal Health (WOAH), over 60% of emerging infectious diseases worldwide have animal origins.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              For Nipah virus, the primary natural reservoirs are fruit bats belonging to the family <em>Pteropodidae</em>—specifically species of the genus <strong className="text-slate-900 dark:text-white"><em>Pteropus</em></strong> (commonly known as flying foxes). These bats carry the virus across wide geographical regions in South Asia, Southeast Asia, and parts of Oceania without developing clinical illness themselves.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="portal-card rounded-xl p-5">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <BookOpen className="pt-accent-text h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold">Why Public Awareness Matters</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Spillover from wildlife into human communities often happens through everyday routines—such as eating bat-bitten fruit or drinking raw date palm sap. Community literacy empowers families to prevent exposure calmly without harming wildlife.
              </p>
            </div>

            <div className="portal-card rounded-xl p-5">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Microscope className="pt-accent-text h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold">Importance of Scientific Research</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                WHO prioritizes Nipah virus for accelerated research and development (R&D Blueprint) to advance rapid diagnostics, monoclonal antibodies, and safe preventive vaccines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="portal-card mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Primary Sources: WHO Nipah Virus Fact Sheet; CDC About Nipah Virus; WOAH One Health Resources.
        </p>
        <Link
          to="/causes-transmission"
          className="pt-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors"
        >
          <span>Next: Causes & Transmission</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </PageShell>
  );
}
