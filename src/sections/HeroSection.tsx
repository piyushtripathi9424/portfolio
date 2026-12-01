import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react';
import { BonfireGlow } from '../components/atmosphere/BonfireGlow';
import { EmberCanvas } from '../components/atmosphere/EmberCanvas';
import { FogLayer } from '../components/atmosphere/FogLayer';
import { FlyingRaven } from '../components/creatures/MiniatureCreatures';
import { RuneButton } from '../components/ui/RuneButton';
import { covenantsData } from '../data/covenants';
import githubSnapshot from '../data/github.json';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  onHeroAssetReady: () => void;
}

export function HeroSection({ onHeroAssetReady }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const skyImgRef = useRef<HTMLImageElement>(null);
  const castleImgRef = useRef<HTMLImageElement>(null);
  const castleLayerRef = useRef<HTMLDivElement>(null);
  const ruinsLayerRef = useRef<HTMLDivElement>(null);
  const bonfireLayerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnableParallax(finePointer.matches && !reducedMotion);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enableParallax) {
      if (castleLayerRef.current) castleLayerRef.current.style.transform = '';
      if (ruinsLayerRef.current) ruinsLayerRef.current.style.transform = '';
      if (bonfireLayerRef.current) bonfireLayerRef.current.style.transform = '';
      return;
    }

    let rafId = 0;
    const applyParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const height = section.offsetHeight || window.innerHeight;
      const progress = Math.max(0, Math.min(1, window.scrollY / height));
      if (castleLayerRef.current) {
        castleLayerRef.current.style.transform = `translate3d(0, ${(progress * 14).toFixed(2)}%, 0)`;
      }
      if (ruinsLayerRef.current) {
        ruinsLayerRef.current.style.transform = `translate3d(0, ${(progress * 22).toFixed(2)}%, 0)`;
      }
      if (bonfireLayerRef.current) {
        bonfireLayerRef.current.style.transform = `translate3d(0, ${(progress * 8).toFixed(2)}%, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enableParallax]);

  useEffect(() => {
    if (skyImgRef.current?.complete && castleImgRef.current?.complete && !notifiedRef.current) {
      notifiedRef.current = true;
      onHeroAssetReady();
    }
  }, [onHeroAssetReady]);

  const checkReady = () => {
    if (notifiedRef.current) return;
    const skyDone = skyImgRef.current?.complete ?? true;
    const castleDone = castleImgRef.current?.complete ?? true;
    if (skyDone && castleDone) {
      notifiedRef.current = true;
      onHeroAssetReady();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-bg"
    >
      {/* Layer 1: Dying Sky */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/hero/sky-480.avif 480w, /images/hero/sky-760.avif 760w, /images/hero/sky-1440.avif 1440w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/hero/sky-480.webp 480w, /images/hero/sky-760.webp 760w, /images/hero/sky-1440.webp 1440w"
            sizes="100vw"
          />
          <img
            ref={skyImgRef}
            src="/images/hero/sky.jpg"
            alt=""
            width={1440}
            height={810}
            fetchPriority="high"
            decoding="sync"
            onLoad={checkReady}
            onError={checkReady}
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </div>

      {/* Layer 2: Distant Ruined Castle Citadel */}
      <div
        ref={castleLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-end justify-end will-change-transform"
      >
        <picture className="block h-[76%] w-full sm:h-[88%] md:h-full">
          <source
            type="image/webp"
            srcSet="/images/hero/castle-480.webp 480w, /images/hero/castle-760.webp 760w, /images/hero/castle-1440.webp 1440w"
            sizes="100vw"
          />
          <img
            ref={castleImgRef}
            src="/images/hero/castle.png"
            alt=""
            width={1440}
            height={810}
            fetchPriority="high"
            decoding="sync"
            onLoad={checkReady}
            onError={checkReady}
            className="h-full w-full object-cover object-[72%_20%] opacity-90 sm:object-[62%_35%] md:object-center"
          />
        </picture>
      </div>

      {/* Layer 3: Mid-Ground Ruined Arches & Contrast Scrim */}
      <div
        ref={ruinsLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
      >
        <picture className="block h-full w-full">
          <source
            type="image/webp"
            srcSet="/images/hero/ruins-480.webp 480w, /images/hero/ruins-760.webp 760w, /images/hero/ruins-1440.webp 1440w"
            sizes="100vw"
          />
          <img
            src="/images/hero/ruins.png"
            alt=""
            width={1440}
            height={810}
            fetchPriority="low"
            decoding="async"
            className="h-full w-full object-cover object-[50%_75%] opacity-95 md:object-bottom"
          />
        </picture>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'linear-gradient(100deg, rgba(8,9,13,0.94) 0%, rgba(8,9,13,0.78) 42%, rgba(8,9,13,0.18) 74%, rgba(8,9,13,0.4) 100%), linear-gradient(180deg, rgba(8,9,13,0.72) 0%, transparent 24%, transparent 70%, rgba(8,9,13,0.92) 100%)',
        }}
      />

      {/* Layer 4: Drifting CSS Fog */}
      <FogLayer variant="hero" className="z-30" />

      {/* Layer 5: Foreground Bonfire Shrine & Pulsing Firelight */}
      <div
        ref={bonfireLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[44%] will-change-transform sm:h-[60%] md:h-[78%]"
      >
        <BonfireGlow intensity="hero" />
        <picture className="relative z-10 block h-full w-full">
          <source
            type="image/webp"
            srcSet="/images/hero/bonfire-480.webp 480w, /images/hero/bonfire-760.webp 760w, /images/hero/bonfire-1440.webp 1440w"
            sizes="100vw"
          />
          <img
            src="/images/hero/bonfire.png"
            alt=""
            width={1440}
            height={810}
            fetchPriority="low"
            decoding="async"
            className="h-full w-full object-cover object-[78%_bottom] md:object-bottom"
          />
        </picture>
      </div>

      {/* Layer 6: Rising Embers & Horizon Vignette */}
      <EmberCanvas intensity="hero" className="z-30" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-20 z-30 h-16 overflow-hidden opacity-70">
        <FlyingRaven className="opacity-65" />
        <FlyingRaven late className="top-5 opacity-45" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-bg via-bg/65 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-40 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pb-8 pt-26 sm:px-8 sm:pt-28 lg:px-10">
        <div className="w-full max-w-4xl">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, transform: 'translateY(10px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: reducedMotion ? 0 : 0.36, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-bg-2/80 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:gap-2.5 sm:px-4">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ember shadow-[0_0_8px_rgba(196,106,53,0.9)]" />
              <span className="font-sans text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-gold sm:text-xs">
                {siteConfig.hero.roleLine}
              </span>
            </p>

            <h1
              id="hero-heading"
              className="heading-h1 text-parchment drop-shadow-[0_10px_32px_rgba(0,0,0,0.95)]"
            >
              THE AGE OF FIRE{' '}
              <span className="bg-gradient-to-r from-parchment via-[#efd39a] to-ember bg-clip-text text-transparent">
                IS NOT OVER.
              </span>
            </h1>

            <p className="mt-5 font-display text-lg font-semibold uppercase tracking-[0.16em] text-gold sm:text-xl">
              {siteConfig.hero.nameLine}
            </p>

            <p className="lore-text mt-2.5 max-w-xl italic text-parchment/90">
              {siteConfig.hero.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <RuneButton href="#about" variant="ember">
                {siteConfig.hero.primaryCta}
              </RuneButton>
              <RuneButton href="#projects" variant="gold">
                {siteConfig.hero.secondaryCta}
              </RuneButton>
            </div>
          </motion.div>

          {/* 3-Card Bento Telemetry Strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, transform: 'translateY(12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{
              duration: reducedMotion ? 0 : 0.36,
              delay: reducedMotion ? 0 : 0.08,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mt-9 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <a
              href="#projects"
              className="group flex min-h-[60px] items-center gap-3 rounded-2xl border border-white/[0.1] bg-bg-2/75 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-gold/50 hover:bg-surface/85 active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-ember/50 bg-surface font-display text-xs font-bold text-ember tabular-nums"
              >
                {String(projectsData.items.length).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block whitespace-nowrap font-display text-xs font-semibold tracking-[0.04em] text-parchment group-hover:text-gold">
                  Client Launches
                </span>
                <span className="block whitespace-nowrap font-sans text-xs text-muted-hi">
                  Darpex · Vinayak · SSGU
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-ember transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#covenants"
              className="group flex min-h-[60px] items-center gap-2.5 rounded-2xl border border-white/[0.1] bg-bg-2/75 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-gold/50 hover:bg-surface/85 active:scale-[0.98]"
            >
              <span className="flex shrink-0 items-center -space-x-2" aria-hidden="true">
                {covenantsData.factions.map((faction) => (
                  <img
                    key={faction.id}
                    src={`${faction.emblemBasePath}-240.webp`}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full border border-gold/65 bg-bg object-cover shadow-md transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                  />
                ))}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block whitespace-nowrap font-display text-xs font-semibold tracking-[0.04em] text-parchment group-hover:text-gold">
                  {githubSnapshot.mergedCount} Merged PRs · 3 Orgs
                </span>
                <span className="block whitespace-nowrap font-sans text-xs text-muted-hi">
                  Meshery · Layer5 · Blowhorn
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-ember transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#attributes"
              className="group flex min-h-[60px] items-center gap-3 rounded-2xl border border-white/[0.1] bg-bg-2/75 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-gold/50 hover:bg-surface/85 active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-surface text-gold"
              >
                <Code2 className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block whitespace-nowrap font-display text-xs font-semibold tracking-[0.04em] text-parchment group-hover:text-gold">
                  Full-Stack &amp; DSA
                </span>
                <span className="block whitespace-nowrap font-sans text-xs text-muted-hi">
                  C++ · TS · React · Python
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-gold transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="relative z-40 flex justify-center pb-5 sm:pb-7">
        <a
          href="#about"
          className="group inline-flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-full border border-white/[0.1] bg-bg-2/65 px-5 py-1.5 text-center backdrop-blur-md transition-[transform,color,border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold/45 hover:bg-surface/75 hover:text-gold active:scale-[0.97]"
        >
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] group-hover:text-parchment">
            {siteConfig.hero.scrollCue}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-ember transition-transform ${
              reducedMotion ? '' : 'group-hover:translate-y-0.5'
            }`}
          />
        </a>
      </div>
    </section>
  );
}
