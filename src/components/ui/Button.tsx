import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 ease-out',
        'focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:ring-offset-2 focus:ring-offset-bg-primary',
        // Variants
        {
          'bg-brand-primary text-white hover:bg-brand-primary-hover active:bg-brand-primary-active shadow-sm hover:shadow-cyan active:scale-[0.98]':
            variant === 'primary',
          'bg-transparent text-text-secondary border border-border-primary hover:bg-bg-hover hover:border-border-hover hover:text-text-primary active:scale-[0.98]':
            variant === 'secondary',
          'bg-transparent text-text-secondary hover:bg-bg-hover hover:text-text-primary active:scale-[0.98]':
            variant === 'ghost',
        },
        // Sizes (8px grid)
        {
          'px-3 py-1.5 text-[13px] min-h-[32px] gap-1.5': size === 'sm',
          'px-5 py-2 text-sm min-h-[40px] gap-2': size === 'md',
          'px-7 py-3 text-[15px] min-h-[48px] gap-2.5': size === 'lg',
        },
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
