import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'ember' | 'gold' | 'subtle';
type ButtonSize = 'default' | 'compact';

interface SharedProps {
  variant?: Variant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantStyles: Record<Variant, string> = {
  ember:
    'border-gold/80 bg-blood text-parchment shadow-[0_0_22px_rgba(125,37,43,0.45)] hover:border-gold hover:brightness-125 hover:shadow-[0_0_28px_rgba(198,161,91,0.28)] focus-visible:border-gold',
  gold:
    'border-gold/70 bg-charcoal/90 text-parchment shadow-[inset_0_1px_0_rgba(198,161,91,0.25)] hover:border-gold hover:bg-surface hover:shadow-[0_0_22px_rgba(198,161,91,0.22)] focus-visible:border-gold',
  subtle:
    'border-border bg-bg-2 text-parchment hover:border-gold/70 hover:text-gold focus-visible:border-gold',
};

const sizeStyles: Record<ButtonSize, string> = {
  default: 'gap-2.5 px-6 py-2.5 text-xs sm:text-sm tracking-[0.14em]',
  compact: 'gap-1.5 px-3 py-2 text-[11px] tracking-[0.08em] whitespace-nowrap',
};

const baseClasses =
  'group relative inline-flex min-h-[44px] items-center justify-center border font-display font-semibold uppercase transition-[transform,border-color,background-color,box-shadow,color,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer select-none';

function CornerAccents() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-2 w-2 border-l border-t border-gold opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -top-px h-2 w-2 border-r border-t border-gold opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-2 w-2 border-b border-l border-gold opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b border-r border-gold opacity-80 transition-opacity group-hover:opacity-100"
      />
    </>
  );
}

export function RuneButton(props: AnchorProps | ButtonProps) {
  const { variant = 'ember', size = 'default', className = '', children, ...rest } = props;
  const classes = `${baseClasses} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        <CornerAccents />
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      <CornerAccents />
      {children}
    </button>
  );
}
