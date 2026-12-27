// Purpose: Provides the shared shadcn-style button used by landing-page actions.
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168AAD] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none',
  {
    variants: {
      variant: {
        default: 'bg-[#123B65] text-white hover:bg-[#0f3154]',
        outline:
          'border border-slate-300 bg-white text-[#172B4D] hover:border-[#168AAD] hover:text-[#123B65]',
        secondary: 'bg-[#F4F8FB] text-[#123B65] hover:bg-[#e8f1f6]',
        ghost: 'text-[#172B4D] hover:bg-[#F4F8FB] hover:text-[#123B65]',
        link: 'text-[#168AAD] underline-offset-4 hover:text-[#123B65] hover:underline',
      },
      size: {
        default: 'px-4 py-2.5',
        sm: 'px-3 py-2 text-xs',
        lg: 'px-5 py-3',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
