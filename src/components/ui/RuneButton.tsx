import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'subtle';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const variantStyles: Record<Variant, string> = {
  primary:
    'border border-lime bg-lime text-ink font-semibold shadow-[0_6px_22px_rgba(184,242,110,0.28)] hover:bg-lime-2 hover:border-lime-2 hover:shadow-[0_10px_28px_rgba(184,242,110,0.38)]',
  secondary:
    'border border-sky-200/35 bg-[#081D38]/85 text-parchment hover:border-lime hover:bg-[#0D274A] hover:text-lime',
  subtle:
    'border border-border bg-[#07162B]/80 text-muted-hi hover:border-cyan hover:text-cyan',
};

const sharedClasses =
  'relative inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 font-display text-xs font-medium uppercase tracking-[0.16em] transition-[background-color,border-color,color,box-shadow,transform] duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.97] disabled:opacity-50';

export function RuneButton(props: ButtonProps | LinkProps) {
  const { variant = 'secondary', children, className = '', ...rest } = props;
  const classes = `${sharedClasses} ${variantStyles[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const linkProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...linkProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
