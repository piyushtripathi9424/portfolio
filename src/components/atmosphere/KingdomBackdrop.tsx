import { FlyingRaven } from '../creatures/MiniatureCreatures';

interface KingdomBackdropProps {
  ravens?: boolean;
}

/** Ambient architectural glow & fine dot grid depth behind content sections. Decorative only. */
export function KingdomBackdrop({ ravens = false }: KingdomBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(198, 161, 91, 0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 25%, rgba(0,0,0,0.9), transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 25%, rgba(0,0,0,0.9), transparent 85%)',
        }}
      />
      <div
        className="absolute -left-24 top-8 h-80 w-80 rounded-full opacity-75 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(198, 161, 91, 0.08), transparent 70%)',
        }}
      />
      <div
        className="absolute -right-24 bottom-8 h-96 w-96 rounded-full opacity-75 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(196, 106, 53, 0.075), transparent 70%)',
        }}
      />
      {ravens && (
        <div className="absolute inset-x-0 top-3 h-10 overflow-hidden opacity-60">
          <FlyingRaven className="opacity-55" />
        </div>
      )}
    </div>
  );
}
