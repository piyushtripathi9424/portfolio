import { useRef, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import type { RelicProject } from '../../types/portfolio';
import { GitHubIcon } from './BrandIcons';
import { RuneButton } from './RuneButton';

interface RelicCardProps {
  project: RelicProject;
  featured?: boolean;
}

export function RelicCard({ project, featured = false }: RelicCardProps) {
  const [inspected, setInspected] = useState(false);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const spot = spotRef.current;
    if (!spot) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);
    spot.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(198, 161, 91, 0.14), transparent 70%)`;
  };

  return (
    <article
      id={`project-${project.id}`}
      onMouseMove={handleMouseMove}
      className={`relic-tilt stone-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.1] hover:border-gold/55 ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      {/* Fine-pointer edge spotlight overlay (isolated layer, zero child recalc) */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
      />

      {/* Widescreen 2:1 Visual Showcase Plate */}
      <div
        className={`relative z-10 overflow-hidden border-white/[0.08] bg-bg ${
          featured ? 'border-b lg:w-[46%] lg:border-b-0 lg:border-r' : 'border-b'
        }`}
      >
        <picture
          className={`block w-full overflow-hidden ${
            featured ? 'aspect-[2/1] lg:aspect-auto lg:h-full lg:min-h-[320px]' : 'aspect-[2/1]'
          }`}
        >
          <source
            type="image/avif"
            srcSet={`${project.imageBasePath}-480.avif 480w, ${project.imageBasePath}-800.avif 800w`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <source
            type="image/webp"
            srcSet={`${project.imageBasePath}-480.webp 480w, ${project.imageBasePath}-800.webp 800w`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <img
            src={`${project.imageBasePath}.jpg`}
            alt={project.imageAlt}
            width={800}
            height={400}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </picture>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/20 to-transparent"
        />

        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
          <span className="truncate rounded-full border border-gold/45 bg-bg/85 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-gold backdrop-blur-md">
            {project.realmTag}
          </span>
          {project.badgeLabel ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ember/55 bg-bg/85 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-ember backdrop-blur-md">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember" />
              {project.badgeLabel}
            </span>
          ) : (
            project.isDummySlot && (
              <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-bg/85 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-hi backdrop-blur-md">
                Reserved
              </span>
            )
          )}
        </div>
      </div>

      {/* Symmetrical Structured Details Container */}
      <div className={`relative z-10 flex flex-1 flex-col p-5 sm:p-6 ${featured ? 'lg:w-[54%]' : ''}`}>
        <div>
          <h3 className="font-display text-lg font-semibold leading-snug tracking-[0.05em] text-parchment sm:text-xl lg:min-h-[3.5rem]">
            {project.name}
          </h3>
          <p className="mt-2 font-sans text-sm leading-relaxed text-parchment/90 lg:min-h-[6.25rem]">
            {project.description}
          </p>
        </div>

        {/* Equal-Height Framed Scope Box */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-4 flex-1 rounded-xl border border-white/[0.07] bg-bg/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <p className="border-b border-white/[0.06] pb-2 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-gold/90">
              Delivered Scope
            </p>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-parchment/85 sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Fixed Bottom Anchor */}
        <div className="mt-4 flex flex-col gap-3">
          {project.technologies.length > 0 && (
            <ul
              className="flex flex-wrap items-center gap-1.5 py-1"
              aria-label={`${project.name} technologies`}
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/[0.1] bg-bg/80 px-2.5 py-0.5 font-sans text-[11px] font-medium text-gold"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-white/[0.08] pt-2">
            <button
              type="button"
              aria-expanded={inspected}
              aria-controls={`artifact-lore-${project.id}`}
              onClick={() => setInspected((prev) => !prev)}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between font-display text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-ember active:scale-[0.98]"
            >
              <span>{inspected ? 'Hide Architecture Notes' : 'Architecture Notes'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  inspected ? 'rotate-180 text-ember' : 'rotate-0 text-gold'
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={`artifact-lore-${project.id}`}
              aria-hidden={!inspected}
              inert={!inspected}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                inspected ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="rounded-r-xl border-l-2 border-gold/55 bg-bg/85 py-2.5 pl-4 pr-3 font-lore text-base leading-relaxed text-muted-hi sm:text-lg">
                  {project.artifactNotes}
                </div>
              </div>
            </div>
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="grid grid-cols-1 gap-2.5 border-t border-white/[0.08] pt-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {project.liveUrl && (
                <RuneButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="ember"
                  size="compact"
                  className="w-full"
                >
                  <span>Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </RuneButton>
              )}
              {project.repoUrl && (
                <RuneButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="gold"
                  size="compact"
                  className="w-full"
                >
                  <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Source Code</span>
                </RuneButton>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
