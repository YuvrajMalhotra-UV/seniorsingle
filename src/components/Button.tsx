import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'saffron' | 'accent' | 'outline' | 'white-outline' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type RouterLinkProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
  ariaLabel?: string;
};

type AnchorLinkProps = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = NativeButtonProps | RouterLinkProps | AnchorLinkProps;

function getVariantClasses(variant: ButtonVariant): string {
  switch (variant) {
    case 'primary':
      return 'bg-[var(--color-primary)] text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] border-2 border-[var(--color-primary)] shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0';
    case 'saffron':
      return 'bg-[var(--color-saffron)] text-[var(--text-on-saffron)] hover:bg-[var(--color-saffron-hover)] border-2 border-[var(--color-saffron)] shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0';
    case 'accent':
      return 'bg-[var(--color-saffron)] text-[var(--text-on-saffron)] hover:bg-[var(--color-saffron-hover)] border-2 border-[var(--color-saffron)] shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0';
    case 'outline':
      return 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-mint)] border-2 border-[var(--color-primary)] hover:-translate-y-0.5 active:translate-y-0';
    case 'white-outline':
      return 'bg-white/10 text-white hover:bg-white hover:text-[#0F4D33] border-2 border-white hover:-translate-y-0.5 active:translate-y-0';
    case 'ghost':
      return 'bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-mint)] border-2 border-transparent';
  }
}

/**
 * Senior-friendly Button component.
 * Guarantees >=56px height, strong WCAG AA+/AAA contrast, smooth color shift,
 * subtle hover lift, and clear pressed state.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const baseClasses =
    'senior-transition inline-flex items-center justify-center gap-2.5 min-h-[56px] px-6 py-3 rounded-xl font-extrabold text-[19px] leading-snug text-center cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';
  const combined = `${baseClasses} ${getVariantClasses(variant)} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} aria-label={props.ariaLabel} className={combined}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={combined}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = 'button', ...rest } = props;
  return (
    <button type={type} className={combined} {...rest}>
      {children}
    </button>
  );
}
