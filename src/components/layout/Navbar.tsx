import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { FileDown, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GitHubIcon, KingdomCrestIcon } from '../ui/BrandIcons';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const sectionIds = useMemo(() => siteConfig.navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useFocusTrap(menuOpen, drawerRef, () => setMenuOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryLinks = siteConfig.navItems.filter((item) => item.id !== 'summon');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 [transition-timing-function:var(--ease-out)] ${
        scrolled
          ? 'border-sky-200/18 bg-[#050E1D]/88 backdrop-blur-md shadow-[0_8px_30px_rgba(3,10,22,0.5)]'
          : 'border-sky-200/10 bg-[#07182E]/58 backdrop-blur-sm'
      }`}
    >
      {/* Top edge scroll telemetry progress line */}
      <motion.span
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-cyan via-lime to-gold"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center gap-3 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-cyan/35 bg-[#081C36]">
            <KingdomCrestIcon className="h-5 w-5 text-cyan" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-pixel text-[11px] uppercase tracking-[0.2em] text-parchment sm:text-xs">
              PIYUSH TRIPATHI
            </span>
          </span>
        </a>

        {/* Centered clean tracked navigation inspired by editorial HUD bars */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-3.5 font-display text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-150 ${
                  isActive ? 'text-lime' : 'text-muted-hi hover:text-parchment'
                }`}
              >
                {item.label}
                {isActive &&
                  (reducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1.5 h-[2px] bg-lime"
                    />
                  ) : (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1.5 h-[2px] bg-lime shadow-[0_0_8px_rgba(184,242,110,0.65)]"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-10 w-10 items-center justify-center rounded-[3px] border border-border bg-[#081A33]/80 text-muted-hi transition-colors duration-150 hover:border-cyan hover:text-cyan sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}

          <a
            href="#summon"
            className="hidden min-h-[40px] items-center rounded-[3px] border border-lime/65 bg-lime/12 px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-lime transition-colors duration-150 hover:bg-lime hover:text-ink lg:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-[3px] border border-border bg-[#081A33]/85 px-3 font-display text-xs font-medium uppercase tracking-[0.18em] text-parchment transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            <span>Menu</span>
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[70] flex min-h-screen flex-col overflow-y-auto bg-[#050E1D]/98 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <KingdomCrestIcon className="h-5 w-5 text-cyan" />
                <span className="font-pixel text-xs uppercase tracking-[0.2em] text-lime">
                  Navigation
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border bg-surface text-parchment transition-colors hover:border-lime hover:text-lime"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex flex-1 flex-col gap-2">
              {siteConfig.navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[48px] items-center justify-between rounded-[3px] border px-4 py-3 font-display text-sm uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'border-lime/55 bg-lime/12 text-lime'
                        : 'border-border/75 bg-surface/65 text-parchment hover:border-cyan/60 hover:text-cyan'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="font-mono text-xs text-muted">
                      {isActive ? 'ACTIVE' : '->'}
                    </span>
                  </a>
                );
              })}

              {siteConfig.resumePdfPath && (
                <a
                  href={siteConfig.resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-lime px-4 py-3 font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume PDF
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
