import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { MiniDragon, MiniRaven } from '../creatures/MiniatureCreatures';
import {
  CodeforcesIcon,
  EngravedDivider,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../ui/BrandIcons';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-bg px-5 py-8 text-center sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2.5">
        <div className="flex items-end justify-center gap-3">
          <MiniRaven className="mb-0.5 h-7 w-12" />
          <EngravedDivider className="w-44" />
          <MiniDragon className="h-14 w-24" />
        </div>
        <p className="font-lore text-lg text-parchment/85">{siteConfig.contact.footerLine}</p>
        {siteConfig.contact.footerOath && (
          <p className="font-lore text-sm italic text-muted-hi">{siteConfig.contact.footerOath}</p>
        )}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-hi">
          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 px-2.5 text-muted-hi transition-colors hover:text-gold"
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
              className="inline-flex min-h-[44px] items-center gap-2 px-2.5 text-muted-hi transition-colors hover:text-gold"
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
              className="inline-flex min-h-[44px] items-center gap-2 px-2.5 text-muted-hi transition-colors hover:text-gold"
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
              className="inline-flex min-h-[44px] items-center gap-2 px-2.5 text-muted-hi transition-colors hover:text-gold"
            >
              <CodeforcesIcon className="h-4 w-4" />
              <span>Codeforces</span>
            </a>
          )}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[44px] items-center break-all px-2.5 text-muted-hi transition-colors duration-150 hover:text-gold"
          >
            {siteConfig.email}
          </a>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-gold/30 bg-bg-2 px-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-gold transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-surface active:scale-[0.97] motion-reduce:active:scale-100 select-none"
          >
            <span>Return to Crest</span>
            <ArrowUp className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
