'use client';

import { cn } from '@/components/ui/cn';
export { Section } from '@/components/ui/section';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  full?: boolean;
}

export function Container({ children, className, full = false }: ContainerProps) {
  return (
    <div className={cn(full ? 'w-full' : 'container-premium', className)}>
      {children}
    </div>
  );
}
