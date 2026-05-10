import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface BreadcrumbProps {
  children: ReactNode;
  className?: string;
}

interface BreadcrumbItemProps {
  children: ReactNode;
  href?: string;
  active?: boolean;
  className?: string;
}

export function Breadcrumb({ children, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-1.5">{children}</ol>
    </nav>
  );
}

export function BreadcrumbItem({
  children,
  href,
  active = false,
  className,
}: BreadcrumbItemProps) {
  return (
    <li className="flex items-center gap-1.5">
      {href && !active ? (
        <Link
          to={href}
          className={clsx(
            'text-sm text-text-tertiary hover:text-text-primary transition-colors duration-200',
            className
          )}
        >
          {children}
        </Link>
      ) : (
        <span
          className={clsx(
            'text-sm',
            active ? 'text-text-primary font-medium' : 'text-text-tertiary',
            className
          )}
        >
          {children}
        </span>
      )}
      {!active && (
        <ChevronRight className="w-3.5 h-3.5 text-text-disabled" />
      )}
    </li>
  );
}
