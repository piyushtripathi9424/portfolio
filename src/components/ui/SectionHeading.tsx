interface SectionHeadingProps {
  label: string;
  heading: string;
  titleId: string;
  intro?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  label,
  heading,
  titleId,
  intro,
  align = 'left',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2 rounded-[3px] border border-cyan/30 bg-[#081C36]/90 px-3 py-1 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
        <p className="font-pixel text-[10px] font-medium uppercase tracking-[0.2em] text-cyan">
          {label}
        </p>
      </div>

      <h2
        id={titleId}
        className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.04em] text-parchment sm:text-4xl sm:tracking-[0.06em]"
      >
        {heading}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 flex items-center gap-2 ${isCentered ? 'mx-auto justify-center' : ''}`}
      >
        <span className="h-[2px] w-14 bg-gradient-to-r from-lime to-cyan" />
        <span className="h-1.5 w-1.5 rotate-45 border border-lime bg-[#08172E]" />
        <span className="h-px w-24 bg-sky-200/18" />
      </div>

      {intro && (
        <p className="mt-4 text-sm leading-relaxed text-muted-hi sm:text-base">{intro}</p>
      )}
    </div>
  );
}
