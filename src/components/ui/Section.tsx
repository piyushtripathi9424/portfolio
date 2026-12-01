import type { ReactNode } from 'react';
import { KingdomBackdrop } from '../atmosphere/KingdomBackdrop';
import { useReveal } from '../../hooks/useReveal';
import type { SectionId } from '../../types/portfolio';

interface SectionProps {
  id: SectionId;
  tone?: 'primary' | 'alt';
  labelledBy?: string;
  showTopDivider?: boolean;
  ravens?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  tone = 'primary',
  labelledBy,
  showTopDivider = true,
  ravens = false,
  className = '',
  children,
}: SectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const bgClass = tone === 'alt' ? 'bg-bg-2' : 'bg-bg';

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate overflow-x-clip ${bgClass} ${className}`}
    >
      <KingdomBackdrop ravens={ravens} />
      {showTopDivider && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        />
      )}
      <div
        ref={ref}
        data-visible={visible}
        className="tfk-reveal relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10 lg:pb-24 lg:pt-28"
      >
        {children}
      </div>
    </section>
  );
}
