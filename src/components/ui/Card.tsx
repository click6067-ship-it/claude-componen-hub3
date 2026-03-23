import { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export type CardState = 'default' | 'active' | 'trigger' | 'success' | 'neutral' | 'muted';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  state?: CardState;
}

const stateClasses: Record<CardState, string> = {
  default: 'glass-card',
  active: 'glass-card-active',
  trigger: 'glass-card-trigger',
  success: 'glass-card-success',
  neutral: 'glass-card-neutral',
  muted: 'glass-card-muted',
};

export function Card({ children, hover = true, state = 'default', className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'p-6 rounded-2xl shadow-sm transition-all duration-300 ease-out',
        stateClasses[state],
        hover && state === 'default' && 'hover:border-border-hover hover:shadow-glow hover:-translate-y-0.5 glass-sweep',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
