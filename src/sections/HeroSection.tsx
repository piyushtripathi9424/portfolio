import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, FileDown } from 'lucide-react';
import { AetherCanvas } from '../components/atmosphere/AetherCanvas';
import { EngravedDivider } from '../components/ui/BrandIcons';
import { RuneButton } from '../components/ui/RuneButton';
import githubSnapshot from '../data/github.json';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  onHeroAssetReady: () => void;
}

export function HeroSection({ onHeroAssetReady }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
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
    if (!enableParallax || !bgLayerRef.current) {
      if (bgLayerRef.current) bgLayerRef.current.style.transform = '';
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.035)`;
      }
      if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = -nx * 14;
      targetY = -ny * 10;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enableParallax]);

  useEffect(() => {
    if (heroImgRef.current?.complete && !notifiedRef.current) {
      notifiedRef.current = true;
      onHeroAssetReady();
    }
  }, [onHeroAssetReady]);

  const checkReady = () => {
    if (!notifiedRef.current && (heroImgRef.current?.complete ?? true)) {
      notifiedRef.current = true;
      onHeroAssetReady();
    }
  };

  const mergedCount = githubSnapshot.mergedCount ?? 20;
  const projectCount = String(projectsData.items.length).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#061830]"
    >
      {/* Layer 0: Full-bleed Voxel Sky Sanctuary Panorama */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: 'scale(1.02)' }}
      >
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/hero/aether-panorama-480.avif 480w, /images/hero/aether-panorama-760.avif 760w, /images/hero/aether-panorama-1440.avif 1440w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/hero/aether-panorama-480.webp 480w, /images/hero/aether-panorama-760.webp 760w, /images/hero/aether-panorama-1440.webp 1440w"
            sizes="100vw"
          />
          <img
            ref={heroImgRef}
            src="/images/hero/aether-panorama.jpg"
            alt=""
            width={1440}
            height={810}
            fetchPriority="high"
            decoding="sync"
            onLoad={checkReady}
            onError={checkReady}
            className="h-full w-full object-cover object-[28%_center] sm:object-[32%_center] lg:object-center"
          />
        </picture>
      </div>

      {/* Layer 1: Optical contrast vignette balancing luminous sanctuary vs right text zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 68% 80% at 74% 48%, rgba(5, 16, 34, 0.74) 0%, rgba(5, 16, 34, 0.36) 62%, transparent 100%), linear-gradient(180deg, rgba(5, 14, 29, 0.65) 0%, rgba(5, 14, 29, 0.14) 24%, rgba(5, 14, 29, 0.12) 72%, #050E1D 100%)',
        }}
      />

      {/* Layer 2: Interactive Three.js 3D floating crystals & firefly field */}
      <AetherCanvas variant="hero" className="z-20" />

      {/* Main Content Grid — Mirrored panoramic editorial balance on right side on lg+ */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pt-20">
        <div className="w-full lg:ml-auto lg:w-[49%]">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto flex max-w-xl flex-col items-center rounded-[3px] border border-sky-200/15 bg-[#051226]/55 px-5 py-8 text-center backdrop-blur-[6px] sm:px-8 sm:py-10 lg:border-0 lg:bg-transparent lg:px-2 lg:py-0 lg:backdrop-blur-none"
          >
            <div className="inline-flex items-center gap-2 rounded-[2px] border border-cyan/35 bg-[#061830]/80 px-3 py-1">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan sm:text-[11px]">
                {siteConfig.hero.roleLine}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="hero-title-extrude mt-5 font-pixel text-3xl leading-[1.06] tracking-[0.04em] sm:text-5xl xl:text-[3.6rem]"
            >
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-4 font-display text-xs font-medium uppercase tracking-[0.24em] text-parchment/95 sm:text-sm">
              {siteConfig.hero.nameLine}
            </p>

            <div className="my-4 w-full max-w-xs">
              <EngravedDivider className="mx-auto w-full" />
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-hi sm:text-base">
              {siteConfig.hero.tagline}
            </p>

            {/* Primary & Secondary sharp-edged rectangular CTAs inspired cleanly by reference */}
            <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
              <RuneButton href="#projects" variant="primary" className="min-w-[196px]">
                {siteConfig.hero.primaryCta}
              </RuneButton>
              {siteConfig.resumePdfPath && (
                <RuneButton
                  href={siteConfig.resumePdfPath}
                  download="Piyush_Tripathi_Resume.pdf"
                  variant="secondary"
                  className="min-w-[196px]"
                >
                  <FileDown className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </RuneButton>
              )}
            </div>

            {/* Clean underlined telemetry summary link row */}
            <a
              href="#covenants"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b border-sky-200/30 pb-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-hi transition-colors duration-150 hover:border-lime hover:text-lime"
            >
              <span className="tabular-nums">
                {projectCount} Client Builds · {mergedCount} Merged PRs · 3 Orgs
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Waterline Scroll Indicator */}
      <div className="relative z-30 border-t border-sky-200/12 bg-[#050E1D]/78 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex">
            <span>VTU 8.61 / 10</span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span>MirAI 9.01 / 10</span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span>Meshery (CNCF) · Layer5 · Blowhorn AI</span>
          </div>

          <a
            href="#about"
            className="mx-auto inline-flex min-h-[40px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan transition-colors hover:text-lime sm:mx-0"
          >
            <span>Enter Dossier</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
