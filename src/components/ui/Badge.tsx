import { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'lime' | 'trigger' | 'muted';
  children: ReactNode;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium tracking-wide',
        {
          'bg-brand-primary/10 text-brand-primary':
            variant === 'default',
          'bg-brand-success/10 text-brand-success':
            variant === 'success',
          'bg-brand-warning/10 text-brand-warning':
            variant === 'warning',
          'bg-brand-error/10 text-brand-error':
            variant === 'error',
          'bg-brand-info/10 text-brand-info':
            variant === 'info',
          'bg-logic-lime-bg text-logic-lime':
            variant === 'lime',
          'bg-logic-red-bg text-logic-red':
            variant === 'trigger',
          'bg-logic-slate-bg text-logic-slate':
            variant === 'muted',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
