interface BonfireGlowProps {
  intensity?: 'hero' | 'summon';
  className?: string;
}

export function BonfireGlow({ intensity = 'hero', className = '' }: BonfireGlowProps) {
  const summon = intensity === 'summon';

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Primary directional flame spill (pure multi-stop radial gradient, zero filter blur cost) */}
      <div
        className="animate-bonfire-a absolute"
        style={{
          width: summon ? '36rem' : '30rem',
          height: summon ? '26rem' : '22rem',
          right: summon ? '50%' : '10%',
          bottom: summon ? '-4rem' : '-3rem',
          transform: summon ? 'translateX(50%)' : undefined,
          background:
            'radial-gradient(ellipse at 50% 62%, rgba(196, 106, 53, 0.42) 0%, rgba(196, 106, 53, 0.22) 28%, rgba(182, 154, 99, 0.1) 52%, transparent 74%)',
        }}
      />
      {/* Secondary irregular outer warm halo */}
      <div
        className="animate-bonfire-b absolute"
        style={{
          width: summon ? '50rem' : '44rem',
          height: summon ? '32rem' : '28rem',
          right: summon ? '50%' : '2%',
          bottom: summon ? '-8rem' : '-6rem',
          transform: summon ? 'translateX(50%)' : undefined,
          background:
            'radial-gradient(ellipse at 50% 65%, rgba(196, 106, 53, 0.22) 0%, rgba(182, 154, 99, 0.08) 45%, transparent 75%)',
        }}
      />
    </div>
  );
}
