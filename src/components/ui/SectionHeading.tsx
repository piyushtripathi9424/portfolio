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
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <header className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div className={`inline-flex items-center gap-2 rounded-full border border-gold/25 bg-surface/80 px-3.5 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${centered ? 'mx-auto' : ''}`}>
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember" />
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          {label}
        </span>
      </div>

      <h2 id={id} className="heading-h2 mt-4 text-parchment">
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 h-px w-28 bg-gradient-to-r from-ember/80 via-gold/60 to-transparent ${
          centered ? 'mx-auto via-gold/60 from-transparent to-transparent' : ''
        }`}
      />

      {intro && (
        <p className="mt-4 font-sans text-sm leading-relaxed text-muted-hi sm:text-base">
          {intro}
        </p>
      )}
    </header>
  );
}
