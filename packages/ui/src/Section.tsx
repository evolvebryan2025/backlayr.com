import React from 'react';

type SectionAs = 'section' | 'div';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: SectionAs;
}

export function Section({ children, className = '', id, as: Tag = 'section' }: SectionProps) {
  return (
    <Tag
      id={id}
      className={[
        'py-16 lg:py-24',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </Tag>
  );
}

export default Section;
