import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const sheen =
  "overflow-hidden before:absolute before:inset-y-0 before:-left-full before:w-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white before:to-transparent before:transition-transform before:duration-0 before:ease-editorial before:content-[''] hover:before:translate-x-[220%] hover:before:duration-1000";

const buttonVariants = cva(
  'relative isolate inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-300 ease-editorial active:scale-[0.97] active:duration-100 disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-progress [&>*]:relative',
  {
    variants: {
      variant: {
        default: cn('bg-[#dcdce0] text-canvas hover:bg-platinum', sheen),
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-white/15 text-platinum hover:border-white/35 hover:bg-white/5',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-lifted',
        ghost: 'text-steel hover:bg-white/6 hover:text-platinum',
        link: 'text-platinum underline decoration-white/30 underline-offset-4 hover:decoration-platinum',
      },
      size: {
        default: 'h-11 px-5 text-[0.95rem]',
        sm: 'h-9 px-4 text-sm',
        lg: 'h-13 px-7 text-base',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
