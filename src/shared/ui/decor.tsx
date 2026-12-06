import * as React from 'react';
import { cn } from 'cn';

function DotGrid({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      aria-hidden
      data-slot='dot-grid'
      className={cn(
        'pointer-events-none absolute inset-0 text-foreground/10 opacity-60',
        'bg-[radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] bg-size-[16px_16px]',
        className,
      )}
      {...props}
    />
  );
}

function GradientText({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='gradient-text'
      className={cn(
        'bg-[linear-gradient(to_right,#EA4335,#FBBC04,#34A853,#4285F4)] bg-clip-text text-transparent',
        className,
      )}
      {...props}
    />
  );
}

export { DotGrid, GradientText };
