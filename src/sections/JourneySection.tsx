import { ExternalLink } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { journeyData } from '../data/journey';

export function JourneySection() {
  return (
    <Section id="journey" titleId="journey-heading" className="bg-[#07152B]">
      <SectionHeading
        titleId="journey-heading"
        label={journeyData.label}
        heading={journeyData.heading}
        intro={journeyData.intro}
      />

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-gold/70 via-border to-ember/70 md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-8 md:space-y-12">
          {journeyData.encounters.map((encounter, index) => {
            const alignRight = index % 2 === 1;
            const isVerifiedEntry = Boolean(encounter.outcome || encounter.linkUrl);

            return (
              <li
                key={encounter.id}
                className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-4 top-7 z-10 flex h-4 w-4 -translate-x-1/2 rotate-45 items-center justify-center border bg-bg md:left-1/2 ${
                    isVerifiedEntry ? 'border-gold shadow-[0_0_12px_rgba(196,106,53,0.45)]' : 'border-border'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 ${isVerifiedEntry ? 'bg-ember' : 'bg-gold/40'}`}
                  />
                </span>

                <div className={alignRight ? 'md:col-start-2' : 'md:col-start-1'}>
                  <div
                    className={`border p-6 transition-colors ${
                      isVerifiedEntry
                        ? 'border-gold/45 bg-surface shadow-[0_16px_42px_rgba(0,0,0,0.55)] hover:border-gold/75'
                        : 'border-dashed border-border bg-bg/65'
                    }`}
                  >
                    <p
                      className={`font-display text-xs font-semibold uppercase tracking-[0.2em] ${
                        isVerifiedEntry ? 'text-ember' : 'text-muted-hi'
                      }`}
                    >
                      {encounter.realm}
                    </p>
                    <h3 className="heading-h3 mt-1.5 text-parchment">{encounter.challenge}</h3>

                    <p className="mt-3 font-sans text-base leading-relaxed text-parchment/90">
                      {encounter.description}
                    </p>

                    {encounter.skills.length > 0 && (
                      <ul
                        className="mt-4 flex flex-wrap gap-2"
                        aria-label={`${encounter.challenge} skills`}
                      >
                        {encounter.skills.map((skill) => (
                          <li
                            key={skill}
                            className="border border-border bg-bg px-2.5 py-1 font-sans text-xs font-medium text-gold"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}

                    {encounter.outcome && (
                      <p className="mt-4 border-t border-border pt-3 font-lore text-lg text-muted-hi">
                        {encounter.outcome}
                      </p>
                    )}

                    {encounter.linkUrl && encounter.linkLabel && (
                      <div className="mt-4">
                        <a
                          href={encounter.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:text-ember"
                        >
                          <span>{encounter.linkLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
