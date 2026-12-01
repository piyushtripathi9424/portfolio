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
        companion="guard"
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* Left Attribute Navigation Rail */}
        <div
          role="group"
          aria-label="Character attributes"
          className="grid gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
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
                className={`group relative flex min-h-[60px] w-full cursor-pointer items-center gap-3.5 border px-4 py-2.5 text-left transition-[transform,border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:active:scale-100 ${
                  isActive
                    ? 'border-gold bg-surface shadow-[0_8px_28px_rgba(196,106,53,0.14)]'
                    : 'border-border/80 bg-bg/85 hover:border-gold/55 hover:bg-surface/70'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 transition-colors ${
                    isActive ? 'bg-ember' : 'bg-transparent group-hover:bg-gold/50'
                  }`}
                />

                <span
                  aria-hidden="true"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                    isActive ? 'border-ember/70 bg-bg' : 'border-border bg-bg'
                  }`}
                >
                  <AttributeSigil id={attr.id} active={isActive} className="h-6 w-6" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span
                      className={`font-display text-sm font-semibold uppercase tracking-[0.12em] ${
                        isActive ? 'text-gold' : 'text-parchment'
                      }`}
                    >
                      {attr.name}
                    </span>
                    <span className="font-sans text-[11px] font-medium text-muted-hi tabular-nums">
                      {attr.technologies.length} tools
                    </span>
                  </span>
                  <span className="mt-0.5 block font-sans text-xs font-medium text-parchment/90 sm:text-sm">
                    {attr.discipline}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Unified Codex Panel: Selected Attribute + Interactive Inventory */}
        <div className="lg:col-span-7">
          <OrnateFrame
            highlighted
            className="h-full"
            innerClassName="flex h-full flex-col justify-between p-5 sm:p-7"
          >
            <motion.div
              key={selected.id}
              initial={reducedMotion ? false : { opacity: 0, transform: 'translateY(4px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ember/60 bg-bg">
                    <AttributeSigil id={selected.id} active className="h-7 w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ember whitespace-nowrap">
                      {selected.citadelLink ?? 'Active Attribute'}
                    </p>
                    <h3 className="heading-h3 text-gold">{selected.name}</h3>
                  </div>
                </div>

                {selected.linksToCovenants ? (
                  <a
                    href="#covenants"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-gold/45 bg-bg px-3.5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-parchment transition-colors hover:border-gold hover:text-gold"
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
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-gold/45 bg-bg px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-parchment transition-colors hover:border-gold hover:text-gold"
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
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-gold/45 bg-bg px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-parchment transition-colors hover:border-gold hover:text-gold"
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

            {/* Integrated Interactive Technology Inventory */}
            <div className="mt-6 border-t border-border pt-5">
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
                        className={`inline-flex min-h-[44px] cursor-pointer items-center border px-3 py-1.5 font-sans text-xs transition-[transform,border-color,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] motion-reduce:active:scale-100 sm:text-sm ${
                          attuned
                            ? 'border-ember bg-ember/20 font-semibold text-parchment shadow-[0_0_14px_rgba(196,106,53,0.22)]'
                            : 'border-border bg-bg text-muted-hi hover:border-gold/60 hover:text-parchment'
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
