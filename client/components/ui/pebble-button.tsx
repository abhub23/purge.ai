'use client';

import * as React from 'react';
import { cn } from 'cn';

export type PebbleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const PebbleButton = React.forwardRef<HTMLButtonElement, PebbleButtonProps>(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center justify-center gap-5 rounded-full border border-[#5b6358] bg-[linear-gradient(180deg,#384039,#1e251f)] px-[23px] py-[11px] text-base leading-[1.25] font-normal text-[#f0f0e5] shadow-[inset_0_1px_1px_#fff5,0_2px_3px_#15211620] transition-[background,box-shadow,translate,scale] duration-200 ease-out outline-none hover:-translate-y-px hover:bg-[linear-gradient(180deg,#455348,#29382d)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b9289] active:translate-y-px active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:active:scale-100',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);

PebbleButton.displayName = 'PebbleButton';

export default PebbleButton;
