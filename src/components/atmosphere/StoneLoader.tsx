import { useEffect, useState } from 'react';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { KingdomCrestIcon } from '../ui/BrandIcons';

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
    }, reducedMotion ? 140 : 900);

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
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#050E1D] px-6 text-center transition-opacity ${
        reducedMotion ? 'duration-100' : 'duration-200'
      } ${fading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div className="hud-panel relative flex flex-col items-center gap-5 rounded-[3px] px-9 py-8">
        <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-lime" />
        <span aria-hidden="true" className="absolute right-0 top-0 h-2 w-2 border-r-2 border-t-2 border-lime" />
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-lime" />
        <span aria-hidden="true" className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-lime" />

        <div className="flex h-14 w-14 items-center justify-center rounded-[3px] border border-cyan/30 bg-bg-2">
          <KingdomCrestIcon className="h-8 w-8 text-cyan" />
        </div>

        <p className="font-pixel text-[11px] uppercase tracking-[0.22em] text-lime">
          {siteConfig.loaderText}
        </p>

        <div aria-hidden="true" className="h-1 w-52 overflow-hidden rounded-[2px] bg-bg-2">
          <div
            className={`h-full bg-gradient-to-r from-cyan via-lime to-cyan ${
              reducedMotion
                ? 'w-full'
                : fading
                  ? 'w-full transition-[width] duration-200 ease-out'
                  : 'w-2/3 transition-[width] duration-700 ease-out'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={() => setTimedOutOrSkipped(true)}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[3px] border border-border bg-bg-2/90 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-hi transition-colors hover:border-lime hover:text-lime"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
