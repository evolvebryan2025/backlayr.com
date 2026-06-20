import React from 'react';

type PillVariant = 'default' | 'lime' | 'outline';

interface PillProps {
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
}

const variantClasses: Record<PillVariant, string> = {
  default: 'bg-panel text-offWhite border border-mutedLime',
  lime:    'bg-lime text-nearBlack border border-lime font-semibold',
  outline: 'bg-transparent text-mutedLime border border-mutedLime',
};

export function Pill({ children, variant = 'default', className = '' }: PillProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-0.5 font-mono text-xs font-medium tracking-wide',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}

export default Pill;
