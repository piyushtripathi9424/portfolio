import type { SVGProps } from 'react';
import type { AttributeId } from '../../types/portfolio';

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M19 3A2 2 0 0121 5V19A2 2 0 0119 21H5A2 2 0 013 19V5A2 2 0 015 3H19M18.5 18.5V13.2A3.26 3.26 0 0015.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0115.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 008.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 005.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function LeetCodeIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M14.5 4.5L7.5 11.5C6.2 12.8 6.2 14.9 7.5 16.2L10.8 19.5C12.1 20.8 14.2 20.8 15.5 19.5L18.5 16.5" />
      <path d="M10.5 14H19.5" />
      <path d="M11 8L14.5 4.5L17.5 7.5" />
    </svg>
  );
}

export function CodeforcesIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="9" width="4.5" height="11" rx="1" />
      <rect x="9.75" y="4" width="4.5" height="16" rx="1" />
      <rect x="16.5" y="12" width="4.5" height="8" rx="1" />
    </svg>
  );
}

export function KingdomCrestIcon({ className = 'w-7 h-7', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M24 4L38 18L24 44L10 18L24 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 11L32 19L24 37L16 19L24 11Z"
        stroke="#39332A"
        strokeWidth="1.2"
      />
      <path
        d="M24 14C26.7 18.4 28 21.6 28 24.5C28 27 26.2 29 24 29C21.8 29 20 27 20 24.5C20 21.6 21.3 18.4 24 14Z"
        fill="#C46A35"
      />
      <path d="M12 34H36" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** Original golden crest representing cloud-mesh service stewardship (not Meshery trademark). */
export function MesheryCrestIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <polygon
        points="32,5 56,19 56,45 32,59 8,45 8,19"
        stroke="#B69A63"
        strokeWidth="1.6"
      />
      <polygon
        points="32,12 49,22 49,42 32,52 15,42 15,22"
        stroke="#B69A63"
        strokeOpacity="0.45"
        strokeWidth="1.1"
      />
      <path
        d="M32 12V52M15 22L49 42M49 22L15 42"
        stroke="#B69A63"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="32" r="5" fill="#191715" stroke="#C46A35" strokeWidth="1.8" />
    </svg>
  );
}

/** Original golden crest representing layered architectural stonework (not Layer5 trademark). */
export function Layer5CrestIcon({ className = 'w-12 h-12', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M32 6L54 15V34C54 45.5 44.5 54 32 58C19.5 54 10 45.5 10 34V15L32 6Z"
        stroke="#B69A63"
        strokeWidth="1.6"
      />
      <path
        d="M19 24H45M21 31H43M24 38H40M28 45H36"
        stroke="#B69A63"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M32 12L36 18L32 22L28 18L32 12Z" fill="#C46A35" />
    </svg>
  );
}

export function EngravedDivider({ className = 'w-full max-w-xs' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 18"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 9H138" stroke="#343846" strokeWidth="1" />
      <path d="M182 9H316" stroke="#343846" strokeWidth="1" />
      <path d="M88 9H144" stroke="#C6A15B" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M176 9H232" stroke="#C6A15B" strokeOpacity="0.55" strokeWidth="1" />
      <polygon
        points="160,2 167,9 160,16 153,9"
        stroke="#C6A15B"
        strokeWidth="1.3"
        fill="#171A22"
      />
      <circle cx="160" cy="9" r="2" fill="#7D252B" />
    </svg>
  );
}

export function AttributeSigil({
  id,
  active,
  className = 'w-9 h-9',
}: {
  id: AttributeId;
  active: boolean;
  className?: string;
}) {
  const stroke = active ? '#C46A35' : '#B69A63';
  switch (id) {
    case 'intelligence':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke={stroke} strokeWidth="1.5" />
          <polygon points="20,6 32,27 8,27" stroke="#B69A63" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="3" fill={active ? '#C46A35' : '#B69A63'} />
        </svg>
      );
    case 'strength':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 5V35M14 14H26M11 25L20 35L29 25" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="20,5 24,11 20,14 16,11" fill={active ? '#C46A35' : '#B69A63'} />
        </svg>
      );
    case 'dexterity':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M7 31L33 9M13 10L30 27" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="11" stroke="#B69A63" strokeOpacity="0.55" strokeWidth="1.1" />
          <circle cx="20" cy="20" r="2.5" fill={active ? '#C46A35' : '#B69A63'} />
        </svg>
      );
    case 'attunement':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 6C27 12 31 18 31 24C31 30 26 34 20 34C14 34 9 30 9 24C9 18 13 12 20 6Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M20 14C23.5 18 25 21.5 25 24.5C25 27.5 22.8 30 20 30C17.2 30 15 27.5 15 24.5C15 21.5 16.5 18 20 14Z" fill={active ? '#C46A35' : '#B69A63'} fillOpacity="0.85" />
        </svg>
      );
    case 'endurance':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 5L33 11V22C33 29 27.5 34 20 36C12.5 34 7 29 7 22V11L20 5Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M13 20H27M20 13V28" stroke="#B69A63" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'faith':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="13" stroke={stroke} strokeWidth="1.4" />
          <path d="M20 4V36M4 20H36M10 10L30 30M30 10L10 30" stroke="#B69A63" strokeOpacity="0.65" strokeWidth="1.1" />
          <circle cx="20" cy="20" r="4" fill={active ? '#C46A35' : '#191715'} stroke="#B69A63" strokeWidth="1.4" />
        </svg>
      );
  }
}
