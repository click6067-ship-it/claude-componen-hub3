import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { navigationData, type NavItem } from '@/data/navigation';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function NavItemComponent({ item, depth = 0, onNavigate }: { item: NavItem; depth?: number; onNavigate?: () => void }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.path === location.pathname;

  if (hasChildren) {
    return (
      <div className={clsx(depth === 0 && 'mb-6')}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={clsx(
            'w-full flex items-center gap-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200',
            depth === 0
              ? 'text-text-tertiary hover:text-brand-secondary'
              : 'text-text-tertiary hover:text-text-secondary pl-0'
          )}
          style={{ paddingLeft: depth > 0 ? `${(depth - 1) * 12 + 4}px` : undefined }}
        >
          {depth > 0 && (
            <ChevronRight
              className={clsx(
                'w-3 h-3 transition-transform duration-200',
                isExpanded && 'rotate-90'
              )}
            />
          )}
          {item.label}
        </button>
        <div
          className={clsx(
            'overflow-hidden transition-all duration-200',
            isExpanded ? 'opacity-100' : 'opacity-0 max-h-0'
          )}
        >
          <div className={clsx(depth === 0 && 'mt-1.5')}>
            {item.children?.map((child) => (
              <NavItemComponent key={child.id} item={child} depth={depth + 1} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (item.path) {
    return (
      <Link
        to={item.path}
        onClick={onNavigate}
        className={clsx(
          'relative block py-1.5 text-[13px] rounded-lg transition-all duration-200 mb-0.5',
          isActive
            ? 'text-brand-primary font-medium'
            : 'text-text-secondary hover:text-text-primary hover:pl-1'
        )}
        style={{ paddingLeft: `${Math.max((depth - 1) * 12, 0) + 12}px` }}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
        )}
        {item.label}
      </Link>
    );
  }

  return null;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[199] lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed top-16 left-0 bottom-0 w-[260px] bg-bg-primary border-r border-border-primary overflow-y-auto z-[200] transition-transform duration-300 ease-out',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <nav className="py-6 px-5">
          {navigationData.map((item) => (
            <NavItemComponent key={item.id} item={item} onNavigate={onClose} />
          ))}
        </nav>
      </aside>
    </>
  );
}
