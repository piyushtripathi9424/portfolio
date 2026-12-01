import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { AetherCanvas } from '../components/atmosphere/AetherCanvas';
import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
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
import { useReducedMotion } from '../hooks/useReducedMotion';

export function SummonSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const socialPlatforms = [
    siteConfig.githubUrl
      ? { label: 'GitHub', handle: `@${siteConfig.githubUsername ?? 'piyushtripathi9424'}`, href: siteConfig.githubUrl, icon: GitHubIcon }
      : null,
    siteConfig.linkedinUrl
      ? { label: 'LinkedIn', handle: '/in/piyushtripathi29', href: siteConfig.linkedinUrl, icon: LinkedInIcon }
      : null,
    siteConfig.leetcodeUrl
      ? { label: 'LeetCode', handle: 'PiyushTripathi2910', href: siteConfig.leetcodeUrl, icon: LeetCodeIcon }
      : null,
    siteConfig.codeforcesUrl
      ? { label: 'Codeforces', handle: 'PiyushTripathi', href: siteConfig.codeforcesUrl, icon: CodeforcesIcon }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    handle: string;
    href: string;
    icon: typeof GitHubIcon;
  }>;

  return (
    <Section
      id="summon"
      titleId="summon-heading"
      className="bg-[#061226]"
      backdrop={
        <>
          <KingdomBackdrop variant="sanctum" />
          <AetherCanvas variant="ambient" className="opacity-75" />
        </>
      }
    >
      <SectionHeading
        label={siteConfig.contact.label}
        heading={siteConfig.contact.heading}
        titleId="summon-heading"
        intro={siteConfig.contact.body}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Contact Plate */}
        <OrnateFrame paddingClassName="p-6 sm:p-8" className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-4">
            <span className="font-pixel text-[10px] uppercase tracking-[0.18em] text-cyan">
              {siteConfig.contact.rookeryLabel ?? 'Direct Dispatch'}
            </span>
            <span className="rounded-[2px] border border-lime/40 bg-lime/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
              Direct Inquiry
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-[0.06em] text-parchment sm:text-2xl">
            Send a Direct Message
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-hi sm:text-base">
            Reach out to collaborate on full-stack web engineering, backend APIs, or open-source tooling.
          </p>

          <div className="mt-6 flex flex-col justify-between gap-3 rounded-[3px] border border-border bg-[#051022]/90 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-cyan/35 bg-[#081A33]">
                <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                  Direct Email Address
                </span>
                <span className="mt-0.5 block truncate font-sans text-sm text-parchment sm:text-base">
                  {siteConfig.email}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex min-h-[44px] min-w-[144px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-lime/45 bg-[#081D38] px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-lime transition-[border-color,background-color,transform] duration-150 [transition-timing-function:var(--ease-out)] hover:border-lime hover:bg-lime/12 active:scale-[0.97]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
                    className="inline-flex items-center gap-1.5 text-lime"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Address
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <RuneButton href={`mailto:${siteConfig.email}`} variant="primary" className="w-full">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.primaryCta}</span>
            </RuneButton>

            {siteConfig.linkedinUrl && (
              <RuneButton
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                <span>LinkedIn</span>
              </RuneButton>
            )}

            {siteConfig.resumePdfPath && (
              <RuneButton
                href={siteConfig.resumePdfPath}
                download="Piyush_Tripathi_Resume.pdf"
                variant="subtle"
                className="w-full"
              >
                <FileDown className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>Resume PDF</span>
              </RuneButton>
            )}
          </div>
        </OrnateFrame>

        {/* Competitive & Social Profiles */}
        <OrnateFrame paddingClassName="flex h-full flex-col justify-between p-6 sm:p-7" className="lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-border/80 pb-4">
              <p className="font-pixel text-[10px] uppercase tracking-[0.18em] text-cyan">
                Verified Profiles &amp; Arenas
              </p>
              <KingdomCrestIcon className="h-5 w-5 text-cyan" />
            </div>

            <div className="mt-4 divide-y divide-border/75 rounded-[3px] border border-border bg-[#051022]/85">
              {socialPlatforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <a
                    key={platform.label}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[60px] items-center justify-between gap-3 px-4 py-3 transition-colors duration-150 hover:bg-[#0A203E]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-cyan/25 bg-[#081A33] text-cyan transition-colors group-hover:border-lime group-hover:text-lime">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-parchment group-hover:text-lime">
                          {platform.label}
                        </p>
                        <p className="font-mono text-xs text-muted-hi">{platform.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          <p className="mt-6 border-t border-border/80 pt-4 font-mono text-xs text-muted">
            Open-source repositories, algorithmic arenas, and direct software inquiries.
          </p>
        </OrnateFrame>
      </div>
    </Section>
  );
}
