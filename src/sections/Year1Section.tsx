import { useId } from 'react';
import { Award, TrendingUp } from 'lucide-react';
import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { year1Data } from '../data/academics';

function CgpaRing({ score, accent }: { score: string; accent: 'cyan' | 'lime' }) {
  const numeric = Number.parseFloat(score);
  const ratio = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric / 10)) : 0;
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);
  const gradientId = useId().replace(/:/g, '');

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[3px] border border-sky-200/20 bg-[#051022]/90">
      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id={`cgpa-${gradientId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent === 'cyan' ? '#56CCF2' : '#B8F26E'} />
            <stop offset="100%" stopColor={accent === 'cyan' ? '#B8F26E' : '#FCD34D'} />
          </linearGradient>
        </defs>
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="rgba(86, 204, 242, 0.16)"
          strokeWidth="5"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={`url(#cgpa-${gradientId})`}
          strokeWidth="5"
          strokeLinecap="butt"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-mono text-lg font-bold tracking-tight text-parchment tabular-nums">
          {score}
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-hi">
          / 10
        </span>
      </div>
    </div>
  );
}

export function Year1Section() {
  return (
    <Section
      id="year-1"
      titleId="year-1-heading"
      className="bg-[#07152B]"
      backdrop={<KingdomBackdrop variant="citadel" />}
    >
      <SectionHeading label={year1Data.label} heading={year1Data.heading} titleId="year-1-heading" intro={year1Data.intro} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {year1Data.tracks.map((track, idx) => {
          const isVtu = idx === 0;
          return (
            <OrnateFrame key={track.id} hoverLift paddingClassName="flex h-full flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                <p
                  className={`font-pixel text-[10px] uppercase tracking-[0.18em] ${
                    isVtu ? 'text-cyan' : 'text-lime'
                  }`}
                >
                  {track.eyebrow}
                </p>
                <span className="rounded-[2px] border border-border bg-[#061325] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-hi">
                  {track.badge}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-parchment sm:text-[1.65rem]">
                    {track.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-hi">{track.subtitle}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {track.scoreLabel}: <span className="text-parchment">{track.overallCgpa}</span>
                  </p>
                </div>

                <CgpaRing score={track.overallCgpa} accent={isVtu ? 'cyan' : 'lime'} />
              </div>

              {/* Clean segmented metric bar row (zero heavy nested dark cards) */}
              <div className="mt-6 grid grid-cols-1 divide-y divide-border/80 rounded-[3px] border border-border bg-[#051022]/85 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {track.metrics.map((metric) => (
                  <div key={metric.label} className="px-4 py-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-parchment tabular-nums sm:text-lg">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {isVtu && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-[2px] border border-lime/25 bg-lime/8 px-3.5 py-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-lime">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Semester Progression
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-parchment tabular-nums">
                    8.17 -&gt; 9.05 (+0.88)
                  </span>
                </div>
              )}

              {track.note && <p className="mt-4 text-xs leading-relaxed text-muted-hi">{track.note}</p>}
            </OrnateFrame>
          );
        })}
      </div>

      {/* Distinct Championship Leadership Strip */}
      <OrnateFrame className="mt-6" paddingClassName="p-6 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] uppercase tracking-[0.18em] text-lime">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {year1Data.leadership.eyebrow}
              </span>
              <span className="rounded-[2px] border border-cyan/30 bg-[#061325] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan">
                {year1Data.leadership.badge}
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-[0.06em] text-parchment sm:text-2xl">
              {year1Data.leadership.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-hi">
              {year1Data.leadership.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
            {year1Data.leadership.sports.map((sport) => (
              <span
                key={sport}
                className="rounded-[2px] border border-sky-200/20 bg-[#051022]/90 px-3 py-1.5 font-mono text-xs text-parchment"
              >
                {sport}
              </span>
            ))}
          </div>
        </div>
      </OrnateFrame>
    </Section>
  );
}
