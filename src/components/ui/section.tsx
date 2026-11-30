'use client';

import { cn } from '@/components/ui/cn';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Section({ children, className, id, padding = 'lg' }: SectionProps) {
  const paddingMap = {
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-20 lg:py-28',
    xl: 'py-28 lg:py-40',
  };

  return (
    <section
      id={id}
      className={cn('relative section overflow-hidden', paddingMap[padding], className)}
    >
      {children}
    </section>
  );
}
