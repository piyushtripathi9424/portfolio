import { ArrowUpRight } from 'lucide-react';
import {
  CodeforcesIcon,
  GitHubIcon,
  KingdomCrestIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../components/ui/BrandIcons';
import { RuneButton } from '../components/ui/RuneButton';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/site';

export function AboutSection() {
  const { portraitImagePath, portraitAlt, epigraph } = siteConfig.about;
  const useForgePortrait = portraitImagePath === '/images/portrait.jpg';

  const profileLinks = [
    siteConfig.githubUrl
      ? { label: 'GitHub', handle: '@piyushtripathi9424', href: siteConfig.githubUrl, icon: GitHubIcon }
      : null,
    siteConfig.linkedinUrl
      ? { label: 'LinkedIn', handle: 'piyushtripathi29', href: siteConfig.linkedinUrl, icon: LinkedInIcon }
      : null,
    siteConfig.leetcodeUrl
      ? { label: 'LeetCode', handle: 'PiyushTripathi2910', href: siteConfig.leetcodeUrl, icon: LeetCodeIcon }
      : null,
    siteConfig.codeforcesUrl
      ? { label: 'Codeforces', handle: 'PiyushTripathi', href: siteConfig.codeforcesUrl, icon: CodeforcesIcon }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <Section id="about" tone="alt" labelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        label={siteConfig.about.label}
        title={siteConfig.about.heading}
        companion="knight"
      />

      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Cathedral Arch Portrait Alcove */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-[370px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-t-[200px] rounded-b-3xl opacity-75 blur-2xl"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(198,161,91,0.16), rgba(196,106,53,0.08) 48%, transparent 75%)',
            }}
          />
          <div className="relative overflow-hidden rounded-t-[170px] rounded-b-2xl border border-gold/40 bg-bg/95 p-2 shadow-[0_28px_70px_rgba(0,0,0,0.8)]">
            <div className="overflow-hidden rounded-t-[162px] rounded-b-xl border border-white/[0.08] bg-bg-2">
              <div className="relative aspect-[5/6] w-full overflow-hidden bg-gradient-to-b from-surface via-bg-2 to-bg">
                {portraitImagePath ? (
                  <>
                    {useForgePortrait ? (
                      <picture className="block h-full w-full">
                        <source
                          type="image/avif"
                          srcSet="/images/portrait-480.avif 480w, /images/portrait-760.avif 760w"
                          sizes="(max-width: 640px) 90vw, 370px"
                        />
                        <source
                          type="image/webp"
                          srcSet="/images/portrait-480.webp 480w, /images/portrait-760.webp 760w"
                          sizes="(max-width: 640px) 90vw, 370px"
                        />
                        <img
                          src={portraitImagePath}
                          alt={portraitAlt}
                          width={760}
                          height={912}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </picture>
                    ) : (
                      <img
                        src={portraitImagePath}
                        alt={portraitAlt}
                        width={760}
                        height={912}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-t-[160px] shadow-[inset_0_0_48px_rgba(9,9,9,0.75)]"
                    />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, rgba(196, 106, 53, 0.16) 0%, rgba(182, 154, 99, 0.08) 34%, rgba(9, 9, 9, 0.2) 72%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-5 rounded-t-[140px] border border-gold/15"
                    />
                    <svg
                      viewBox="0 0 220 260"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none h-52 w-44 text-gold/25"
                    >
                      <path
                        d="M110 26C86 26 68 48 64 78C61 102 68 122 82 135C54 148 34 182 28 238H192C186 182 166 148 138 135C152 122 159 102 156 78C152 48 134 26 110 26Z"
                        fill="url(#cloakShade)"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <defs>
                        <linearGradient id="cloakShade" x1="110" y1="26" x2="110" y2="238" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#B69A63" stopOpacity="0.16" />
                          <stop offset="60%" stopColor="#191715" stopOpacity="0.65" />
                          <stop offset="100%" stopColor="#090909" stopOpacity="0.95" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="relative z-10 -mt-20 flex flex-col items-center">
                      <div className="flex h-16 w-16 rotate-45 items-center justify-center border border-gold/60 bg-bg/95 shadow-[0_0_28px_rgba(196,106,53,0.22)]">
                        <KingdomCrestIcon className="-rotate-45 h-8 w-8 text-gold" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dedicated Stone Nameplate Pedestal Below Portrait */}
              <div className="border-t border-gold/30 bg-bg px-4 py-4 text-center">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-parchment">
                  {siteConfig.ownerName}
                </p>
                <p className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold/90">
                  {portraitImagePath ? 'Watcher on the Stack' : 'Portrait Space Reserved'}
                </p>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Unboxed Chronicle + Unified Obsidian Ledger + Coding & Social Profiles */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Chronicle I: Citadel &amp; Crown
            </span>
            <span className="font-lore text-sm italic text-muted-hi">
              {siteConfig.about.profileTitle}
            </span>
          </div>

          {epigraph && (
            <blockquote className="mt-4 font-lore text-lg italic text-gold/95">
              {epigraph}
            </blockquote>
          )}

          <div className="mt-4 space-y-4 border-l-2 border-gold/40 pl-5 sm:pl-6">
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 24)}
                className={`lore-text text-parchment ${index === 0 ? 'drop-cap' : 'text-parchment/90'}`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Unified Obsidian Bento Ledger */}
          <dl className="mt-5 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.1] bg-surface/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:grid-cols-2">
            {siteConfig.about.profileFields.map((field, idx, arr) => {
              const smLastRowStart = arr.length % 2 === 0 ? arr.length - 2 : arr.length - 1;
              const isSmLastRow = idx >= smLastRowStart;
              const isLastItem = idx === arr.length - 1;

              return (
                <div
                  key={field.label}
                  className={`px-4 py-3 ${
                    isLastItem
                      ? 'border-b-0'
                      : isSmLastRow
                        ? 'border-b border-white/[0.07] sm:border-b-0'
                        : 'border-b border-white/[0.07]'
                  } ${idx % 2 === 0 ? 'sm:border-r sm:border-white/[0.07]' : ''}`}
                >
                  <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/90">
                    {field.label}
                  </dt>
                  <dd className="mt-0.5 font-sans text-sm font-medium text-parchment tabular-nums">
                    {field.value}
                  </dd>
                  {field.note && (
                    <p className="mt-0.5 font-sans text-xs text-muted-hi tabular-nums">
                      {field.note}
                    </p>
                  )}
                </div>
              );
            })}
          </dl>

          {/* Profiles & Competitive Arenas */}
          <div className="mt-4">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-hi">
              Profiles &amp; Coding Arenas
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
              {profileLinks.map((profile) => {
                const Icon = profile.icon;
                return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      title={`${profile.label}: ${profile.handle}`}
                      className="group inline-flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border border-white/[0.1] bg-bg/90 px-3.5 py-2 transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold/65 hover:bg-surface active:scale-[0.98] sm:flex-auto"
                    >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <Icon className="h-4 w-4 shrink-0 text-gold transition-colors group-hover:text-ember" />
                      <span className="font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-parchment group-hover:text-gold">
                        {profile.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-muted-hi transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <RuneButton href="#projects" variant="ember" className="px-4 py-2 text-xs whitespace-nowrap">
              Client Projects
            </RuneButton>
            <RuneButton href="#covenants" variant="gold" className="px-4 py-2 text-xs whitespace-nowrap">
              Open Source
            </RuneButton>
            {siteConfig.resumePdfPath && (
              <RuneButton
                href={siteConfig.resumePdfPath}
                download="Piyush_Tripathi_Resume.pdf"
                variant="subtle"
                className="px-4 py-2 text-xs whitespace-nowrap"
              >
                Resume PDF
              </RuneButton>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
