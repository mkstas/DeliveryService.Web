import * as React from 'react';
import { cn } from 'cn';

function DecorBlobs({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      aria-hidden
      data-slot='decor-blobs'
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      {...props}
    >
      <div className='absolute -top-24 -right-16 size-64 rounded-full bg-primary/20 blur-3xl' />
      <div className='absolute -bottom-28 -left-20 size-72 rounded-full bg-fuchsia-500/15 blur-3xl' />
      <div className='absolute top-1/3 left-1/2 size-48 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl' />
    </div>
  );
}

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
      className={cn('bg-linear-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent', className)}
      {...props}
    />
  );
}

export { DecorBlobs, DotGrid, GradientText };
