import { InputHTMLAttributes, forwardRef } from 'react';
import { Check } from 'lucide-react';
import clsx from 'clsx';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="flex items-center gap-2.5 cursor-pointer group">
        <div className="relative inline-flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          <div
            className={clsx(
              'w-[18px] h-[18px] rounded-md border-2 transition-all duration-200 bg-bg-elevated',
              'peer-checked:bg-brand-primary peer-checked:border-brand-primary peer-checked:shadow-glow',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/30 peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-bg-primary',
              'peer-disabled:opacity-40 peer-disabled:cursor-not-allowed',
              'border-text-tertiary/40 group-hover:border-brand-secondary',
              className
            )}
          />
          <Check
            className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-all duration-150 peer-checked:scale-100 scale-75"
            strokeWidth={3}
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

Checkbox.displayName = 'Checkbox';
