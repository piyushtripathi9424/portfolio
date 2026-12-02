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
      className={`stone-card relative border border-gold/25 transition-colors duration-300 ${
        highlighted ? 'border-gold/55 shadow-[0_18px_50px_rgba(198,161,91,0.12)]' : ''
      } ${className}`}
    >
      {/* Inner double-line frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[6px] border transition-colors duration-300 ${
          highlighted ? 'border-gold/55' : 'border-gold/25'
        }`}
      />
      {/* Corner filigree ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-gold/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-gold/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-gold/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-gold/80"
      />
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  );
}
