import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, GitMerge, MessageSquareCode } from 'lucide-react';
import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
import { GitHubIcon, KingdomCrestIcon } from '../components/ui/BrandIcons';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { RuneButton } from '../components/ui/RuneButton';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { covenantsData } from '../data/covenants';
import { siteConfig } from '../data/site';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { useReducedMotion } from '../hooks/useReducedMotion';

type LedgerFilter = 'all' | 'meshery' | 'layer5' | 'blowhorn';

const filterOptions: Array<{ id: LedgerFilter; label: string }> = [
  { id: 'all', label: 'All Orgs' },
  { id: 'meshery', label: 'Meshery' },
  { id: 'layer5', label: 'Layer5' },
  { id: 'blowhorn', label: 'Blowhorn AI' },
];

export function CovenantsSection() {
  const { status, data, source, warning } = useGitHubStats(siteConfig.githubUsername, false);
  const [activeFilter, setActiveFilter] = useState<LedgerFilter>('all');
  const [ledgerExpanded, setLedgerExpanded] = useState(false);
  const reducedMotion = useReducedMotion();

  const mergedCountText = data.mergedCount !== null ? `${data.mergedCount}` : '0';
  const reviewedCountText = data.reviewedCount !== null ? `${data.reviewedCount}` : '0';

  const filteredPrs = data.recentMergedPRs.filter((pr) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'meshery') return pr.repo.startsWith('meshery');
    if (activeFilter === 'layer5') return pr.repo.startsWith('layer5');
    return pr.repo.startsWith('blowhorn');
  });

  const visiblePrs = ledgerExpanded ? filteredPrs : filteredPrs.slice(0, 6);

  return (
    <Section
      id="covenants"
      titleId="covenants-heading"
      className="bg-[#050E1D]"
      backdrop={<KingdomBackdrop variant="sanctum" />}
    >
      <SectionHeading
        label={covenantsData.label}
        heading={covenantsData.heading}
        titleId="covenants-heading"
        intro={covenantsData.intro}
      />

      {/* Three Maintainer Organization Banner Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {covenantsData.factions.map((faction) => (
          <OrnateFrame key={faction.id} hoverLift paddingClassName="flex h-full flex-col p-6">
            <div className="flex items-center gap-4 border-b border-border/80 pb-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[3px] border border-cyan/35 bg-[#051022]">
                <picture className="block h-full w-full">
                  <source
                    type="image/avif"
                    srcSet={`${faction.emblemBasePath}-240.avif 240w, ${faction.emblemBasePath}-480.avif 480w`}
                    sizes="56px"
                  />
                  <source
                    type="image/webp"
                    srcSet={`${faction.emblemBasePath}-240.webp 240w, ${faction.emblemBasePath}-480.webp 480w`}
                    sizes="56px"
                  />
                  <img
                    src={`${faction.emblemBasePath}.jpg`}
                    alt={faction.emblemAlt}
                    width={480}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>

              <div className="min-w-0">
                {faction.bannerTag && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                    {faction.bannerTag}
                  </p>
                )}
                <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.06em] text-parchment">
                  {faction.name}
                </h3>
              </div>
            </div>

            <div className="mt-4 flex flex-1 flex-col">
              <p className="font-mono text-xs font-semibold text-lime">{faction.roleTitle}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-hi">{faction.summary}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border/80 pt-4">
              <RuneButton
                href={faction.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="flex-1"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </RuneButton>

              {faction.websiteUrl && (
                <RuneButton
                  href={faction.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="subtle"
                  className="flex-1"
                >
                  <span>Website</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </RuneButton>
              )}
            </div>
          </OrnateFrame>
        ))}
      </div>

      {/* Telemetry Banner + Filterable PR Table */}
      <OrnateFrame className="mt-8" paddingClassName="p-6 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-cyan">
              Upstream Metrics · GitHub Snapshot
            </p>
            <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.06em] text-parchment sm:text-2xl">
              Pull Requests &amp; Maintainer Ledger
            </h3>
            <p className="mt-1 font-mono text-xs text-muted-hi">
              As of <span className="text-parchment tabular-nums">{data.asOf || 'Current'}</span> (
              {source === 'live'
                ? 'Live GitHub query'
                : source === 'cache'
                  ? 'Cached GitHub query'
                  : 'Verified public snapshot'}
              )
            </p>
          </div>

          <div className="grid grid-cols-2 divide-x divide-border rounded-[3px] border border-border bg-[#051022]/90">
            <div className="flex items-center gap-3 px-5 py-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-lime/35 bg-lime/10">
                <GitMerge className="h-4 w-4 text-lime" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold leading-none text-parchment tabular-nums sm:text-3xl">
                  {status === 'loading' ? '...' : mergedCountText}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
                  Merged PRs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-cyan/35 bg-cyan/10">
                <MessageSquareCode className="h-4 w-4 text-cyan" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-2xl font-bold leading-none text-parchment tabular-nums sm:text-3xl">
                  {status === 'loading' ? '...' : reviewedCountText}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                  PRs Reviewed
                </p>
              </div>
            </div>
          </div>
        </div>

        {warning && (
          <p className="mt-4 rounded-[2px] border border-gold/30 bg-[#051022]/85 px-4 py-2.5 text-xs text-gold">
            {warning}
          </p>
        )}

        {/* Filter Bar + PR Feed */}
        <div className="mt-6 border-t border-border/80 pt-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter pull requests by organization"
              className="inline-flex flex-wrap gap-1.5 rounded-[3px] border border-border bg-[#051022]/90 p-1"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(option.id);
                      setLedgerExpanded(false);
                    }}
                    className={`relative min-h-[38px] cursor-pointer rounded-[2px] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-ink font-semibold' : 'text-muted-hi hover:text-parchment'
                    }`}
                  >
                    {isActive &&
                      (reducedMotion ? (
                        <span aria-hidden="true" className="absolute inset-0 rounded-[2px] bg-lime" />
                      ) : (
                        <motion.span
                          layoutId="ledger-filter-bar"
                          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[2px] bg-lime"
                        />
                      ))}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-muted-hi tabular-nums">
                Showing {visiblePrs.length} of {filteredPrs.length} PRs
              </span>
              {filteredPrs.length > 6 && (
                <button
                  type="button"
                  onClick={() => setLedgerExpanded((prev) => !prev)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[3px] border border-border bg-[#061428] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan transition-colors hover:border-lime hover:text-lime"
                >
                  {ledgerExpanded ? 'Show Fewer' : `Show All (${filteredPrs.length})`}
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 divide-y divide-border/70 rounded-[3px] border border-border/80 bg-[#051022]/85">
            {visiblePrs.map((pr) => (
              <a
                key={`${pr.repo}-${pr.number}`}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#0A203E]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="rounded-[2px] border border-cyan/30 bg-[#061428] px-2 py-0.5 text-cyan">
                      {pr.repo}
                    </span>
                    <span className="font-semibold text-lime tabular-nums">#{pr.number}</span>
                    {pr.mergedAt && <span className="text-muted tabular-nums">{pr.mergedAt}</span>}
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-parchment transition-colors group-hover:text-lime">
                    {pr.title}
                  </p>
                </div>

                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
          <div className="flex items-center gap-3 text-xs text-muted-hi">
            <KingdomCrestIcon className="h-5 w-5 text-cyan" />
            <span>
              Verified GitHub pull requests across Meshery (CNCF), Layer5, and Blowhorn AI.
            </span>
          </div>

          {siteConfig.githubUrl && (
            <RuneButton
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Profile</span>
            </RuneButton>
          )}
        </div>
      </OrnateFrame>
    </Section>
  );
}
