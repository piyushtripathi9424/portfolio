import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
import { AttributeSigil } from '../components/ui/BrandIcons';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { attributesData } from '../data/attributes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { AttributeId } from '../types/portfolio';

export function AttributesSection() {
  const [activeId, setActiveId] = useState<AttributeId>('intelligence');
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const activeAttribute = useMemo(
    () => attributesData.items.find((item) => item.id === activeId) ?? attributesData.items[0]!,
    [activeId],
  );

  const handleSelectTool = (tool: string) => {
    setSelectedTool((prev) => (prev === tool ? null : tool));
    const match = attributesData.items.find((item) =>
      item.technologies.some((tech) => tech.toLowerCase() === tool.toLowerCase()),
    );
    if (match) setActiveId(match.id);
  };

  return (
    <Section
      id="attributes"
      titleId="attributes-heading"
      className="bg-[#050E1D]"
      backdrop={<KingdomBackdrop variant="runes" />}
    >
      <SectionHeading
        label={attributesData.label}
        heading={attributesData.heading}
        titleId="attributes-heading"
        intro={attributesData.intro}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Numbered Vertical Discipline Rail */}
        <div role="tablist" aria-label="Technical disciplines" className="space-y-2 lg:col-span-5">
          {attributesData.items.map((item, idx) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] border px-4 py-3 text-left transition-[background-color,border-color,transform] duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.99] ${
                  isSelected
                    ? 'border-lime/55 bg-[#0B2342] text-parchment shadow-[0_8px_28px_rgba(4,12,24,0.45)]'
                    : 'border-border/80 bg-[#07162B]/75 text-muted-hi hover:border-cyan/45 hover:bg-[#091D38]'
                }`}
              >
                {isSelected &&
                  (reducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 top-2 w-[3px] bg-lime"
                    />
                  ) : (
                    <motion.span
                      layoutId="attr-active-rail"
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 top-2 w-[3px] bg-lime shadow-[0_0_8px_rgba(184,242,110,0.7)]"
                    />
                  ))}

                <div className="flex items-center gap-3.5 pl-1">
                  <span className="font-mono text-[11px] font-semibold text-muted tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-sky-200/15 bg-[#051022]">
                    <AttributeSigil id={item.id} active={isSelected} className="h-6 w-6" />
                  </div>
                  <div>
                    <p
                      className={`font-display text-sm font-semibold uppercase tracking-[0.12em] ${
                        isSelected ? 'text-lime' : 'text-parchment'
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-hi">{item.discipline}</p>
                  </div>
                </div>

                <span className="rounded-[2px] border border-border/80 bg-[#051022] px-2 py-0.5 font-mono text-[11px] text-cyan tabular-nums">
                  {item.technologies.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail Blueprint + Interactive Inventory */}
        <div className="lg:col-span-7">
          <OrnateFrame paddingClassName="h-full p-6 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeAttribute.id}
                role="tabpanel"
                id={`panel-${activeAttribute.id}`}
                aria-labelledby={`tab-${activeAttribute.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: reducedMotion ? 0.05 : 0.16, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[3px] border border-lime/40 bg-[#051022]">
                      <AttributeSigil id={activeAttribute.id} active className="h-9 w-9" />
                    </div>
                    <div>
                      {activeAttribute.citadelLink && (
                        <p className="font-pixel text-[10px] uppercase tracking-[0.18em] text-cyan">
                          {activeAttribute.citadelLink}
                        </p>
                      )}
                      <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.06em] text-parchment">
                        {activeAttribute.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-display text-base font-semibold text-parchment">
                    {activeAttribute.discipline}
                  </p>
                  <p className="mt-1 font-mono text-xs text-lime">{activeAttribute.plainSummary}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-hi sm:text-base">
                    {activeAttribute.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Technology Inventory Grid */}
            <div className="mt-7 border-t border-border/80 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-pixel text-[10px] uppercase tracking-[0.18em] text-cyan">
                  {attributesData.inventoryHeading}
                </p>
                <p className="font-mono text-[11px] text-muted-hi tabular-nums">
                  {activeAttribute.technologies.length} of {attributesData.inventory.length} linked
                </p>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {attributesData.inventory.map((tool) => {
                  const isHighlighted = activeAttribute.technologies.some(
                    (tech) => tech.toLowerCase() === tool.toLowerCase(),
                  );
                  const isSelectedTool = selectedTool === tool;

                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => handleSelectTool(tool)}
                      className={`min-h-[38px] cursor-pointer rounded-[2px] border px-3 py-1 font-mono text-xs transition-[background-color,border-color,color,transform] duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.97] ${
                        isSelectedTool
                          ? 'border-lime bg-lime text-ink font-semibold'
                          : isHighlighted
                            ? 'border-lime/55 bg-lime/12 text-lime'
                            : 'border-border/80 bg-[#051022]/85 text-muted-hi hover:border-cyan/60 hover:text-parchment'
                      }`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>
          </OrnateFrame>
        </div>
      </div>
    </Section>
  );
}
