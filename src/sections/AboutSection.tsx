import { FileDown, MapPin } from 'lucide-react';
import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { RuneButton } from '../components/ui/RuneButton';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/site';

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <Section
      id="about"
      titleId="about-heading"
      className="bg-[#050E1D]"
      backdrop={<KingdomBackdrop variant="sanctum" />}
    >
      <SectionHeading label={about.label} heading={about.heading} titleId="about-heading" />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Observatory Portrait Card */}
        <div className="lg:col-span-5">
          <OrnateFrame paddingClassName="p-4 sm:p-5">
            <div className="relative overflow-hidden rounded-[2px] border border-sky-200/20 bg-[#040B17]">
              <picture className="block">
                <source
                  type="image/avif"
                  srcSet="/images/portrait-480.avif 480w, /images/portrait-760.avif 760w"
                  sizes="(min-width: 1024px) 360px, 100vw"
                />
                <source
                  type="image/webp"
                  srcSet="/images/portrait-480.webp 480w, /images/portrait-760.webp 760w"
                  sizes="(min-width: 1024px) 360px, 100vw"
                />
                <img
                  src={about.portraitImagePath ?? '/images/portrait.jpg'}
                  alt={about.portraitAlt}
                  width={760}
                  height={950}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </picture>

              {/* Twilight sky gradient perimeter blend preserving crisp natural skin lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 72% at 50% 42%, transparent 56%, rgba(5, 16, 34, 0.78) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#051022] via-[#051022]/75 to-transparent"
              />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-[2px] border border-cyan/30 bg-[#051022]/85 px-3 py-2 backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-parchment">
                  <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                  <span>Bangalore, India</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
                  Active
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {siteConfig.resumePdfPath && (
                <RuneButton
                  href={siteConfig.resumePdfPath}
                  download="Piyush_Tripathi_Resume.pdf"
                  variant="primary"
                  className="flex-1"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </RuneButton>
              )}

              {siteConfig.githubUrl && (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border bg-[#07182E] text-muted-hi transition-colors duration-150 hover:border-lime hover:text-lime"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}

              {siteConfig.linkedinUrl && (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border bg-[#07182E] text-muted-hi transition-colors duration-150 hover:border-cyan hover:text-cyan"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </OrnateFrame>
        </div>

        {/* Right Editorial Bio + Clean Hairline Matrix (Zero nested grey card stacks) */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {about.epigraph && (
            <div className="border-l-2 border-lime pl-4">
              <p className="font-display text-lg font-medium leading-snug text-parchment sm:text-2xl">
                {about.epigraph}
              </p>
            </div>
          )}

          <div className="space-y-4 text-sm leading-relaxed text-muted-hi sm:text-base">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Open Architectural 2x2 Grid with hairline dividers */}
          <div className="mt-1">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-cyan">
                {about.profileTitle}
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Verified Facts
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-border/80 rounded-[3px] border border-border bg-[#07182E]/75 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {about.profileFields.map((field, idx) => (
                <div
                  key={field.label}
                  className={`p-4 sm:p-5 ${idx >= 2 ? 'sm:border-t sm:border-border/80' : ''}`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
                    {field.label}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-parchment">
                    {field.value}
                  </p>
                  {field.note && <p className="mt-1 text-xs text-muted-hi">{field.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
