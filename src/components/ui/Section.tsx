import type { ReactNode } from 'react';
import { KingdomBackdrop } from '../atmosphere/KingdomBackdrop';
import { useReveal } from '../../hooks/useReveal';
import type { SectionId } from '../../types/portfolio';
import { EngravedDivider } from './BrandIcons';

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
          className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center"
        >
          <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="mt-2">
            <EngravedDivider className="w-56 sm:w-72" />
          </div>
        </div>
      )}
      <div
        ref={ref}
        data-visible={visible}
        className="tfk-reveal relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-10 lg:pb-20 lg:pt-24"
      >
        {children}
      </div>
    </section>
  );
}
