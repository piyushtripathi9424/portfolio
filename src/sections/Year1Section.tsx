import { OrnateFrame } from '../components/ui/OrnateFrame';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { year1Data } from '../data/academics';

export function Year1Section() {
  return (
    <Section id="year-1" tone="primary" labelledBy="year1-heading">
      <SectionHeading
        id="year1-heading"
        label={year1Data.label}
        title={year1Data.heading}
        intro={year1Data.intro}
      />

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {year1Data.tracks.map((track) => (
          <OrnateFrame
            key={track.id}
            highlighted
            className="h-full"
            innerClassName="flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              {/* Eyebrow & Track Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
                  {track.eyebrow}
                </span>
                <span className="border border-gold/30 bg-bg/85 px-2.5 py-0.5 font-sans text-[11px] font-medium text-gold/95">
                  {track.badge}
                </span>
              </div>

              {/* Title + Headline CGPA Panel */}
              <div className="mt-5 flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="heading-h3 text-parchment">{track.title}</h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted-hi sm:text-sm">
                    {track.subtitle}
                  </p>
                </div>

                <div className="min-w-[104px] shrink-0 border border-gold/45 bg-bg/90 px-3.5 py-2 text-center shadow-[inset_0_1px_0_rgba(198,161,91,0.16)] sm:min-w-[122px] sm:px-4 sm:py-2.5">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-gold/90">
                    {track.scoreLabel}
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold tracking-[0.06em] text-gold tabular-nums sm:text-3xl">
                    {track.overallCgpa}
                  </p>
                </div>
              </div>

              {/* Structured Sub-Metrics Grid */}
              <dl className="mt-6 grid grid-cols-1 border border-border/85 bg-bg/75 sm:grid-cols-2">
                {track.metrics.map((metric, idx, arr) => (
                  <div
                    key={metric.label}
                    className={`px-4 py-3 ${
                      idx === arr.length - 1
                        ? 'border-b-0'
                        : 'border-b border-border/80 sm:border-b-0'
                    } ${idx % 2 === 0 ? 'sm:border-r sm:border-border/80' : ''}`}
                  >
                    <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/90">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-sans text-base font-semibold text-parchment tabular-nums">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {track.note && (
              <p className="mt-5 border-t border-border/80 pt-3.5 font-sans text-xs leading-relaxed text-muted-hi tabular-nums">
                {track.note}
              </p>
            )}
          </OrnateFrame>
        ))}
      </div>

      {year1Data.leadership && (
        <OrnateFrame className="mt-7" innerClassName="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
              {year1Data.leadership.eyebrow}
            </span>
            <span className="border border-gold/30 bg-bg/85 px-2.5 py-0.5 font-sans text-[11px] font-medium text-gold/95">
              {year1Data.leadership.badge}
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="heading-h3 text-parchment">{year1Data.leadership.title}</h3>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted-hi sm:text-sm">
                {year1Data.leadership.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
              {year1Data.leadership.sports.map((sport) => (
                <span
                  key={sport}
                  className="border border-border bg-bg/85 px-3 py-1 font-sans text-xs font-medium text-parchment/90"
                >
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </OrnateFrame>
      )}
    </Section>
  );
}
