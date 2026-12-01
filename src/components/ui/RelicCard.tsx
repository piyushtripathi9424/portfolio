import { useId, useRef, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import type { RelicProject } from '../../types/portfolio';
import { GitHubIcon } from './BrandIcons';
import { RuneButton } from './RuneButton';

interface RelicCardProps {
  project: RelicProject;
}

export function RelicCard({ project }: RelicCardProps) {
  const [notesOpen, setNotesOpen] = useState(false);
  const notesPanelId = useId();
  const spotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !spotRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(280px circle at ${x.toFixed(1)}px ${y.toFixed(
          1,
        )}px, rgba(86, 204, 242, 0.14), rgba(184, 242, 110, 0.05) 45%, transparent 72%)`;
        spotRef.current.style.opacity = '1';
      }
    });
  };

  const handlePointerLeave = () => {
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  return (
    <article
      id={`project-${project.id}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hud-panel hud-lift group relative flex h-full flex-col overflow-hidden rounded-[3px]"
    >
      {/* Top luminous gradient hairline & registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-lime/65 to-transparent"
      />
      <span
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />

      {/* Top Artwork Viewport */}
      <div className="relative overflow-hidden border-b border-border/80 bg-[#040B17]">
        <picture className="block">
          <source
            type="image/avif"
            srcSet={`${project.imageBasePath}-480.avif 480w, ${project.imageBasePath}-800.avif 800w`}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw"
          />
          <source
            type="image/webp"
            srcSet={`${project.imageBasePath}-480.webp 480w, ${project.imageBasePath}-800.webp 800w`}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw"
          />
          <img
            src={`${project.imageBasePath}.jpg`}
            alt={project.imageAlt}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
          />
        </picture>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06152B] via-[#06152B]/25 to-transparent"
        />

        <div className="absolute inset-x-3.5 bottom-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-[2px] border border-cyan/35 bg-[#051022]/88 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cyan backdrop-blur-sm">
            {project.realmTag}
          </span>
          {project.badgeLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-lime/50 bg-[#051022]/90 px-2.5 py-1 font-pixel text-[9px] uppercase tracking-[0.16em] text-lime backdrop-blur-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
              {project.badgeLabel}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold uppercase leading-snug tracking-[0.04em] text-parchment sm:text-xl">
          {project.name}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted-hi">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-4 rounded-[2px] border border-border/80 bg-[#051022]/75 p-4">
            <p className="font-pixel text-[9px] uppercase tracking-[0.18em] text-cyan">
              Delivered Scope
            </p>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted-hi">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-lime"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-[2px] border border-border bg-[#061428] px-2.5 py-1 font-mono text-[11px] text-muted-hi"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Smooth CSS Grid Accordion */}
        <div className="mt-auto pt-5">
          <div className="border-t border-border/80 pt-3">
            <button
              type="button"
              onClick={() => setNotesOpen((prev) => !prev)}
              aria-expanded={notesOpen}
              aria-controls={notesPanelId}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan transition-colors hover:text-lime"
            >
              <span>{notesOpen ? 'Hide Architecture Notes' : 'Architecture Notes'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 [transition-timing-function:var(--ease-out)] ${
                  notesOpen ? 'rotate-180 text-lime' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={notesPanelId}
              aria-hidden={!notesOpen}
              className="grid transition-[grid-template-rows,opacity] duration-250 [transition-timing-function:var(--ease-out)]"
              style={{
                gridTemplateRows: notesOpen ? '1fr' : '0fr',
                opacity: notesOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="mt-2 rounded-[2px] border border-border/80 bg-[#051022]/85 p-3.5 text-xs leading-relaxed text-muted-hi">
                  {project.artifactNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.liveUrl && (
              <RuneButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="flex-1"
              >
                <span>Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </RuneButton>
            )}
            {project.repoUrl && (
              <RuneButton
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="flex-1"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>Source Code</span>
              </RuneButton>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
