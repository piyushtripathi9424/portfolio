import { MiniDragon, MiniGuard, MiniKnight } from '../creatures/MiniatureCreatures';
import { EngravedDivider } from './BrandIcons';

type Companion = 'knight' | 'guard' | 'dragon' | 'none';

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  companion?: Companion;
}

export function SectionHeading({
  id,
  label,
  title,
  intro,
  align = 'left',
  companion = 'none',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <header className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'}>
      <div className={`flex items-end gap-3 sm:gap-4 ${centered ? 'justify-center' : ''}`}>
        {companion === 'knight' && (
          <MiniKnight className="mb-1 hidden h-[68px] w-[50px] shrink-0 sm:block" />
        )}
        {companion === 'guard' && (
          <MiniGuard className="mb-1 hidden h-[68px] w-[50px] shrink-0 sm:block" />
        )}
        <div className={centered ? 'min-w-0 text-center' : 'min-w-0'}>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold sm:text-sm">
            {label}
          </p>
          <h2 id={id} className="heading-h2 mt-2 text-parchment">
            {title}
          </h2>
        </div>
        {companion === 'dragon' && (
          <MiniDragon
            breath
            className="mb-0.5 hidden h-[68px] w-[112px] shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)] sm:block"
          />
        )}
      </div>
      <div className={`mt-4 flex ${centered ? 'justify-center' : 'justify-start'}`}>
        <EngravedDivider className="w-44 sm:w-56" />
      </div>
      {intro && (
        <p className="lore-text mt-4 text-parchment/90">
          {intro}
        </p>
      )}
    </header>
  );
}
