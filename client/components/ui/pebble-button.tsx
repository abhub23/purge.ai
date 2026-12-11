'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from 'cn';

export type PebbleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: 'default' | 'emerald';
};

export const PebbleButton = React.forwardRef<HTMLButtonElement, PebbleButtonProps>(
  ({ className, children, asChild = false, variant = 'default', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex min-h-11 cursor-pointer items-center justify-center gap-5 rounded-full border border-[#5b6358] bg-[linear-gradient(180deg,#384039,#1e251f)] px-[23px] py-[11px] text-base leading-[1.25] font-normal text-[#f0f0e5] shadow-[inset_0_1px_1px_#fff5,0_2px_3px_#15211620] transition-[background,box-shadow,translate,scale] duration-200 ease-out outline-none hover:-translate-y-[0.5px] hover:bg-[linear-gradient(180deg,#3d453e,#222a23)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b9289] active:translate-y-px active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:active:scale-100 dark:border-neutral-300 dark:bg-none dark:bg-neutral-50 dark:text-[#1e251f] dark:shadow-[inset_0_1px_1px_#fff,inset_0_-1px_1px_#d4d4d4,0_2px_0_#a3a3a3,0_4px_6px_#00000070] dark:hover:bg-none dark:hover:bg-neutral-50 dark:focus-visible:outline-[#eaeadb]',
          variant === 'emerald' &&
            'border-emerald-700 bg-[linear-gradient(180deg,#15803d,#14532d)] text-white shadow-[inset_0_1px_1px_#ffffff33,0_2px_3px_#052e1620] hover:bg-[linear-gradient(180deg,#16a34a,#166534)] focus-visible:outline-emerald-500 dark:border-b-0 dark:border-transparent dark:bg-[linear-gradient(180deg,#15803d,#0b3d26)] dark:text-white dark:shadow-[inset_0_1px_1px_#ffffff26] dark:hover:bg-[linear-gradient(180deg,#16a34a,#14532d)] dark:focus-visible:outline-emerald-500',
          className
        )}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

PebbleButton.displayName = 'PebbleButton';

export default PebbleButton;
