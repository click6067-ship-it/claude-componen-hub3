import { InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          <div
            className={clsx(
              'w-11 h-6 rounded-full transition-all duration-300 ease-out',
              'bg-bg-elevated border border-text-tertiary/40',
              'peer-checked:bg-brand-primary peer-checked:border-brand-primary peer-checked:shadow-glow',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/30 peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-bg-primary',
              'peer-disabled:opacity-40 peer-disabled:cursor-not-allowed',
              'group-hover:border-text-secondary/50 peer-checked:group-hover:bg-brand-primary-hover',
              className
            )}
          />
          <div
            className="absolute top-[2px] left-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300 ease-out pointer-events-none peer-checked:translate-x-5"
          />
        </div>
        {label && (
          <span className="text-sm text-text-primary select-none">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Switch.displayName = 'Switch';
