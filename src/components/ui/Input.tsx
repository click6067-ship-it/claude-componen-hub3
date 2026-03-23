import { InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-[13px] font-medium text-text-secondary mb-2 tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full px-4 py-2.5 text-sm rounded-xl bg-bg-input text-text-primary border transition-all duration-200',
            'placeholder:text-text-tertiary',
            'focus:outline-none focus:ring-2',
            error
              ? 'border-brand-error/50 focus:border-brand-error focus:ring-brand-error/20'
              : 'border-border-primary hover:border-border-hover focus:border-brand-primary focus:ring-brand-primary/20 focus:shadow-glow',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-2 text-[13px] text-brand-error flex items-center gap-1.5">
            <span className="inline-block w-1 h-1 rounded-full bg-brand-error" />
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-2 text-[13px] text-text-tertiary">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
