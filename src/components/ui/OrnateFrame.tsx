import type { ReactNode } from 'react';

interface OrnateFrameProps {
  children: ReactNode;
  className?: string;
  paddingClassName?: string;
  hoverLift?: boolean;
  subtle?: boolean;
}

export function OrnateFrame({
  children,
  className = '',
  paddingClassName = 'p-6 sm:p-7',
  hoverLift = false,
  subtle = false,
}: OrnateFrameProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[3px] ${subtle ? 'hud-panel-subtle' : 'hud-panel'} ${
        hoverLift ? 'hud-lift' : ''
      } ${paddingClassName} ${className}`}
    >
      {/* Top luminous gradient hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan/60 to-transparent"
      />
      {/* Sharp architectural corner registration ticks */}
      <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-2 w-2 border-l border-t border-lime/55" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-2 w-2 border-r border-t border-lime/55" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l border-cyan/35" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b border-r border-cyan/35" />
      {children}
    </div>
  );
}
