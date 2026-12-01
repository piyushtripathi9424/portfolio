import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Flame, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SectionId } from '../../types/portfolio';
import { MiniKnight } from '../creatures/MiniatureCreatures';
import { GitHubIcon, KingdomCrestIcon } from '../ui/BrandIcons';

const SECTION_IDS: SectionId[] = siteConfig.navItems.map((item) => item.id);
const RAIL_NAV_ITEMS = siteConfig.navItems.filter((item) => item.id !== 'summon');
const SUMMON_ITEM = siteConfig.navItems.find((item) => item.id === 'summon');
const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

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
      setScrolled(window.scrollY > 40);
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
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? 'border-b border-gold/25 bg-bg/92 shadow-[0_14px_40px_rgba(0,0,0,0.82)] backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-bg/95 via-bg/55 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-3 px-4 pt-[env(safe-area-inset-top)] sm:px-8 lg:px-6 xl:px-10">
          {/* Left: Royal Seal Emblem & Monogram */}
          <a
            href="#home"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-3 text-parchment transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/45 bg-surface/90 shadow-[inset_0_1px_0_rgba(182,154,99,0.2)] transition-colors duration-150 group-hover:border-gold">
              <KingdomCrestIcon className="h-6 w-6 text-gold transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105" />
            </span>
            <span className="whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.16em] text-parchment transition-colors duration-150 group-hover:text-gold sm:text-sm">
              {siteConfig.ownerName}
            </span>
          </a>

          {/* Center: Sculpted Obsidian Pill Navigation Rail */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-3"
          >
            <div className="mx-auto flex items-center gap-0.5 rounded-sm border border-gold/25 bg-bg-2/85 p-1 shadow-[inset_0_1px_0_rgba(182,154,99,0.14),0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-md">
              {RAIL_NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xs px-3 font-display text-[11px] font-semibold uppercase tracking-[0.13em] transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] xl:px-4 ${
                      isActive
                        ? 'border border-gold/45 bg-surface text-gold shadow-[inset_0_1px_0_rgba(182,154,99,0.18),0_0_16px_rgba(196,106,53,0.14)]'
                        : 'border border-transparent text-parchment/80 hover:bg-surface/55 hover:text-gold'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-ember shadow-[0_0_8px_rgba(196,106,53,0.9)]"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right: GitHub Sigil & Crowned Summon Action */}
            <div className="flex shrink-0 items-center gap-2.5">
              {siteConfig.githubUrl && (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Piyush Tripathi GitHub profile"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-gold/25 bg-bg-2/85 text-parchment/85 backdrop-blur-md transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:text-gold active:scale-[0.96]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}

              {SUMMON_ITEM && (
                <a
                  href={SUMMON_ITEM.href}
                  aria-current={summonActive ? 'location' : undefined}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-4 font-display text-[11px] font-semibold uppercase tracking-[0.16em] transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                    summonActive
                      ? 'border-gold bg-blood text-parchment shadow-[0_0_20px_rgba(125,37,43,0.45)]'
                      : 'border-gold/50 bg-blood/80 text-parchment hover:border-gold hover:bg-blood'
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
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-gold/45 bg-bg-2/90 px-3.5 text-gold shadow-sm backdrop-blur-md transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-surface active:scale-[0.97] lg:hidden"
          >
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-parchment">
              Realm
            </span>
            <Menu className="h-4 w-4 text-gold" aria-hidden="true" />
          </button>
        </div>

        {/* Subtle centered gold hairline & reading progress indicator */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent transition-opacity duration-200 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-ember/80 via-gold to-ember/80"
          />
        )}
      </header>

      {/* Full-Screen Obsidian Drawer rendered outside <header> so backdrop-blur never clips fixed bounds */}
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
            className="fixed inset-0 z-[80] flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-bg px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-gold/50 bg-surface">
                  <KingdomCrestIcon className="h-6 w-6 text-gold" />
                </span>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-parchment">
                  {siteConfig.ownerName}
                </p>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-gold/50 bg-surface text-gold transition-[transform,border-color] duration-150 hover:border-gold active:scale-[0.95]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2 py-5">
              {siteConfig.navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[48px] items-center justify-between border px-5 py-3 font-display text-sm uppercase tracking-[0.14em] transition-[transform,border-color,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] ${
                      isActive
                        ? 'border-gold/70 bg-surface text-gold'
                        : 'border-border bg-bg-2 text-parchment hover:border-gold/50 hover:text-gold'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-muted-hi">
                        {ROMAN_NUMERALS[idx] ?? idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rotate-45 ${isActive ? 'bg-ember' : 'border border-gold/50'}`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-end justify-center gap-3 border-t border-border pt-4">
              <MiniKnight className="h-14 w-10 shrink-0" />
              <p className="text-center font-lore text-lg italic text-muted-hi">
                {siteConfig.contact.footerOath ?? siteConfig.hero.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
