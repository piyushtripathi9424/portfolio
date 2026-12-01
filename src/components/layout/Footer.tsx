import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { GitHubIcon, KingdomCrestIcon, LinkedInIcon } from '../ui/BrandIcons';

export function Footer() {
  return (
    <footer className="relative border-t border-border/80 bg-[#040B17] py-12 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-border/80 bg-[#08172E] px-4 py-2">
          <KingdomCrestIcon className="h-5 w-5 text-cyan" />
          <span className="font-pixel text-[10px] uppercase tracking-[0.2em] text-parchment">
            PIYUSH TRIPATHI
          </span>
        </div>

        <p className="font-display text-xs uppercase tracking-[0.2em] text-muted-hi">
          {siteConfig.contact.footerLine}
        </p>

        {siteConfig.contact.footerOath && (
          <p className="max-w-lg font-mono text-xs text-muted">
            {siteConfig.contact.footerOath}
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-border bg-[#08172E] px-4 font-display text-[11px] uppercase tracking-[0.16em] text-muted-hi transition-colors duration-150 hover:border-lime hover:text-lime"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
          {siteConfig.linkedinUrl && (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-border bg-[#08172E] px-4 font-display text-[11px] uppercase tracking-[0.16em] text-muted-hi transition-colors duration-150 hover:border-lime hover:text-lime"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          )}
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-cyan/40 bg-[#0A203E] px-5 font-display text-[11px] uppercase tracking-[0.16em] text-cyan transition-colors duration-150 hover:border-lime hover:text-lime"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
