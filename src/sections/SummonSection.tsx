import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { BonfireGlow } from '../components/atmosphere/BonfireGlow';
import { EmberCanvas } from '../components/atmosphere/EmberCanvas';
import {
  CodeforcesIcon,
  GitHubIcon,
  KingdomCrestIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../components/ui/BrandIcons';
import { OrnateFrame } from '../components/ui/OrnateFrame';
import { RuneButton } from '../components/ui/RuneButton';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/site';

export function SummonSection() {
  const [copied, setCopied] = useState(false);

  const profileChannels = [
    siteConfig.githubUrl
      ? {
          label: 'GitHub',
          handle: '@piyushtripathi9424',
          href: siteConfig.githubUrl,
          icon: GitHubIcon,
        }
      : null,
    siteConfig.linkedinUrl
      ? {
          label: 'LinkedIn',
          handle: '/in/piyushtripathi29',
          href: siteConfig.linkedinUrl,
          icon: LinkedInIcon,
        }
      : null,
    siteConfig.leetcodeUrl
      ? {
          label: 'LeetCode',
          handle: 'PiyushTripathi2910',
          href: siteConfig.leetcodeUrl,
          icon: LeetCodeIcon,
        }
      : null,
    siteConfig.codeforcesUrl
      ? {
          label: 'Codeforces',
          handle: 'PiyushTripathi',
          href: siteConfig.codeforcesUrl,
          icon: CodeforcesIcon,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="summon" tone="primary" labelledBy="summon-heading" ravens className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 60% at 50% 90%, rgba(125, 37, 43, 0.24), rgba(198, 161, 91, 0.07) 48%, transparent 76%)',
        }}
      />
      <BonfireGlow intensity="summon" />
      <EmberCanvas intensity="summon" />

      <SectionHeading
        id="summon-heading"
        label={siteConfig.contact.label}
        title={siteConfig.contact.heading}
        intro={siteConfig.contact.body}
        companion="dragon"
      />

      <div className="relative z-10 mt-8 grid gap-7 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Primary Direct Dispatch Console */}
        <div className="lg:col-span-7">
          <OrnateFrame
            highlighted
            className="h-full"
            innerClassName="flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
                  {siteConfig.contact.rookeryLabel ?? 'Rookery Dispatch · Direct Mail'}
                </span>
                <span className="inline-flex items-center gap-2 border border-gold/30 bg-bg/85 px-2.5 py-0.5 font-sans text-[11px] font-medium text-gold/95">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-ember" />
                  <span>Direct Inquiry</span>
                </span>
              </div>

              <h3 className="heading-h3 mt-5 text-parchment">Send a Direct Dispatch</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted-hi sm:text-base">
                Reach out to collaborate on full-stack web engineering, backend APIs, or open-source tooling.
              </p>

              {/* Copyable Electronic Mail Plate */}
              <div className="mt-6 rounded-xl border border-gold/25 bg-bg/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/90">
                  Direct Email Address
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-surface text-ember"
                    >
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="break-all font-sans text-sm font-medium text-parchment sm:text-base">
                      {siteConfig.email}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex min-h-[44px] min-w-[138px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold/40 bg-surface px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-gold transition-[transform,border-color,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-charcoal hover:text-parchment active:scale-[0.97]"
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, transform: 'scale(0.92)' }}
                          animate={{ opacity: 1, transform: 'scale(1)' }}
                          exit={{ opacity: 0, transform: 'scale(0.92)' }}
                          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                          className="inline-flex items-center gap-2"
                        >
                          <Check className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
                          <span>Copied</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, transform: 'scale(0.92)' }}
                          animate={{ opacity: 1, transform: 'scale(1)' }}
                          exit={{ opacity: 0, transform: 'scale(0.92)' }}
                          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Address</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border/80 pt-5 sm:grid-cols-3">
              <RuneButton
                href={`mailto:${siteConfig.email}`}
                variant="ember"
                size="compact"
                className="w-full"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.primaryCta}</span>
              </RuneButton>

              {siteConfig.linkedinUrl && (
                <RuneButton
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="gold"
                  size="compact"
                  className="w-full"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </RuneButton>
              )}

              {siteConfig.resumePdfPath && (
                <RuneButton
                  href={siteConfig.resumePdfPath}
                  download="Piyush_Tripathi_Resume.pdf"
                  variant="subtle"
                  size="compact"
                  className="w-full"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Resume PDF</span>
                </RuneButton>
              )}
            </div>
          </OrnateFrame>
        </div>

        {/* Right: Verified Engineering & Coding Channels */}
        <div className="lg:col-span-5">
          <OrnateFrame className="h-full" innerClassName="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-3.5">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Sworn Profiles &amp; Arenas
                </span>
                <KingdomCrestIcon className="h-4 w-4 text-gold/80" />
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                {profileChannels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-bg/80 px-4 py-2.5 transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold/65 hover:bg-surface active:scale-[0.98]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-surface text-gold transition-colors group-hover:border-ember/60 group-hover:text-ember"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-xs font-semibold uppercase tracking-[0.12em] text-parchment group-hover:text-gold">
                            {channel.label}
                          </span>
                          <span className="block truncate font-sans text-xs text-muted-hi">
                            {channel.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-hi transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 border-t border-border/80 pt-3.5 font-lore text-sm italic text-muted-hi">
              Open-source contributions, competitive coding profiles, and direct software inquiries.
            </p>
          </OrnateFrame>
        </div>
      </div>
    </Section>
  );
}
