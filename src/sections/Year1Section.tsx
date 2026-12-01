import { useId } from 'react';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { year1Data } from '../data/academics';

function CgpaRing({ score, label }: { score: string; label: string }) {
  const gradId = useId().replace(/:/g, '');
  const numeric = Number.parseFloat(score);
  const ratio = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric / 10)) : 0;
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-gold/30 bg-bg/85 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <svg viewBox="0 0 80 80" className="h-16 w-16 -rotate-90" aria-hidden="true">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="5"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={`url(#cgpa-grad-${gradId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
        <defs>
          <linearGradient id={`cgpa-grad-${gradId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c46a35" />
            <stop offset="100%" stopColor="#c6a15b" />
          </linearGradient>
        </defs>
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-0.5 text-center">
        <span className="font-display text-lg font-bold leading-none text-gold tabular-nums">
          {score}
        </span>
        <span className="mt-1 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-hi">
          {label}
        </span>
      </div>
    </div>
  );
}

export function Year1Section() {
  return (
    <Section id="year-1" tone="primary" labelledBy="year1-heading">
      <SectionHeading
        id="year1-heading"
        label={year1Data.label}
        title={year1Data.heading}
        intro={year1Data.intro}
      />

      <div className="mt-9 grid gap-7 md:grid-cols-2">
        {year1Data.tracks.map((track) => (
          <OrnateFrame
            key={track.id}
            highlighted
            className="h-full"
            innerClassName="flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              {/* Eyebrow & Track Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
                  {track.eyebrow}
                </span>
                <span className="rounded-full border border-gold/30 bg-bg/85 px-3 py-0.5 font-sans text-[11px] font-medium text-gold/95">
                  {track.badge}
                </span>
              </div>

              {/* Title + Radial CGPA Gauge */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="heading-h3 text-parchment">{track.title}</h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted-hi sm:text-sm">
                    {track.subtitle}
                  </p>
                </div>

                <CgpaRing score={track.overallCgpa} label="/ 10" />
              </div>

              {/* Structured Sub-Metrics Bento Tiles */}
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {track.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-bg/75 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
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
              <p className="mt-5 border-t border-white/[0.08] pt-3.5 font-sans text-xs leading-relaxed text-muted-hi tabular-nums">
                {track.note}
              </p>
            )}
          </OrnateFrame>
        ))}
      </div>

      {year1Data.leadership && (
        <OrnateFrame className="mt-7" innerClassName="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
              {year1Data.leadership.eyebrow}
            </span>
            <span className="rounded-full border border-gold/30 bg-bg/85 px-3 py-0.5 font-sans text-[11px] font-medium text-gold/95">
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
                  className="rounded-full border border-white/[0.1] bg-bg/85 px-3.5 py-1 font-sans text-xs font-medium text-parchment/90"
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
