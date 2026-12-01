import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../data/site';
import {
  CodeforcesIcon,
  GitHubIcon,
  KingdomCrestIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../ui/BrandIcons';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-bg px-5 py-10 text-center sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px gold-hairline opacity-70" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" aria-hidden="true" />
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-surface/80">
            <KingdomCrestIcon className="h-4.5 w-4.5 text-gold" />
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" aria-hidden="true" />
        </div>

        <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-parchment/90 sm:text-base">
          {siteConfig.contact.footerLine}
        </p>
        {siteConfig.contact.footerOath && (
          <p className="font-lore text-base italic text-muted-hi">{siteConfig.contact.footerOath}</p>
        )}

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-hi">
          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-muted-hi transition-[color,background-color] duration-150 hover:bg-surface/70 hover:text-gold"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
          {siteConfig.linkedinUrl && (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-muted-hi transition-[color,background-color] duration-150 hover:bg-surface/70 hover:text-gold"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          )}
          {siteConfig.leetcodeUrl && (
            <a
              href={siteConfig.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-muted-hi transition-[color,background-color] duration-150 hover:bg-surface/70 hover:text-gold"
            >
              <LeetCodeIcon className="h-4 w-4" />
              <span>LeetCode</span>
            </a>
          )}
          {siteConfig.codeforcesUrl && (
            <a
              href={siteConfig.codeforcesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-muted-hi transition-[color,background-color] duration-150 hover:bg-surface/70 hover:text-gold"
            >
              <CodeforcesIcon className="h-4 w-4" />
              <span>Codeforces</span>
            </a>
          )}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[44px] items-center break-all rounded-full px-3.5 text-muted-hi transition-[color,background-color] duration-150 hover:bg-surface/70 hover:text-gold"
          >
            {siteConfig.email}
          </a>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-gold/35 bg-surface px-4 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-gold transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-charcoal active:scale-[0.97] motion-reduce:active:scale-100 select-none"
          >
            <span>Return to Crest</span>
            <ArrowUp className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
