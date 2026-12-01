import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import type { SectionId } from '../../types/portfolio';

interface SectionProps {
  id: SectionId;
  titleId: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  backdrop?: ReactNode;
}

export function Section({
  id,
  titleId,
  children,
  className = '',
  contentClassName = '',
  backdrop,
}: SectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative overflow-hidden border-t border-sky-200/10 py-20 sm:py-24 lg:py-28 ${className}`}
    >
      {backdrop}
      <div
        ref={ref}
        data-revealed={visible ? 'true' : 'false'}
        className={`tfk-reveal relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
