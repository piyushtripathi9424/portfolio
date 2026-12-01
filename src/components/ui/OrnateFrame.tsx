import type { ReactNode } from 'react';

interface OrnateFrameProps {
  className?: string;
  innerClassName?: string;
  highlighted?: boolean;
  children: ReactNode;
}

export function OrnateFrame({
  className = '',
  innerClassName = 'p-6 sm:p-8',
  highlighted = false,
  children,
}: OrnateFrameProps) {
  return (
    <div
      className={`stone-card relative overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        highlighted
          ? 'border-gold/35 shadow-[0_22px_60px_rgba(0,0,0,0.55),0_0_40px_rgba(198,161,91,0.08)]'
          : 'border-white/[0.08] hover:border-gold/30'
      } ${className}`}
    >
      {/* Subtle top-edge luminous gold glaze */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px ${
          highlighted ? 'gold-hairline opacity-90' : 'bg-gradient-to-r from-transparent via-white/20 to-transparent'
        }`}
      />
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  );
}
