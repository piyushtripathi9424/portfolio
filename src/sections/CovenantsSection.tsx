import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, GitMerge, GitPullRequest, Globe } from 'lucide-react';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { RuneButton } from '../components/ui/RuneButton';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { covenantsData } from '../data/covenants';
import { siteConfig } from '../data/site';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { useReducedMotion } from '../hooks/useReducedMotion';

type RepoFilter = 'all' | 'meshery' | 'layer5' | 'blowhorn';

export function CovenantsSection() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('all');
  const [expandedLedger, setExpandedLedger] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { status, data, warning } = useGitHubStats(siteConfig.githubUsername, inView);

  return (
    <Section id="covenants" tone="alt" labelledBy="covenants-heading" ravens>
      <div ref={sentinelRef} />
      <SectionHeading
        id="covenants-heading"
        label={covenantsData.label}
        title={covenantsData.heading}
        intro={covenantsData.intro}
        companion="guard"
      />

      {/* 3 Organization Spotlight Cards: Meshery, Layer5 & Blowhorn */}
      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {covenantsData.factions.map((faction) => {
          const factionPrCount = data.recentMergedPRs.filter((pr) =>
            pr.repo.toLowerCase().includes(faction.id),
          ).length;

          return (
            <article
              key={faction.id}
              className="relic-tilt stone-card group flex h-full flex-col rounded-2xl border border-white/[0.1] p-5 hover:border-gold/55 sm:p-6"
            >
              {faction.bannerTag && (
                <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-ember">
                    {faction.bannerTag}
                  </span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold/65" />
                </div>
              )}

              <div className="flex items-center gap-3.5">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-gold/55 bg-bg shadow-[0_0_24px_rgba(196,106,53,0.16)] transition-transform duration-300 group-hover:scale-105">
                  <picture className="block h-full w-full">
                    <source
                      type="image/avif"
                      srcSet={`${faction.emblemBasePath}-240.avif 240w, ${faction.emblemBasePath}-480.avif 480w`}
                      sizes="64px"
                    />
                    <source
                      type="image/webp"
                      srcSet={`${faction.emblemBasePath}-240.webp 240w, ${faction.emblemBasePath}-480.webp 480w`}
                      sizes="64px"
                    />
                    <img
                      src={`${faction.emblemBasePath}.jpg`}
                      alt={faction.emblemAlt}
                      width={240}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <div className="min-w-0">
                  <h3 className="heading-h3 text-gold">{faction.name}</h3>
                  <p className="mt-0.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-hi">
                    {faction.roleTitle}
                  </p>
                </div>
              </div>

              <p className="mt-4 flex-1 font-sans text-sm leading-relaxed text-parchment/90">
                {faction.summary}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-border/80 pt-4">
                <RuneButton
                  href={faction.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="gold"
                  className="flex-1 px-3 py-2 text-xs"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </RuneButton>
                {faction.websiteUrl && (
                  <RuneButton
                    href={faction.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="subtle"
                    aria-label={`Visit ${faction.name} official website`}
                    title={`Visit ${faction.name} website`}
                    className="min-w-[44px] px-3 py-2 text-xs"
                  >
                    <Globe className="h-4 w-4 text-ember" aria-hidden="true" />
                  </RuneButton>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setRepoFilter(faction.id);
                    document
                      .getElementById('white-book-ledger')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-xl border border-white/[0.1] bg-bg/85 px-3.5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-gold tabular-nums transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold/60 hover:bg-surface active:scale-[0.97]"
                >
                  {factionPrCount > 0
                    ? `${factionPrCount} ${factionPrCount === 1 ? 'PR' : 'PRs'}`
                    : 'Filter PRs'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Live & Snapshot GitHub Contribution Ledger */}
      <OrnateFrame className="mt-6" innerClassName="p-5 sm:p-7">
        <div
          id="white-book-ledger"
          className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="heading-h3 text-parchment">Covenant Ledger: The White Book</h3>
            <p className="mt-1 font-sans text-sm text-muted-hi">
              Recorded merged pull requests, workflow templates, code reviews, and upstream collaboration
            </p>
          </div>
          {data.asOf && status !== 'empty' && (
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              As of {data.asOf}
            </span>
          )}
        </div>

        {status === 'empty' && (
          <p className="lore-text mt-6 text-muted-hi">
            No GitHub handle is currently bound to this ledger. Use the organization links above
            to inspect Meshery, Layer5, and Blowhorn repositories directly.
          </p>
        )}

        {status === 'loading' && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
            <div className="h-24 animate-pulse border border-border bg-bg-2" />
            <div className="h-24 animate-pulse border border-border bg-bg-2" />
          </div>
        )}

        {status === 'error' && (
          <p className="mt-6 font-sans text-base text-muted-hi" role="status">
            Unable to retrieve GitHub contribution metrics right now. Visit the organization
            repositories linked above to view pull request activity directly.
          </p>
        )}

        {status === 'ready' && (
          <>
            {warning && (
              <p className="mt-4 border-l-2 border-gold/60 pl-3 font-sans text-sm text-muted-hi">
                {warning}
              </p>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-bg/75 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-ember/50 bg-surface text-ember">
                  <GitMerge className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-parchment tabular-nums sm:text-3xl">
                    {data.mergedCount}
                  </p>
                  <p className="font-sans text-sm text-muted-hi">
                    Merged PRs across Meshery, Layer5 &amp; Blowhorn
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-bg/75 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-surface text-gold">
                  <GitPullRequest className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-parchment tabular-nums sm:text-3xl">
                    {data.reviewedCount}
                  </p>
                  <p className="font-sans text-sm text-muted-hi">Pull requests reviewed</p>
                </div>
              </div>
            </div>

            {data.recentMergedPRs.length > 0 && (() => {
              const allPrs = data.recentMergedPRs;
              const counts = {
                all: allPrs.length,
                meshery: allPrs.filter((pr) => pr.repo.toLowerCase().includes('meshery')).length,
                layer5: allPrs.filter((pr) => pr.repo.toLowerCase().includes('layer5')).length,
                blowhorn: allPrs.filter((pr) => pr.repo.toLowerCase().includes('blowhorn')).length,
              };
              const filteredPrs = allPrs.filter((pr) => {
                if (repoFilter === 'all') return true;
                return pr.repo.toLowerCase().includes(repoFilter);
              });

              return (
                <div className="mt-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                        All Merged Pull Requests
                      </h4>
                      <span className="font-sans text-xs text-muted-hi tabular-nums">
                        Showing {filteredPrs.length} of {allPrs.length}
                      </span>
                    </div>
                    <div
                      role="group"
                      aria-label="Filter pull requests by organization"
                      className="flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-bg/70 p-1"
                    >
                      {(
                        [
                          { id: 'all', label: `All (${counts.all})` },
                          { id: 'meshery', label: `Meshery (${counts.meshery})` },
                          { id: 'layer5', label: `Layer5 (${counts.layer5})` },
                          { id: 'blowhorn', label: `Blowhorn (${counts.blowhorn})` },
                        ] as const
                      ).map((tab) => {
                        const active = repoFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setRepoFilter(tab.id)}
                            className={`relative inline-flex min-h-[38px] cursor-pointer items-center rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.08em] tabular-nums transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                              active ? 'text-gold' : 'text-muted-hi hover:text-parchment'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId={reducedMotion ? undefined : 'ledger-filter-pill'}
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full border border-gold/40 bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <ul
                    tabIndex={filteredPrs.length > 8 && !expandedLedger ? 0 : undefined}
                    aria-label="Merged pull requests list"
                    className={`tfk-scrollbar mt-3.5 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.08] bg-bg/80 ${
                      !expandedLedger && filteredPrs.length > 8
                        ? 'max-h-[21rem] overflow-y-auto'
                        : ''
                    }`}
                  >
                    {filteredPrs.length === 0 ? (
                      <li className="px-4 py-4 font-sans text-sm text-muted-hi">
                        No pull requests listed under this filter in the current snapshot.
                      </li>
                    ) : (
                      filteredPrs.map((pr) => (
                        <li key={pr.url}>
                          <a
                            href={pr.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex min-h-[48px] flex-col gap-1 px-4 py-3 transition-colors duration-150 hover:bg-surface/85 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                          >
                            <span className="font-sans text-sm font-medium text-parchment transition-colors group-hover:text-gold">
                              {pr.title}
                            </span>
                            <span className="flex shrink-0 items-center gap-3 font-sans text-xs text-muted-hi tabular-nums">
                              <span className="rounded-full border border-white/[0.1] bg-bg-2 px-2.5 py-0.5 text-gold/90">
                                {pr.repo} #{pr.number}
                              </span>
                              {pr.mergedAt && <span>{pr.mergedAt}</span>}
                              <ExternalLink className="h-3.5 w-3.5 text-gold transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                            </span>
                          </a>
                        </li>
                      ))
                    )}
                  </ul>

                  {filteredPrs.length > 8 && (
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setExpandedLedger((prev) => !prev)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-gold/35 bg-bg-2 px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-gold transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-surface active:scale-[0.97]"
                      >
                        {expandedLedger
                          ? 'Collapse Ledger Scroll View'
                          : `Expand Full Ledger (${filteredPrs.length} PRs)`}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </>
        )}
      </OrnateFrame>
    </Section>
  );
}
