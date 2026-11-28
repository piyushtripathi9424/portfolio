interface FogLayerProps {
  variant?: 'hero' | 'band';
  className?: string;
}

export function FogLayer({ variant = 'hero', className = '' }: FogLayerProps) {
  if (variant === 'band') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden ${className}`}
      >
        <div
          className="animate-fog-slow absolute -inset-x-12 bottom-0 h-full opacity-35"
          style={{
            background:
              'radial-gradient(60% 90% at 30% 100%, rgba(174, 180, 192, 0.14), transparent 70%), radial-gradient(50% 80% at 75% 100%, rgba(198, 161, 91, 0.08), transparent 70%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Low ground mist band */}
      <div
        className="animate-fog-slow absolute -inset-x-16 bottom-0 h-[48%]"
        style={{
          background:
            'radial-gradient(55% 65% at 22% 92%, rgba(232, 227, 216, 0.08), transparent 70%), radial-gradient(60% 75% at 75% 95%, rgba(174, 180, 192, 0.12), transparent 72%)',
        }}
      />
      {/* Mid valley veil */}
      <div
        className="animate-fog-counter absolute -inset-x-20 top-[28%] h-[46%]"
        style={{
          background:
            'radial-gradient(50% 60% at 52% 62%, rgba(174, 180, 192, 0.1), transparent 68%), radial-gradient(40% 55% at 85% 45%, rgba(198, 161, 91, 0.06), transparent 65%)',
        }}
      />
    </div>
  );
}
