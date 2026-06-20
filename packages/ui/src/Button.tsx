import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface ButtonAsAnchor extends ButtonBaseProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-lime text-nearBlack font-bold border-2 border-lime hover:bg-opacity-90 active:scale-[0.98]',
  secondary:
    'bg-panel text-offWhite font-semibold border-2 border-mutedLime hover:border-lime hover:text-lime active:scale-[0.98]',
  ghost:
    'bg-transparent text-offWhite font-semibold border-2 border-transparent hover:text-lime hover:border-mutedLime active:scale-[0.98]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-md',
  md: 'px-6 py-3 text-base rounded-lg',
  lg: 'px-8 py-4 text-lg rounded-xl',
};

const baseClasses =
  'inline-flex items-center justify-center transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-nearBlack disabled:opacity-40 disabled:pointer-events-none font-display tracking-tight';

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
  } = props;

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        onClick={props.onClick as React.MouseEventHandler<HTMLAnchorElement>}
        className={classes}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={props.onClick as React.MouseEventHandler<HTMLButtonElement>}
      className={classes}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
