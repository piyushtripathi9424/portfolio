import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Flame, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SectionId } from '../../types/portfolio';
import { GitHubIcon, KingdomCrestIcon } from '../ui/BrandIcons';

const SECTION_IDS: SectionId[] = siteConfig.navItems.map((item) => item.id);
const RAIL_NAV_ITEMS = siteConfig.navItems.filter((item) => item.id !== 'summon');
const SUMMON_ITEM = siteConfig.navItems.find((item) => item.id === 'summon');

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useFocusTrap(menuOpen, drawerRef, closeMenu, toggleButtonRef);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      setScrolled(window.scrollY > 36);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const summonActive = activeId === 'summon';

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-3 pt-[calc(0.65rem+env(safe-area-inset-top))] sm:px-6 lg:px-8">
        <div
          className={`pointer-events-auto relative mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-full border px-3 transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:px-4 ${
            scrolled
              ? 'border-gold/25 bg-bg/85 shadow-[0_16px_48px_rgba(0,0,0,0.75)] backdrop-blur-xl'
              : 'border-white/[0.08] bg-bg-2/70 shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-md'
          }`}
        >
          {/* Left: Monogram & Name */}
          <a
            href="#home"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 pl-1 pr-2 text-parchment transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-surface/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-150 group-hover:border-gold">
              <KingdomCrestIcon className="h-4.5 w-4.5 text-gold transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105" />
            </span>
            <span className="whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.14em] text-parchment transition-colors duration-150 group-hover:text-gold sm:text-[13px]">
              {siteConfig.ownerName}
            </span>
          </a>

          {/* Center: Floating Gliding Pill Rail */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-2"
          >
            <div className="mx-auto flex items-center gap-0.5 rounded-full border border-white/[0.07] bg-bg/65 p-1">
              {RAIL_NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full px-3.5 font-sans text-xs font-medium tracking-[0.03em] transition-colors duration-150 active:scale-[0.97] xl:px-4 ${
                      isActive ? 'text-parchment' : 'text-muted-hi hover:text-parchment'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'nav-active-pill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-gold/40 bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(196,106,53,0.16)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember" />}
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Right: GitHub & Summon CTA Pill */}
            <div className="flex shrink-0 items-center gap-2">
              {siteConfig.githubUrl && (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Piyush Tripathi GitHub profile"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/[0.1] bg-bg/70 text-parchment/85 transition-[transform,border-color,color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold/60 hover:bg-surface hover:text-gold active:scale-[0.96]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}

              {SUMMON_ITEM && (
                <a
                  href={SUMMON_ITEM.href}
                  aria-current={summonActive ? 'location' : undefined}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 font-display text-[11px] font-semibold uppercase tracking-[0.12em] transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                    summonActive
                      ? 'border-gold bg-blood text-parchment shadow-[0_0_20px_rgba(125,37,43,0.5)]'
                      : 'border-ember/65 bg-gradient-to-b from-[#962d34] to-[#742026] text-parchment shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-gold hover:brightness-110'
                  }`}
                >
                  <Flame className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
                  <span>{SUMMON_ITEM.label}</span>
                </a>
              )}
            </div>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-kingdom-menu"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/35 bg-surface/90 px-4 text-parchment shadow-sm transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold active:scale-[0.97] lg:hidden"
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em]">
              Menu
            </span>
            <Menu className="h-4 w-4 text-gold" aria-hidden="true" />
          </button>

          {/* Scroll Reading Progress Hairline */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX }}
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-ember via-gold to-ember"
            />
          )}
        </div>
      </header>

      {/* Full-Screen Obsidian Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-kingdom-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, transform: 'translateY(-10px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-8px)' }}
            transition={{
              duration: reducedMotion ? 0.08 : 0.24,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="fixed inset-0 z-[80] flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-bg/98 px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-surface">
                  <KingdomCrestIcon className="h-5 w-5 text-gold" />
                </span>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-parchment">
                  {siteConfig.ownerName}
                </p>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/[0.12] bg-surface text-gold transition-[transform,border-color] duration-150 hover:border-gold active:scale-[0.95]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2.5 py-5">
              {siteConfig.navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl border px-5 py-3 font-sans text-sm font-medium tracking-[0.04em] transition-[transform,border-color,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] ${
                      isActive
                        ? 'border-gold/55 bg-surface text-gold shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                        : 'border-white/[0.08] bg-bg-2/80 text-parchment hover:border-gold/45 hover:text-gold'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-sans text-xs font-semibold text-muted-hi tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${isActive ? 'bg-ember' : 'border border-gold/45'}`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="border-t border-white/[0.08] pt-4 text-center">
              <p className="font-lore text-base italic text-muted-hi">
                {siteConfig.contact.footerOath ?? siteConfig.hero.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
