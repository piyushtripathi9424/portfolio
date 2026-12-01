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
    'border-ember/70 bg-gradient-to-b from-[#962d34] to-[#6f1f24] text-parchment shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_28px_rgba(125,37,43,0.42)] hover:border-gold/80 hover:brightness-110 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_34px_rgba(196,106,53,0.34)] focus-visible:border-gold',
  gold:
    'border-gold/45 bg-surface/90 text-parchment shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_8px_22px_rgba(0,0,0,0.35)] hover:border-gold hover:bg-charcoal hover:text-gold hover:shadow-[0_12px_28px_rgba(198,161,91,0.18)] focus-visible:border-gold',
  subtle:
    'border-white/[0.1] bg-bg-2/90 text-parchment shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-gold/60 hover:bg-surface hover:text-gold focus-visible:border-gold',
};

const sizeStyles: Record<ButtonSize, string> = {
  default: 'gap-2.5 px-6 py-2.5 text-xs sm:text-sm tracking-[0.12em]',
  compact: 'gap-1.5 px-3.5 py-2 text-[11px] tracking-[0.08em] whitespace-nowrap',
};

const baseClasses =
  'group relative inline-flex min-h-[44px] items-center justify-center rounded-xl border font-display font-semibold uppercase transition-[transform,border-color,background-color,box-shadow,color,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer select-none';

export function RuneButton(props: AnchorProps | ButtonProps) {
  const { variant = 'ember', size = 'default', className = '', children, ...rest } = props;
  const classes = `${baseClasses} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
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
