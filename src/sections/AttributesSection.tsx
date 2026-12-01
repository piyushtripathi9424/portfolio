import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { AttributeSigil, CodeforcesIcon, LeetCodeIcon } from '../components/ui/BrandIcons';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { attributesData } from '../data/attributes';
import { siteConfig } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { AttributeId } from '../types/portfolio';

export function AttributesSection() {
  const [selectedId, setSelectedId] = useState<AttributeId>('dexterity');
  const reducedMotion = useReducedMotion();

  const selected =
    attributesData.items.find((item) => item.id === selectedId) ?? attributesData.items[0]!;
  const highlightedTech = new Set(selected.technologies);

  return (
    <Section id="attributes" tone="alt" labelledBy="attributes-heading">
      <SectionHeading
        id="attributes-heading"
        label={attributesData.label}
        title={attributesData.heading}
        intro={attributesData.intro}
      />

      <div className="mt-9 grid gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* Left Attribute Navigation Rail */}
        <div
          role="group"
          aria-label="Engineering disciplines"
          className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
        >
          {attributesData.items.map((attr) => {
            const isActive = attr.id === selected.id;
            return (
              <button
                key={attr.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedId(attr.id)}
                onFocus={() => setSelectedId(attr.id)}
                className={`group relative flex min-h-[64px] w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-[transform,border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:active:scale-100 ${
                  isActive
                    ? 'border-gold/60 bg-surface/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_28px_rgba(196,106,53,0.14)]'
                    : 'border-white/[0.08] bg-bg/75 hover:border-gold/40 hover:bg-surface/65'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'attr-active-bar'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-ember"
                  />
                )}

                <span
                  aria-hidden="true"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive ? 'border-ember/60 bg-bg shadow-[0_0_16px_rgba(196,106,53,0.18)]' : 'border-white/[0.1] bg-bg'
                  }`}
                >
                  <AttributeSigil id={attr.id} active={isActive} className="h-5 w-5" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-display text-sm font-semibold uppercase tracking-[0.1em] ${
                        isActive ? 'text-gold' : 'text-parchment'
                      }`}
                    >
                      {attr.name}
                    </span>
                    <span className="rounded-full bg-bg/85 px-2 py-0.5 font-sans text-[11px] font-medium text-muted-hi tabular-nums">
                      {attr.technologies.length}
                    </span>
                  </span>
                  <span className="mt-0.5 block font-sans text-xs font-medium text-parchment/85 sm:text-sm">
                    {attr.discipline}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Unified Codex Bento Panel */}
        <div className="lg:col-span-7">
          <OrnateFrame
            highlighted
            className="h-full"
            innerClassName="flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <motion.div
              key={selected.id}
              initial={reducedMotion ? false : { opacity: 0, transform: 'translateY(4px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ember/55 bg-bg">
                    <AttributeSigil id={selected.id} active className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ember">
                      {selected.citadelLink ?? 'Active Discipline'}
                    </p>
                    <h3 className="heading-h3 text-gold">{selected.name}</h3>
                  </div>
                </div>

                {selected.linksToCovenants ? (
                  <a
                    href="#covenants"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-gold/40 bg-bg px-3.5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-parchment transition-[transform,border-color,color] duration-150 hover:border-gold hover:text-gold active:scale-[0.97]"
                  >
                    <span>Open Source Orgs</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
                  </a>
                ) : (
                  (selected.id === 'intelligence' || selected.id === 'strength') && (
                    <div className="flex shrink-0 items-center gap-2">
                      {siteConfig.leetcodeUrl && (
                        <a
                          href={siteConfig.leetcodeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-gold/40 bg-bg px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-parchment transition-[transform,border-color,color] duration-150 hover:border-gold hover:text-gold active:scale-[0.97]"
                        >
                          <LeetCodeIcon className="h-3.5 w-3.5 text-ember" />
                          <span>LeetCode</span>
                        </a>
                      )}
                      {siteConfig.codeforcesUrl && (
                        <a
                          href={siteConfig.codeforcesUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-gold/40 bg-bg px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-parchment transition-[transform,border-color,color] duration-150 hover:border-gold hover:text-gold active:scale-[0.97]"
                        >
                          <CodeforcesIcon className="h-3.5 w-3.5 text-gold" />
                          <span>Codeforces</span>
                        </a>
                      )}
                    </div>
                  )
                )}
              </div>

              <p className="mt-4 font-sans text-base font-semibold text-parchment sm:text-lg">
                {selected.discipline}
              </p>
              <p className="mt-1 font-sans text-sm text-gold/90">{selected.plainSummary}</p>
              <p className="lore-text mt-2.5 text-parchment/90">{selected.description}</p>
            </motion.div>

            {/* Integrated Interactive Technology Pills */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-parchment sm:text-sm">
                  {attributesData.inventoryHeading}
                </p>
                <span className="font-sans text-xs text-muted-hi tabular-nums">
                  {selected.technologies.length} of {attributesData.inventory.length} linked · select any tool
                </span>
              </div>

              <ul className="mt-3.5 flex flex-wrap gap-2">
                {attributesData.inventory.map((tech) => {
                  const attuned = highlightedTech.has(tech);
                  const matchingAttr = attributesData.items.find((attr) =>
                    attr.technologies.includes(tech),
                  );
                  return (
                    <li key={tech}>
                      <button
                        type="button"
                        onClick={() => {
                          if (matchingAttr) setSelectedId(matchingAttr.id);
                        }}
                        title={
                          matchingAttr
                            ? `Select ${matchingAttr.name} (${matchingAttr.discipline})`
                            : undefined
                        }
                        aria-pressed={attuned}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-3.5 py-1.5 font-sans text-xs transition-[transform,border-color,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] motion-reduce:active:scale-100 sm:text-sm ${
                          attuned
                            ? 'border-ember/80 bg-ember/20 font-semibold text-parchment shadow-[0_0_18px_rgba(196,106,53,0.22)]'
                            : 'border-white/[0.1] bg-bg/75 text-muted-hi hover:border-gold/55 hover:text-parchment'
                        }`}
                      >
                        {tech}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </OrnateFrame>
        </div>
      </div>
    </Section>
  );
}
