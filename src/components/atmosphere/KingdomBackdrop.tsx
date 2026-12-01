interface KingdomBackdropProps {
  variant?: 'citadel' | 'sanctum' | 'runes';
}

export function KingdomBackdrop({ variant = 'citadel' }: KingdomBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle twilight horizon scanline coordinate grid */}
      <div
        className="horizon-grid absolute inset-0 opacity-35"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, #000 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, #000 0%, transparent 100%)',
        }}
      />

      {/* Luminous cerulean and lime atmospheric blooms */}
      <div
        className="absolute -top-32 left-1/4 h-[380px] w-[620px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            variant === 'sanctum'
              ? 'radial-gradient(circle, rgba(86,204,242,0.14) 0%, transparent 70%)'
              : variant === 'runes'
                ? 'radial-gradient(circle, rgba(184,242,110,0.09) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(29,110,196,0.18) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 h-[300px] w-[480px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(184,242,110,0.06) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}
