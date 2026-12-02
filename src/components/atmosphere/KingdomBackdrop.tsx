import { FlyingRaven } from '../creatures/MiniatureCreatures';

interface KingdomBackdropProps {
  ravens?: boolean;
}

/** Faint castle line, rune wash, and optional ravens. Decorative only. */
export function KingdomBackdrop({ ravens = false }: KingdomBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="stone-grain absolute inset-0 opacity-80" />
      <div
        className="absolute -left-16 top-10 h-56 w-56 rounded-full opacity-70"
        style={{
          background: 'radial-gradient(circle, rgba(198,161,91,0.08), transparent 68%)',
        }}
      />
      <div
        className="absolute -right-10 bottom-16 h-64 w-64 rounded-full opacity-80"
        style={{
          background: 'radial-gradient(circle, rgba(125,37,43,0.09), transparent 70%)',
        }}
      />
      <p className="absolute bottom-24 right-[7%] hidden font-display text-5xl tracking-[0.45em] text-gold/10 xl:block">
        ᚱ ᚢ ᚾ
      </p>
      <svg
        viewBox="0 0 1200 160"
        className="absolute bottom-0 left-1/2 h-28 w-[140%] max-w-none -translate-x-1/2 text-charcoal opacity-90 sm:h-36"
        fill="currentColor"
      >
        <path d="M0 160V118l40-18 20 18 28-46 18 28 24-62 16 40 30-22v104H0Z" />
        <path d="M220 160V96l26-48 14 28 22-36 12 22 34-58 20 40 18-16v132H220Z" opacity="0.85" />
        <path d="M430 160V124l36-70 16 24 28-40 22 36 18-22 40 72v36H430Z" />
        <path d="M680 160V108l22-30 30 18 16-48 24 34 20-16 36 54v40H680Z" opacity="0.8" />
        <path d="M900 160V120l28-52 18 22 26-44 20 30 48-18v102H900Z" />
        <path d="M1120 160V112l40-24 40 24v48h-80Z" opacity="0.75" />
      </svg>
      {ravens && (
        <div className="absolute inset-x-0 top-3 h-12 overflow-hidden">
          <FlyingRaven className="opacity-70" />
          <FlyingRaven late className="top-3 opacity-55" />
        </div>
      )}
    </div>
  );
}
