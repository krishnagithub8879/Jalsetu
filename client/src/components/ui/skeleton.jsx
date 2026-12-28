// Purpose: Provides an accessible reduced-motion-friendly loading placeholder.
import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('motion-safe:animate-pulse rounded-md bg-slate-200', className)}
      {...props}
    />
  );
}

export { Skeleton };
