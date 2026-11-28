import { useEffect, useState } from 'react';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MiniKnight } from '../creatures/MiniatureCreatures';
import { AsciiFlame } from './AsciiFlame';

interface StoneLoaderProps {
  ready: boolean;
  onDismiss: () => void;
}

export function StoneLoader({ ready, onDismiss }: StoneLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [timedOutOrSkipped, setTimedOutOrSkipped] = useState(false);

  const fading = ready || timedOutOrSkipped;

  useEffect(() => {
    const capTimer = window.setTimeout(() => {
      setTimedOutOrSkipped(true);
    }, reducedMotion ? 200 : 2500);

    return () => window.clearTimeout(capTimer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!fading) return;
    const doneTimer = window.setTimeout(
      () => {
        onDismiss();
      },
      reducedMotion ? 80 : 180,
    );
    return () => window.clearTimeout(doneTimer);
  }, [fading, onDismiss, reducedMotion]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg px-6 text-center transition-opacity ${
        reducedMotion ? 'duration-100' : 'duration-200'
      } ${fading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div className="stone-card relative flex flex-col items-center gap-5 border border-gold/30 px-8 py-7">
        <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-gold/30" />

        <div className="flex items-end gap-3 border border-border bg-bg px-4 py-2.5">
          <MiniKnight className="h-14 w-10" />
          <AsciiFlame variant="compact" />
        </div>

        <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
          {siteConfig.loaderText}
        </p>

        <div aria-hidden="true" className="h-0.5 w-52 overflow-hidden bg-border">
          <div
            className={`h-full bg-gradient-to-r from-gold via-ember to-gold ${
              reducedMotion
                ? 'w-full'
                : fading
                  ? 'w-full transition-[width] duration-300 ease-out'
                  : 'w-2/3 transition-[width] duration-[2200ms] ease-out'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={() => setTimedOutOrSkipped(true)}
          className="inline-flex min-h-[44px] cursor-pointer items-center border border-border bg-bg-2 px-5 py-2 font-display text-xs uppercase tracking-[0.16em] text-muted-hi transition-colors hover:border-gold hover:text-gold"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
