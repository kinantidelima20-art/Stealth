import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

// No shared base classes on purpose: each variant/size below reproduces the
// exact class strings the app already used inline, so migrating a button to
// this component changes no pixel.
const buttonVariants = cva('', {
  variants: {
    variant: {
      default: 'bg-foreground text-background',
      destructive: 'bg-red-600 text-white',
      outline: 'text-foreground ring-1 ring-border',
      ghostDanger:
        'text-red-600 ring-1 ring-red-200 dark:text-red-400 dark:ring-red-900',
      ghost:
        'text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
      social:
        'bg-white text-[#171717] ring-1 ring-black/10 hover:bg-neutral-100 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:hover:bg-neutral-800/60',
      gradient:
        'bg-[linear-gradient(to_bottom,#2a83ff,#056dff)] text-white ring-1 ring-[#0458d6] dark:bg-[linear-gradient(to_bottom,#2170ef,#005aeb)] dark:ring-[#004bb8]',
    },
    size: {
      default:
        'h-10 rounded-lg px-4 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
      sm: 'rounded-md px-3 py-1.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
      xs: 'rounded-md px-2 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
      icon: 'grid size-8 shrink-0 place-items-center rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring',
      iconSm:
        'grid size-7 shrink-0 place-items-center rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring',
      nav: 'flex h-8 items-center gap-2 rounded-md text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring',
      full: 'flex h-10 w-full items-center justify-center gap-2 rounded-[8px] px-4 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:focus-visible:ring-[#005aeb]/70',
      authSubmit:
        'flex h-10 w-full items-center justify-center rounded-[8px] px-4 text-sm font-medium outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#056dff]/60 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-[#005aeb]/70',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
